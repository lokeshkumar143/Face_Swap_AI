from typing import Optional
from pydantic import BaseModel, Field


class VideoUploadResponse(BaseModel):
    video_id: str
    filename: str
    size_bytes: int
    duration: float
    width: int
    height: int
    fps: float
    has_audio: bool
    thumbnail_url: str
    preview_url: str


class DetectedFaceOut(BaseModel):
    id: str
    video_id: str
    person_label: str
    thumbnail_url: str
    frame_count: int
    first_appearance: float
    last_appearance: float
    confidence: float


class AnalysisStatusResponse(BaseModel):
    video_id: str
    status: str
    error: Optional[str] = None
    faces: list[DetectedFaceOut] = Field(default_factory=list)


class ReplacementUploadResponse(BaseModel):
    assignment_id: str
    video_id: str
    face_id: str
    image_url: str
    face_count: int
    warning: Optional[str] = None


class ProcessRequest(BaseModel):
    face_ids: list[str]
    consent_confirmed: bool


class JobStatusResponse(BaseModel):
    job_id: str
    video_id: str
    job_type: str
    status: str
    stage: str
    progress: float
    error: Optional[str] = None
    preview_url: Optional[str] = None
    download_url: Optional[str] = None
