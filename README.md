# Face Swap AI

Interactive 66,000-dot WebGL hero + full-stack AI Face Swap Video Studio (React, TypeScript, Vite, Three.js, FastAPI, FFmpeg, InsightFace).

## Local Development

1. Start the FastAPI backend:
   ```sh
   backend/.venv/bin/uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
   ```
2. Start the Vite frontend:
   ```sh
   npm run dev
   ```
