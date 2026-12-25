# FaceSwap. — 66,000-Dot WebGL Hero & AI Face Swap Video Studio

> **Live Frontend:** [https://lokeshkumar143.github.io/Face_Swap_AI/](https://lokeshkumar143.github.io/Face_Swap_AI/)

An interactive, full-stack **AI Face Swap Video Studio** built with **React 19**, **TypeScript**, **Three.js (WebGL + custom GLSL)**, **FastAPI**, **FFmpeg 9.1**, **InsightFace**, and **SQLite**.

It pairs a calm, moss-black **66,000-dot 3D WebGL character** that tracks your cursor and glides across every page of the app with a real, frame-accurate **AI video face-replacement pipeline**.

---

## Visual Tour

### 1. The 66,000-Dot Interactive WebGL Hero
![66,000-Dot WebGL Hero](docs/images/hero-assembled.png)

- **Real Byte-Stream Loader**: Streams the 1.48 MB 3D bust GLB via `fetch`, lighting a 96-dot SVG ring clockwise from `000` to `100` before every dot arcs forward in 3D space to assemble the portrait.
- **Custom GLSL Point Cloud**: 66,000 soft Gaussian-falloff dots (`aShade` ridge & thinness lighting, breathing micro-motion, diagonal shine sweep, sage visor glint, and 900 drifting dust motes).
- **Holographic Swap Wave**: Clicking **Swap identity →** (or the bust itself) triggers a 3D scan wave that lifts face points forward, shifts facial contours, and transitions the visor tint between sage (`#7fa8a3`) and cream (`#f0e5c8`).

### 2. Spatial Companion Across Every Studio Page
![Studio Page 01 with 3D Companion](docs/images/studio-upload.png)

When you click **Open Video Studio →**, the 3D character stays alive and **physically glides to frame each page** while evolving its visual state:
- **Page 01 — Upload**: Character glides **right**; upload card sits on the **left**.
- **Page 02 — Detect Faces**: Character glides **left** and scans landmarks with a continuous sage-teal scan band.
- **Page 03 — Assign Faces**: Character glides **right** with visor target-lock glow.
- **Page 04 — Generate**: Character moves **center** with neural face shimmer (`uEnergy`) during synthesis.
- **Page 05 — Preview & Export**: Character glides **left** in its transformed identity state alongside the Before/After player.

### 3. Neural Face Replacement Quality
![Before and After Swap Comparison](docs/images/swap-comparison.png)

- **106-Landmark Structure Preservation**: Computes the source-to-target facial aspect ratio from `landmark_2d_106` so fuller or narrower facial proportions are preserved without pinching.
- **LAB Skin-Tone & Lighting Transfer**: Matches `L`, `a`, `b` statistics inside an anatomical oval mask (`_create_oval_mask`) so swapped faces blend cleanly with neck/hairline lighting and never bleed onto ears.
- **Detail Sharpening & Temporal Continuity**: Applies subtle unsharp masking on the `128×128` neural output and tracks bounding-box IoU across frames to prevent 1-frame flicker during head turns.

---

## System Architecture

```mermaid
flowchart LR
  UI["React 19 + Three.js WebGL"] -->|"XHR Upload & REST Polling"| API["FastAPI Backend"]
  API -->|"Metadata, Frames, H.264 + AAC"| FF["FFmpeg / FFprobe 9.1"]
  API -->|"Face Detection & 512-d ArcFace"| DET["InsightFace buffalo_l"]
  API -->|"Neural Face Swap"| SWP["inswapper_128.onnx"]
  API -->|"Videos, Faces, Jobs"| DB[("SQLite WAL (studio.db)")]
```

---

## Inch-by-Inch Feature Breakdown

### Frontend (`frontend/src/`)
| File | Responsibility |
|---|---|
| [frontend/src/App.tsx](frontend/src/App.tsx) | Manages the 96-dot ring loader, Hero HUD (`IDENTITY A / B`), Hero ↔ Studio view switching, and stage synchronization with `NoaScene`. |
| [frontend/src/bustBuilder.ts](frontend/src/bustBuilder.ts) | Streams the GLB, samples 330,000 surface candidates (`MeshSurfaceSampler`), voxel-thins to 66,000 dots, fits the wraparound visor to the face height map, and computes `aShade`. |
| [frontend/src/NoaScene.ts](frontend/src/NoaScene.ts) | Three.js `WebGLRenderer`, custom vertex/fragment shaders, cursor light raycasting (`z = 2.6`), autonomous orbit, `uStageOffset` spatial gliding, and `prefers-reduced-motion` support. |
| [frontend/src/Studio.tsx](frontend/src/Studio.tsx) | 5-page Studio workflow: drag-and-drop upload (`MP4`/`MOV`/`WEBM`), face appearance timeline bars, per-person replacement upload + crop/zoom, 24-dot progress ring + 7-stage stepper, **Interactive Wipe Slider**, and MP4 export. |
| [frontend/src/api.ts](frontend/src/api.ts) | Typed API client with XHR upload progress, `/api/health` check, and `localStorage`-persisted backend URL configuration for GitHub Pages. |

### Backend (`backend/app/`)
| File | Responsibility |
|---|---|
| [backend/app/main.py](backend/app/main.py) | FastAPI app initialization, CORS middleware, SQLite startup hook, and `/api/health`. |
| [backend/app/config.py](backend/app/config.py) | Storage paths (`uploads/`, `processed/`, `temp/`, `models/`), `DB_PATH` env support, and file-size/format limits (`250 MB` video, `20 MB` image). |
| [backend/app/db.py](backend/app/db.py) | SQLite WAL schema for `videos`, `detected_faces`, `replacement_assignments`, and `jobs`. |
| [backend/app/services/video_service.py](backend/app/services/video_service.py) | `ffprobe` metadata probing, thumbnail generation, `-fps_mode passthrough` frame extraction, and H.264 + AAC audio reconstruction. |
| [backend/app/services/face_engine.py](backend/app/services/face_engine.py) | `buffalo_l` detection, Hungarian identity tracking + cross-angle track merging, replacement validation, and `inswapper_128.onnx` swapping with LAB color transfer. |
| [backend/app/workers/job_worker.py](backend/app/workers/job_worker.py) | `ThreadPoolExecutor` background worker with live stage/progress updates, duplicate-job prevention, cancellation, and temp-folder cleanup. |
| [backend/app/api/routes.py](backend/app/api/routes.py) | All 12 REST endpoints with validation and `FileResponse` Range streaming. |

---

## API Reference

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Backend readiness check |
| `POST` | `/api/videos/upload` | Upload `MP4`/`MOV`/`WEBM`, probe metadata, extract thumbnail |
| `GET` | `/api/videos/{video_id}/thumbnail` | Fetch video thumbnail |
| `POST` | `/api/videos/{video_id}/analyze` | Queue background face detection & identity tracking |
| `GET` | `/api/videos/{video_id}/analysis` | Poll analysis status and tracked identities |
| `GET` | `/api/videos/{video_id}/faces` | List tracked people with frame counts & timestamps |
| `POST` | `/api/videos/{video_id}/replacement` | Upload & validate replacement photo (`JPG`/`PNG`/`WEBP`) + optional crop |
| `POST` | `/api/videos/{video_id}/process` | Start AI face replacement job (requires consent confirmation) |
| `GET` | `/api/jobs/{job_id}/status` | Poll real stage & percentage progress |
| `POST` | `/api/jobs/{job_id}/cancel` | Cancel an active analysis or replacement job |
| `GET` | `/api/videos/{video_id}/preview` | Stream `original` or `processed` video |
| `GET` | `/api/videos/{video_id}/download` | Download final AI-modified MP4 with synchronized audio |

---

## Running Locally

### Prerequisites
- **Node.js 20+**
- **Python 3.11** + **FFmpeg** (`brew install ffmpeg`)

### 1. Start the Backend
```sh
python3.11 -m venv backend/.venv
backend/.venv/bin/pip install -r backend/requirements.txt
backend/.venv/bin/uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```
*(On first analysis/swap, `buffalo_l` and `inswapper_128.onnx` are automatically downloaded and cached.)*

### 2. Start the Frontend
```sh
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173/` (Vite automatically proxies `/api` to `http://127.0.0.1:8000`).

---

## Deployment & Database

- **Frontend (GitHub Pages)**: Automatically built and deployed via [.github/workflows/deploy.yml](.github/workflows/deploy.yml). Set repository variable `VITE_API_BASE` to your hosted backend URL.
- **Backend (Render / Docker)**:
  - **Render**: Deploy via [render.yaml](render.yaml) (`New + → Blueprint`, `standard` 2 GB+ RAM plan).
  - **Docker Compose**: Run `cd backend && docker compose up -d` using [backend/Dockerfile](backend/Dockerfile) and [backend/docker-compose.yml](backend/docker-compose.yml) (persists `uploads/`, `processed/`, `models/`, and `data/studio.db`).
- **Inspecting DB in DBeaver**: Create a new **SQLite** connection pointing to `backend/studio.db` (local) or `backend/data/studio.db` (Docker) to browse `videos`, `detected_faces`, `replacement_assignments`, and `jobs`.

---

## Ethics & Consent
This application requires explicit user consent confirmation before generating any AI-modified video and labels swapped outputs as **AI-Modified**. Use only with the consent of all identifiable individuals and in compliance with applicable model licenses (`inswapper_128.onnx` is intended for non-commercial/research use unless separately licensed).
