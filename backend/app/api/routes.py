import json
import uuid
from pathlib import Path
from typing import Optional

from fastapi import APIRouter, File, Form, HTTPException, Query, UploadFile
from fastapi.responses import FileResponse
from PIL import Image

from ..config import (
    ALLOWED_IMAGE_EXTENSIONS,
    ALLOWED_VIDEO_EXTENSIONS,
    MAX_IMAGE_BYTES,
    MAX_VIDEO_BYTES,
    PROCESSED_DIR,
    TEMP_DIR,
    UPLOADS_DIR,
)
from ..db import get_db
from ..schemas import (
    AnalysisStatusResponse,
    DetectedFaceOut,
    JobStatusResponse,
    ProcessRequest,
    ReplacementUploadResponse,
    VideoUploadResponse,
)
from ..services.face_engine import detect_replacement_face
from ..services.video_service import extract_thumbnail, probe_video
from ..workers.job_worker import enqueue_analysis, enqueue_processing, request_cancel

router = APIRouter(prefix="/api")


def _safe_suffix(filename: Optional[str]) -> str:
    return Path(filename or "").suffix.lower()


@router.post("/videos/upload", response_model=VideoUploadResponse)
async def upload_video(file: UploadFile = File(...)) -> VideoUploadResponse:
    ext = _safe_suffix(file.filename)
    if ext not in ALLOWED_VIDEO_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported video format '{ext}'. Allowed: MP4, MOV, WEBM.",
        )

    video_id = str(uuid.uuid4())
    stored_filename = f"{video_id}{ext}"
    dest_path = UPLOADS_DIR / stored_filename

    total_bytes = 0
    try:
        with dest_path.open("wb") as out:
            while True:
                chunk = await file.read(1024 * 1024)
                if not chunk:
                    break
                total_bytes += len(chunk)
                if total_bytes > MAX_VIDEO_BYTES:
                    raise HTTPException(
                        status_code=413,
                        detail=f"Video exceeds maximum size of {MAX_VIDEO_BYTES // (1024 * 1024)} MB.",
                    )
                out.write(chunk)

        if total_bytes == 0:
            raise HTTPException(status_code=400, detail="Uploaded video file is empty.")

        meta = probe_video(dest_path)
        thumb_path = TEMP_DIR / video_id / "thumb.jpg"
        extract_thumbnail(dest_path, thumb_path, seek_sec=min(0.5, meta.duration * 0.1))

        with get_db() as conn:
            conn.execute(
                """
                INSERT INTO videos (
                    id, original_filename, stored_filename, mime_type,
                    size_bytes, duration, width, height, fps, has_audio,
                    thumbnail_path, analysis_status
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                """,
                (
                    video_id,
                    file.filename or stored_filename,
                    stored_filename,
                    file.content_type,
                    total_bytes,
                    meta.duration,
                    meta.width,
                    meta.height,
                    meta.fps,
                    1 if meta.has_audio else 0,
                    str(thumb_path),
                ),
            )
    except HTTPException:
        dest_path.unlink(missing_ok=True)
        raise
    except Exception as exc:
        dest_path.unlink(missing_ok=True)
        raise HTTPException(status_code=400, detail=f"Invalid video file: {exc}")

    return VideoUploadResponse(
        video_id=video_id,
        filename=file.filename or stored_filename,
        size_bytes=total_bytes,
        duration=round(meta.duration, 2),
        width=meta.width,
        height=meta.height,
        fps=meta.fps,
        has_audio=meta.has_audio,
        thumbnail_url=f"/api/videos/{video_id}/thumbnail",
        preview_url=f"/api/videos/{video_id}/preview?mode=original",
    )


@router.get("/videos/{video_id}/thumbnail")
def get_video_thumbnail(video_id: str) -> FileResponse:
    with get_db() as conn:
        row = conn.execute("SELECT thumbnail_path FROM videos WHERE id = ?", (video_id,)).fetchone()
    if not row or not row["thumbnail_path"] or not Path(row["thumbnail_path"]).exists():
        raise HTTPException(status_code=404, detail="Thumbnail not found.")
    return FileResponse(row["thumbnail_path"], media_type="image/jpeg")


@router.post("/videos/{video_id}/analyze")
def analyze_video(video_id: str) -> dict[str, str]:
    with get_db() as conn:
        row = conn.execute("SELECT id FROM videos WHERE id = ?", (video_id,)).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Video not found.")
    job_id = enqueue_analysis(video_id)
    return {"job_id": job_id, "video_id": video_id, "status": "queued"}


@router.get("/videos/{video_id}/analysis", response_model=AnalysisStatusResponse)
def get_analysis(video_id: str) -> AnalysisStatusResponse:
    with get_db() as conn:
        video = conn.execute(
            "SELECT analysis_status, analysis_error FROM videos WHERE id = ?",
            (video_id,),
        ).fetchone()
        if not video:
            raise HTTPException(status_code=404, detail="Video not found.")
        face_rows = conn.execute(
            "SELECT * FROM detected_faces WHERE video_id = ? ORDER BY first_appearance ASC",
            (video_id,),
        ).fetchall()

    faces = [
        DetectedFaceOut(
            id=r["id"],
            video_id=r["video_id"],
            person_label=r["person_label"],
            thumbnail_url=f"/api/videos/{video_id}/faces/{r['id']}/thumbnail",
            frame_count=r["frame_count"],
            first_appearance=r["first_appearance"],
            last_appearance=r["last_appearance"],
            confidence=r["confidence"],
        )
        for r in face_rows
    ]
    return AnalysisStatusResponse(
        video_id=video_id,
        status=video["analysis_status"],
        error=video["analysis_error"],
        faces=faces,
    )


@router.get("/videos/{video_id}/faces", response_model=list[DetectedFaceOut])
def list_faces(video_id: str) -> list[DetectedFaceOut]:
    return get_analysis(video_id).faces


@router.get("/videos/{video_id}/faces/{face_id}/thumbnail")
def get_face_thumbnail(video_id: str, face_id: str) -> FileResponse:
    with get_db() as conn:
        row = conn.execute(
            "SELECT thumbnail_path FROM detected_faces WHERE id = ? AND video_id = ?",
            (face_id, video_id),
        ).fetchone()
    if not row or not Path(row["thumbnail_path"]).exists():
        raise HTTPException(status_code=404, detail="Face thumbnail not found.")
    return FileResponse(row["thumbnail_path"], media_type="image/jpeg")


@router.post("/videos/{video_id}/replacement", response_model=ReplacementUploadResponse)
async def upload_replacement(
    video_id: str,
    face_id: str = Form(...),
    file: UploadFile = File(...),
    crop_json: Optional[str] = Form(None),
) -> ReplacementUploadResponse:
    ext = _safe_suffix(file.filename)
    if ext not in ALLOWED_IMAGE_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported image format '{ext}'. Allowed: JPG, JPEG, PNG, WEBP.",
        )

    with get_db() as conn:
        face = conn.execute(
            "SELECT id FROM detected_faces WHERE id = ? AND video_id = ?",
            (face_id, video_id),
        ).fetchone()
    if not face:
        raise HTTPException(status_code=404, detail="Target detected face not found.")

    raw = await file.read()
    if len(raw) == 0:
        raise HTTPException(status_code=400, detail="Uploaded image is empty.")
    if len(raw) > MAX_IMAGE_BYTES:
        raise HTTPException(
            status_code=413,
            detail=f"Image exceeds maximum size of {MAX_IMAGE_BYTES // (1024 * 1024)} MB.",
        )

    assignment_id = str(uuid.uuid4())
    stored_name = f"rep_{video_id}_{face_id}_{assignment_id[:8]}.png"
    dest_path = UPLOADS_DIR / stored_name

    try:
        from io import BytesIO

        img = Image.open(BytesIO(raw)).convert("RGB")
        if crop_json:
            crop = json.loads(crop_json)
            w, h = img.size
            x = max(0, int(crop.get("x", 0) * w))
            y = max(0, int(crop.get("y", 0) * h))
            cw = max(32, int(crop.get("width", 1) * w))
            ch = max(32, int(crop.get("height", 1) * h))
            img = img.crop((x, y, min(w, x + cw), min(h, y + ch)))
        img.save(dest_path, format="PNG")

        face_count, _ = detect_replacement_face(dest_path)
        if face_count == 0:
            dest_path.unlink(missing_ok=True)
            raise HTTPException(
                status_code=422,
                detail="No detectable face found in the uploaded image. Please choose a clear, front-facing photo.",
            )

        warning = (
            f"Detected {face_count} faces in this photo; the most prominent face will be used."
            if face_count > 1
            else None
        )

        with get_db() as conn:
            conn.execute(
                """
                INSERT INTO replacement_assignments (id, video_id, face_id, image_filename, crop_json, face_count)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT(video_id, face_id) DO UPDATE SET
                    id = excluded.id,
                    image_filename = excluded.image_filename,
                    crop_json = excluded.crop_json,
                    face_count = excluded.face_count,
                    created_at = datetime('now')
                """,
                (assignment_id, video_id, face_id, stored_name, crop_json, face_count),
            )
    except HTTPException:
        dest_path.unlink(missing_ok=True)
        raise
    except Exception as exc:
        dest_path.unlink(missing_ok=True)
        raise HTTPException(status_code=400, detail=f"Invalid replacement image: {exc}")

    return ReplacementUploadResponse(
        assignment_id=assignment_id,
        video_id=video_id,
        face_id=face_id,
        image_url=f"/api/videos/{video_id}/replacement/{face_id}/image?v={assignment_id[:8]}",
        face_count=face_count,
        warning=warning,
    )


@router.get("/videos/{video_id}/replacement/{face_id}/image")
def get_replacement_image(video_id: str, face_id: str) -> FileResponse:
    with get_db() as conn:
        row = conn.execute(
            "SELECT image_filename FROM replacement_assignments WHERE video_id = ? AND face_id = ?",
            (video_id, face_id),
        ).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Replacement image not found.")
    path = UPLOADS_DIR / row["image_filename"]
    if not path.exists():
        raise HTTPException(status_code=404, detail="Replacement image file missing.")
    return FileResponse(path, media_type="image/png")


@router.post("/videos/{video_id}/process")
def start_processing(video_id: str, body: ProcessRequest) -> dict[str, str]:
    if not body.consent_confirmed:
        raise HTTPException(
            status_code=400,
            detail="Explicit consent confirmation is required before generating AI face-swapped video.",
        )
    if not body.face_ids:
        raise HTTPException(status_code=400, detail="Select at least one detected person.")

    with get_db() as conn:
        video = conn.execute("SELECT id FROM videos WHERE id = ?", (video_id,)).fetchone()
        if not video:
            raise HTTPException(status_code=404, detail="Video not found.")
        rows = conn.execute(
            "SELECT face_id FROM replacement_assignments WHERE video_id = ?",
            (video_id,),
        ).fetchall()
    assigned = {r["face_id"] for r in rows}
    missing = [fid for fid in body.face_ids if fid not in assigned]
    if missing:
        raise HTTPException(
            status_code=400,
            detail="Please upload a replacement face for every selected person.",
        )

    job_id = enqueue_processing(video_id, body.face_ids, body.consent_confirmed)
    return {"job_id": job_id, "video_id": video_id, "status": "queued"}


@router.get("/jobs/{job_id}/status", response_model=JobStatusResponse)
def get_job_status(job_id: str) -> JobStatusResponse:
    with get_db() as conn:
        row = conn.execute("SELECT * FROM jobs WHERE id = ?", (job_id,)).fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="Job not found.")

    preview_url = None
    download_url = None
    if row["status"] == "completed" and row["output_filename"]:
        preview_url = f"/api/videos/{row['video_id']}/preview?mode=processed&job_id={job_id}"
        download_url = f"/api/videos/{row['video_id']}/download?job_id={job_id}"

    return JobStatusResponse(
        job_id=row["id"],
        video_id=row["video_id"],
        job_type=row["job_type"],
        status=row["status"],
        stage=row["stage"],
        progress=row["progress"],
        error=row["error"],
        preview_url=preview_url,
        download_url=download_url,
    )


@router.post("/jobs/{job_id}/cancel")
def cancel_job(job_id: str) -> dict[str, object]:
    ok = request_cancel(job_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Active job not found.")
    return {"job_id": job_id, "cancelled": True}


@router.get("/videos/{video_id}/preview")
def preview_video(
    video_id: str,
    mode: str = Query("processed", pattern="^(original|processed)$"),
    job_id: Optional[str] = Query(None),
) -> FileResponse:
    with get_db() as conn:
        if mode == "original":
            row = conn.execute(
                "SELECT stored_filename FROM videos WHERE id = ?",
                (video_id,),
            ).fetchone()
            if not row:
                raise HTTPException(status_code=404, detail="Video not found.")
            path = UPLOADS_DIR / row["stored_filename"]
            media = "video/mp4" if path.suffix.lower() != ".webm" else "video/webm"
            return FileResponse(path, media_type=media)

        if job_id:
            job = conn.execute(
                "SELECT output_filename FROM jobs WHERE id = ? AND video_id = ? AND status = 'completed'",
                (job_id, video_id),
            ).fetchone()
        else:
            job = conn.execute(
                "SELECT output_filename FROM jobs WHERE video_id = ? AND job_type = 'process' AND status = 'completed' ORDER BY updated_at DESC LIMIT 1",
                (video_id,),
            ).fetchone()
    if not job or not job["output_filename"]:
        raise HTTPException(status_code=404, detail="Processed video not found.")
    out_path = PROCESSED_DIR / job["output_filename"]
    if not out_path.exists():
        raise HTTPException(status_code=404, detail="Processed video file missing.")
    return FileResponse(out_path, media_type="video/mp4")


@router.get("/videos/{video_id}/download")
def download_video(
    video_id: str,
    job_id: Optional[str] = Query(None),
) -> FileResponse:
    with get_db() as conn:
        video = conn.execute(
            "SELECT original_filename FROM videos WHERE id = ?",
            (video_id,),
        ).fetchone()
        if job_id:
            job = conn.execute(
                "SELECT output_filename FROM jobs WHERE id = ? AND video_id = ? AND status = 'completed'",
                (job_id, video_id),
            ).fetchone()
        else:
            job = conn.execute(
                "SELECT output_filename FROM jobs WHERE video_id = ? AND job_type = 'process' AND status = 'completed' ORDER BY updated_at DESC LIMIT 1",
                (video_id,),
            ).fetchone()
    if not job or not job["output_filename"]:
        raise HTTPException(status_code=404, detail="Exported video not found.")
    out_path = PROCESSED_DIR / job["output_filename"]
    if not out_path.exists():
        raise HTTPException(status_code=404, detail="Exported video file missing.")

    stem = Path(video["original_filename"]).stem if video else video_id
    return FileResponse(
        out_path,
        media_type="video/mp4",
        filename=f"{stem}_faceswap_ai.mp4",
    )
