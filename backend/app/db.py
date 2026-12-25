import sqlite3
from contextlib import contextmanager
from typing import Iterator

from .config import DB_PATH


def init_db() -> None:
    with get_db() as conn:
        conn.executescript(
            """
            PRAGMA journal_mode=WAL;
            PRAGMA foreign_keys=ON;

            CREATE TABLE IF NOT EXISTS videos (
                id TEXT PRIMARY KEY,
                original_filename TEXT NOT NULL,
                stored_filename TEXT NOT NULL,
                mime_type TEXT,
                size_bytes INTEGER NOT NULL,
                duration REAL,
                width INTEGER,
                height INTEGER,
                fps REAL,
                has_audio INTEGER DEFAULT 0,
                thumbnail_path TEXT,
                analysis_status TEXT NOT NULL DEFAULT 'pending',
                analysis_error TEXT,
                created_at TEXT NOT NULL DEFAULT (datetime('now'))
            );

            CREATE TABLE IF NOT EXISTS detected_faces (
                id TEXT PRIMARY KEY,
                video_id TEXT NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
                person_label TEXT NOT NULL,
                thumbnail_path TEXT NOT NULL,
                frame_count INTEGER NOT NULL,
                first_appearance REAL NOT NULL,
                last_appearance REAL NOT NULL,
                confidence REAL NOT NULL,
                embedding BLOB NOT NULL,
                tracks_json TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS replacement_assignments (
                id TEXT PRIMARY KEY,
                video_id TEXT NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
                face_id TEXT NOT NULL REFERENCES detected_faces(id) ON DELETE CASCADE,
                image_filename TEXT NOT NULL,
                crop_json TEXT,
                face_count INTEGER NOT NULL DEFAULT 1,
                created_at TEXT NOT NULL DEFAULT (datetime('now')),
                UNIQUE(video_id, face_id)
            );

            CREATE TABLE IF NOT EXISTS jobs (
                id TEXT PRIMARY KEY,
                video_id TEXT NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
                job_type TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'queued',
                stage TEXT NOT NULL DEFAULT 'queued',
                progress REAL NOT NULL DEFAULT 0.0,
                error TEXT,
                output_filename TEXT,
                consent_confirmed INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL DEFAULT (datetime('now')),
                updated_at TEXT NOT NULL DEFAULT (datetime('now'))
            );
            """
        )


@contextmanager
def get_db() -> Iterator[sqlite3.Connection]:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()
