import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
UPLOADS_DIR = BASE_DIR / "uploads"
PROCESSED_DIR = BASE_DIR / "processed"
TEMP_DIR = BASE_DIR / "temp"
MODELS_DIR = BASE_DIR / "models"
DATA_DIR = BASE_DIR / "data"
DB_PATH = Path(os.environ.get("DB_PATH", str(BASE_DIR / "studio.db")))

for _d in (UPLOADS_DIR, PROCESSED_DIR, TEMP_DIR, MODELS_DIR, DATA_DIR):
    _d.mkdir(parents=True, exist_ok=True)

ALLOWED_VIDEO_EXTENSIONS = {".mp4", ".mov", ".webm"}
ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}

MAX_VIDEO_BYTES = 250 * 1024 * 1024  # 250 MB
MAX_IMAGE_BYTES = 20 * 1024 * 1024   # 20 MB

INSWAPPER_URL = (
    "https://huggingface.co/ezioruan/inswapper_128.onnx/resolve/main/inswapper_128.onnx"
)
INSWAPPER_PATH = MODELS_DIR / "inswapper_128.onnx"
