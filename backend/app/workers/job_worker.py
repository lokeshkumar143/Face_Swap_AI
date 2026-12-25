import json
import shutil
import threading
import uuid
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Optional

import cv2
import numpy as np

from ..config import PROCESSED_DIR, TEMP_DIR, UPLOADS_DIR
from ..db import get_db
from ..services.face_engine import (
    analyze_video_faces,
    detect_replacement_face,
    swap_frame_faces,
)
from ..services.video_service import extract_frames, reconstruct_video


_executor = ThreadPoolExecutor(max_workers=2)
_cancel_flags: dict[str, threading.Event] = {}
_flags_lock = threading.Lock()


def _get_cancel_event(job_id: str) -> threading.Event:
    with _flags_lock:
        if job_id not in _cancel_flags:
            _cancel_flags[job_id] = threading.Event()
        return _cancel_flags[job_id]


def request_cancel(job_id: str) -> bool:
    with _flags_lock:
        ev = _cancel_flags.get(job_id)
        if ev is not None:
            ev.set()
            return True
    with get_db() as conn:
        row = conn.execute("SELECT status FROM jobs WHERE id = ?", (job_id,)).fetchone()
        if row and row["status"] in ("queued", "running"):
            conn.execute(
                "UPDATE jobs SET status = 'cancelled', stage = 'cancelled', updated_at = datetime('now') WHERE id = ?",
                (job_id,),
            )
            return True
    return False


def _update_job(
    job_id: str,
    *,
    status: Optional[str] = None,
    stage: Optional[str] = None,
    progress: Optional[float] = None,
    error: Optional[str] = None,
    output_filename: Optional[str] = None,
) -> None:
    fields = ["updated_at = datetime('now')"]
    values: list[object] = []
    if status is not None:
        fields.append("status = ?")
        values.append(status)
    if stage is not None:
        fields.append("stage = ?")
        values.append(stage)
    if progress is not None:
        fields.append("progress = ?")
        values.append(round(float(progress), 4))
    if error is not None:
        fields.append("error = ?")
        values.append(error)
    if output_filename is not None:
        fields.append("output_filename = ?")
        values.append(output_filename)
    values.append(job_id)

    with get_db() as conn:
        conn.execute(f"UPDATE jobs SET {', '.join(fields)} WHERE id = ?", values)


def enqueue_analysis(video_id: str) -> str:
    with get_db() as conn:
        existing = conn.execute(
            "SELECT id FROM jobs WHERE video_id = ? AND job_type = 'analysis' AND status IN ('queued', 'running')",
            (video_id,),
        ).fetchone()
        if existing:
            return existing["id"]

        job_id = str(uuid.uuid4())
        conn.execute(
            "INSERT INTO jobs (id, video_id, job_type, status, stage, progress) VALUES (?, ?, 'analysis', 'queued', 'video_preparation', 0.0)",
            (job_id, video_id),
        )
        conn.execute(
            "UPDATE videos SET analysis_status = 'running', analysis_error = NULL WHERE id = ?",
            (video_id,),
        )

    _get_cancel_event(job_id)
    _executor.submit(_run_analysis_job, job_id, video_id)
    return job_id


def _run_analysis_job(job_id: str, video_id: str) -> None:
    cancel_ev = _get_cancel_event(job_id)
    try:
        _update_job(job_id, status="running", stage="face_detection", progress=0.05)

        with get_db() as conn:
            video = conn.execute("SELECT * FROM videos WHERE id = ?", (video_id,)).fetchone()
        if not video:
            raise ValueError("Video not found.")

        video_path = UPLOADS_DIR / video["stored_filename"]
        fps = float(video["fps"] or 30.0)

        def on_progress(stage: str, p: float) -> None:
            _update_job(job_id, stage=stage, progress=0.05 + p * 0.9)

        faces = analyze_video_faces(
            video_path=video_path,
            video_id=video_id,
            fps=fps,
            progress_cb=on_progress,
            cancel_check=cancel_ev.is_set,
        )

        with get_db() as conn:
            conn.execute("DELETE FROM detected_faces WHERE video_id = ?", (video_id,))
            for f in faces:
                conn.execute(
                    """
                    INSERT INTO detected_faces
                    (id, video_id, person_label, thumbnail_path, frame_count, first_appearance, last_appearance, confidence, embedding, tracks_json)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        f["id"],
                        f["video_id"],
                        f["person_label"],
                        f["thumbnail_path"],
                        f["frame_count"],
                        f["first_appearance"],
                        f["last_appearance"],
                        f["confidence"],
                        f["embedding"],
                        json.dumps(f["tracks"]),
                    ),
                )
            conn.execute(
                "UPDATE videos SET analysis_status = 'completed', analysis_error = NULL WHERE id = ?",
                (video_id,),
            )

        _update_job(job_id, status="completed", stage="completed", progress=1.0)
    except InterruptedError:
        with get_db() as conn:
            conn.execute(
                "UPDATE videos SET analysis_status = 'cancelled' WHERE id = ?",
                (video_id,),
            )
        _update_job(job_id, status="cancelled", stage="cancelled")
    except Exception as exc:
        with get_db() as conn:
            conn.execute(
                "UPDATE videos SET analysis_status = 'failed', analysis_error = ? WHERE id = ?",
                (str(exc), video_id),
            )
        _update_job(job_id, status="failed", stage="failed", error=str(exc))
    finally:
        with _flags_lock:
            _cancel_flags.pop(job_id, None)


def enqueue_processing(video_id: str, face_ids: list[str], consent_confirmed: bool) -> str:
    with get_db() as conn:
        existing = conn.execute(
            "SELECT id FROM jobs WHERE video_id = ? AND job_type = 'process' AND status IN ('queued', 'running')",
            (video_id,),
        ).fetchone()
        if existing:
            return existing["id"]

        job_id = str(uuid.uuid4())
        conn.execute(
            """
            INSERT INTO jobs (id, video_id, job_type, status, stage, progress, consent_confirmed)
            VALUES (?, ?, 'process', 'queued', 'video_preparation', 0.0, ?)
            """,
            (job_id, video_id, 1 if consent_confirmed else 0),
        )

    _get_cancel_event(job_id)
    _executor.submit(_run_processing_job, job_id, video_id, face_ids)
    return job_id


def _run_processing_job(job_id: str, video_id: str, face_ids: list[str]) -> None:
    cancel_ev = _get_cancel_event(job_id)
    job_temp_dir = TEMP_DIR / f"job_{job_id}"
    frames_in = job_temp_dir / "in"
    frames_out = job_temp_dir / "out"

    try:
        _update_job(job_id, status="running", stage="video_preparation", progress=0.02)

        with get_db() as conn:
            video = conn.execute("SELECT * FROM videos WHERE id = ?", (video_id,)).fetchone()
            if not video:
                raise ValueError("Video not found.")

            placeholders = ",".join("?" for _ in face_ids)
            face_rows = conn.execute(
                f"SELECT * FROM detected_faces WHERE video_id = ? AND id IN ({placeholders})",
                [video_id, *face_ids],
            ).fetchall()

            assign_rows = conn.execute(
                f"SELECT * FROM replacement_assignments WHERE video_id = ? AND face_id IN ({placeholders})",
                [video_id, *face_ids],
            ).fetchall()

        if not face_rows:
            raise ValueError("No valid target faces selected.")

        assign_map = {r["face_id"]: r["image_filename"] for r in assign_rows}
        missing = [fid for fid in face_ids if fid not in assign_map]
        if missing:
            raise ValueError("Each selected person must have an assigned replacement face image.")

        # Load target embeddings & replacement face objects
        _update_job(job_id, stage="face_alignment", progress=0.06)
        target_embeddings: dict[str, np.ndarray] = {}
        for r in face_rows:
            target_embeddings[r["id"]] = np.frombuffer(r["embedding"], dtype=np.float32)

        replacement_faces = {}
        for fid, img_name in assign_map.items():
            img_path = UPLOADS_DIR / img_name
            count, face_obj = detect_replacement_face(img_path)
            if count == 0 or face_obj is None:
                raise ValueError(f"Replacement image for {fid} has no detectable face.")
            replacement_faces[fid] = face_obj

        if cancel_ev.is_set():
            raise InterruptedError("Cancelled.")

        # Stage 2: Frame extraction
        _update_job(job_id, stage="frame_extraction", progress=0.1)
        video_path = UPLOADS_DIR / video["stored_filename"]
        frame_files = extract_frames(video_path, frames_in, cancel_check=cancel_ev.is_set)
        if not frame_files:
            raise RuntimeError("No frames were extracted from the video.")

        frames_out.mkdir(parents=True, exist_ok=True)
        total = len(frame_files)

        # Stage 3: AI face replacement frame by frame
        _update_job(job_id, stage="ai_face_replacement", progress=0.18)
        prev_bboxes: dict[str, list[float]] = {}
        for idx, frame_path in enumerate(frame_files):
            if cancel_ev.is_set():
                raise InterruptedError("Processing cancelled.")

            frame = cv2.imread(str(frame_path))
            if frame is None:
                continue

            swapped = swap_frame_faces(
                frame,
                target_embeddings,
                replacement_faces,
                prev_bboxes=prev_bboxes,
            )
            out_frame_path = frames_out / frame_path.name
            cv2.imwrite(str(out_frame_path), swapped)

            if idx % 3 == 0 or idx == total - 1:
                pct = 0.18 + ((idx + 1) / total) * 0.67
                _update_job(job_id, stage="ai_face_replacement", progress=pct)

        if cancel_ev.is_set():
            raise InterruptedError("Cancelled.")

        # Stage 4: Frame reconstruction & audio synchronization
        _update_job(job_id, stage="frame_reconstruction", progress=0.88)
        output_filename = f"{video_id}_{job_id}.mp4"
        output_path = PROCESSED_DIR / output_filename

        _update_job(job_id, stage="audio_synchronization", progress=0.93)
        reconstruct_video(
            frames_dir=frames_out,
            source_video_path=video_path,
            output_path=output_path,
            fps=float(video["fps"] or 30.0),
            has_audio=bool(video["has_audio"]),
        )

        _update_job(
            job_id,
            status="completed",
            stage="final_video_generation",
            progress=1.0,
            output_filename=output_filename,
        )
    except InterruptedError:
        _update_job(job_id, status="cancelled", stage="cancelled")
    except Exception as exc:
        _update_job(job_id, status="failed", stage="failed", error=str(exc))
    finally:
        shutil.rmtree(job_temp_dir, ignore_errors=True)
        with _flags_lock:
            _cancel_flags.pop(job_id, None)
