import json
import subprocess
from dataclasses import dataclass
from pathlib import Path
from typing import Callable, Optional


@dataclass
class VideoMetadata:
    duration: float
    width: int
    height: int
    fps: float
    has_audio: bool


def _parse_fps(rate_str: str) -> float:
    if not rate_str or rate_str == "0/0":
        return 30.0
    if "/" in rate_str:
        num, den = rate_str.split("/", 1)
        d = float(den)
        return float(num) / d if d else 30.0
    return float(rate_str)


def probe_video(video_path: Path) -> VideoMetadata:
    cmd = [
        "ffprobe",
        "-v",
        "quiet",
        "-print_format",
        "json",
        "-show_format",
        "-show_streams",
        str(video_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    info = json.loads(res.stdout)

    streams = info.get("streams", [])
    video_stream = next((s for s in streams if s.get("codec_type") == "video"), None)
    if not video_stream:
        raise ValueError("No video stream found in file.")

    has_audio = any(s.get("codec_type") == "audio" for s in streams)
    width = int(video_stream.get("width", 0))
    height = int(video_stream.get("height", 0))
    fps = _parse_fps(
        video_stream.get("avg_frame_rate") or video_stream.get("r_frame_rate", "30/1")
    )
    duration = float(
        video_stream.get("duration")
        or info.get("format", {}).get("duration")
        or 0.0
    )

    if width <= 0 or height <= 0:
        raise ValueError("Invalid video dimensions.")

    return VideoMetadata(
        duration=duration,
        width=width,
        height=height,
        fps=round(fps, 3),
        has_audio=has_audio,
    )


def extract_thumbnail(video_path: Path, out_path: Path, seek_sec: float = 0.25) -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg",
        "-y",
        "-ss",
        f"{max(0.0, seek_sec):.2f}",
        "-i",
        str(video_path),
        "-vframes",
        "1",
        "-q:v",
        "2",
        str(out_path),
    ]
    subprocess.run(cmd, capture_output=True, check=True)


def extract_frames(
    video_path: Path,
    out_dir: Path,
    cancel_check: Optional[Callable[[], bool]] = None,
) -> list[Path]:
    out_dir.mkdir(parents=True, exist_ok=True)
    pattern = str(out_dir / "frame_%06d.png")
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(video_path),
        "-fps_mode",
        "passthrough",
        pattern,
    ]
    proc = subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    while proc.poll() is None:
        if cancel_check and cancel_check():
            proc.terminate()
            proc.wait(timeout=5)
            raise InterruptedError("Processing cancelled during frame extraction.")
    if proc.returncode != 0:
        err = proc.stderr.read().decode("utf-8", errors="ignore") if proc.stderr else ""
        raise RuntimeError(f"FFmpeg frame extraction failed: {err[-400:]}")

    return sorted(out_dir.glob("frame_*.png"))


def reconstruct_video(
    frames_dir: Path,
    source_video_path: Path,
    output_path: Path,
    fps: float,
    has_audio: bool,
) -> None:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    pattern = str(frames_dir / "frame_%06d.png")

    cmd = [
        "ffmpeg",
        "-y",
        "-framerate",
        f"{fps}",
        "-i",
        pattern,
    ]
    if has_audio:
        cmd.extend(["-i", str(source_video_path)])

    cmd.extend(
        [
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
            "-crf",
            "18",
            "-preset",
            "medium",
            "-movflags",
            "+faststart",
        ]
    )

    if has_audio:
        cmd.extend(["-map", "0:v:0", "-map", "1:a:0", "-c:a", "aac", "-shortest"])

    cmd.append(str(output_path))
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg reconstruction failed: {res.stderr[-500:]}")
