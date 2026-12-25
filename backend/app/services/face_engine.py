import threading
import urllib.request
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Callable, Optional

import cv2
import numpy as np
from insightface.app import FaceAnalysis
from insightface.model_zoo import get_model
from insightface.utils import face_align
from scipy.optimize import linear_sum_assignment

from ..config import INSWAPPER_PATH, INSWAPPER_URL, TEMP_DIR


_model_lock = threading.Lock()
_face_app: Optional[FaceAnalysis] = None
_swapper: Any = None


def _create_oval_mask(size: int = 128) -> np.ndarray:
    """Soft anatomical face mask in 128x128 aligned space preserving natural cheek/jaw structure."""
    mask = np.zeros((size, size), dtype=np.float32)
    center = (size // 2, int(size * 0.54))
    axes = (int(size * 0.36), int(size * 0.44))
    cv2.ellipse(mask, center, axes, 0, 0, 360, 1.0, -1)
    mask[:3, :] = 0.0
    mask[-3:, :] = 0.0
    mask[:, :4] = 0.0
    mask[:, -4:] = 0.0
    mask = cv2.GaussianBlur(mask, (21, 21), 0)
    return np.clip(mask, 0.0, 1.0)


_OVAL_MASK_128 = _create_oval_mask(128)


def get_face_analyzer() -> FaceAnalysis:
    global _face_app
    with _model_lock:
        if _face_app is None:
            app = FaceAnalysis(
                name="buffalo_l",
                providers=["CPUExecutionProvider"],
            )
            app.prepare(ctx_id=0, det_size=(640, 640), det_thresh=0.5)
            _face_app = app
        return _face_app


def get_face_swapper() -> Any:
    global _swapper
    with _model_lock:
        if _swapper is None:
            if not INSWAPPER_PATH.exists():
                INSWAPPER_PATH.parent.mkdir(parents=True, exist_ok=True)
                urllib.request.urlretrieve(INSWAPPER_URL, str(INSWAPPER_PATH))
            _swapper = get_model(
                str(INSWAPPER_PATH),
                providers=["CPUExecutionProvider"],
            )
        return _swapper


@dataclass
class TrackedPerson:
    person_id: str
    label: str
    embeddings: list[np.ndarray] = field(default_factory=list)
    frame_indices: list[int] = field(default_factory=list)
    timestamps: list[float] = field(default_factory=list)
    confidences: list[float] = field(default_factory=list)
    bboxes: dict[int, list[float]] = field(default_factory=dict)
    best_crop: Optional[np.ndarray] = None
    best_score: float = -1.0

    @property
    def mean_embedding(self) -> np.ndarray:
        avg = np.mean(self.embeddings, axis=0)
        norm = np.linalg.norm(avg)
        return avg / norm if norm > 0 else avg


def _cosine_sim(a: np.ndarray, b: np.ndarray) -> float:
    na = np.linalg.norm(a)
    nb = np.linalg.norm(b)
    if na == 0 or nb == 0:
        return 0.0
    return float(np.dot(a, b) / (na * nb))


def _bbox_iou(a: list[float], b: list[float]) -> float:
    ix1 = max(a[0], b[0])
    iy1 = max(a[1], b[1])
    ix2 = min(a[2], b[2])
    iy2 = min(a[3], b[3])
    inter = max(0.0, ix2 - ix1) * max(0.0, iy2 - iy1)
    if inter <= 0:
        return 0.0
    area_a = max(1.0, (a[2] - a[0]) * (a[3] - a[1]))
    area_b = max(1.0, (b[2] - b[0]) * (b[3] - b[1]))
    return inter / (area_a + area_b - inter)


def _crop_face(frame: np.ndarray, bbox: np.ndarray, pad: float = 0.28) -> np.ndarray:
    h, w = frame.shape[:2]
    x1, y1, x2, y2 = [float(v) for v in bbox]
    bw, bh = x2 - x1, y2 - y1
    cx, cy = (x1 + x2) * 0.5, (y1 + y2) * 0.5
    half = max(bw, bh) * (0.5 + pad)
    nx1 = max(0, int(cx - half))
    ny1 = max(0, int(cy - half))
    nx2 = min(w, int(cx + half))
    ny2 = min(h, int(cy + half))
    crop = frame[ny1:ny2, nx1:nx2]
    if crop.size == 0:
        return frame[0:min(h, 128), 0:min(w, 128)]
    return cv2.resize(crop, (256, 256), interpolation=cv2.INTER_AREA)


def _merge_tracks(tracks: list[TrackedPerson]) -> list[TrackedPerson]:
    """Consolidate fragmented tracks belonging to the same person across head turns/reappearances."""
    if len(tracks) <= 1:
        return tracks

    merged = list(tracks)
    changed = True
    while changed and len(merged) > 1:
        changed = False
        best_pair: Optional[tuple[int, int]] = None
        best_sim = 0.34  # threshold for cross-angle identity merge

        for i in range(len(merged)):
            for j in range(i + 1, len(merged)):
                # Never merge two people who appear in the same frame
                if set(merged[i].frame_indices) & set(merged[j].frame_indices):
                    continue
                sim = _cosine_sim(merged[i].mean_embedding, merged[j].mean_embedding)
                if sim > best_sim:
                    best_sim = sim
                    best_pair = (i, j)

        if best_pair is not None:
            i, j = best_pair
            a, b = merged[i], merged[j]
            a.embeddings.extend(b.embeddings)
            a.frame_indices.extend(b.frame_indices)
            a.timestamps.extend(b.timestamps)
            a.confidences.extend(b.confidences)
            a.bboxes.update(b.bboxes)
            if b.best_score > a.best_score and b.best_crop is not None:
                a.best_score = b.best_score
                a.best_crop = b.best_crop
            merged.pop(j)
            changed = True

    return merged


def analyze_video_faces(
    video_path: Path,
    video_id: str,
    fps: float,
    progress_cb: Optional[Callable[[str, float], None]] = None,
    cancel_check: Optional[Callable[[], bool]] = None,
) -> list[dict[str, Any]]:
    analyzer = get_face_analyzer()
    cap = cv2.VideoCapture(str(video_path))
    if not cap.isOpened():
        raise RuntimeError("Could not open video for face analysis.")

    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT) or 0)
    step = max(1, int(round(fps / 3.0))) if fps > 0 else 10

    tracks: list[TrackedPerson] = []
    frame_idx = 0
    sampled_count = 0

    try:
        while True:
            if cancel_check and cancel_check():
                raise InterruptedError("Analysis cancelled.")

            ret, frame = cap.read()
            if not ret:
                break

            if frame_idx % step == 0:
                sampled_count += 1
                raw_faces = analyzer.get(frame)
                # Filter out tiny/low-confidence false positives
                faces = [
                    f
                    for f in raw_faces
                    if float(f.det_score) >= 0.55
                    and (f.bbox[2] - f.bbox[0]) >= 32
                    and (f.bbox[3] - f.bbox[1]) >= 32
                ]
                ts = frame_idx / fps if fps > 0 else 0.0

                if faces:
                    if not tracks:
                        for f in faces:
                            pid = f"person_{len(tracks) + 1}"
                            tp = TrackedPerson(person_id=pid, label=f"Person {len(tracks) + 1}")
                            score = float(f.det_score)
                            area = float((f.bbox[2] - f.bbox[0]) * (f.bbox[3] - f.bbox[1]))
                            tp.embeddings.append(f.normed_embedding)
                            tp.frame_indices.append(frame_idx)
                            tp.timestamps.append(ts)
                            tp.confidences.append(score)
                            tp.bboxes[frame_idx] = [float(v) for v in f.bbox]
                            tp.best_crop = _crop_face(frame, f.bbox)
                            tp.best_score = score * np.sqrt(max(area, 1.0))
                            tracks.append(tp)
                    else:
                        cost = np.ones((len(tracks), len(faces)), dtype=np.float32)
                        for ti, tr in enumerate(tracks):
                            t_emb = tr.mean_embedding
                            for fi, f in enumerate(faces):
                                sim = _cosine_sim(t_emb, f.normed_embedding)
                                cost[ti, fi] = 1.0 - sim

                        row_ind, col_ind = linear_sum_assignment(cost)
                        matched_faces = set()
                        for r, c in zip(row_ind, col_ind):
                            sim = 1.0 - cost[r, c]
                            if sim >= 0.36:
                                f = faces[c]
                                tr = tracks[r]
                                score = float(f.det_score)
                                tr.embeddings.append(f.normed_embedding)
                                tr.frame_indices.append(frame_idx)
                                tr.timestamps.append(ts)
                                tr.confidences.append(score)
                                tr.bboxes[frame_idx] = [float(v) for v in f.bbox]
                                area = float((f.bbox[2] - f.bbox[0]) * (f.bbox[3] - f.bbox[1]))
                                quality = score * np.sqrt(max(area, 1.0))
                                if quality > tr.best_score:
                                    tr.best_score = quality
                                    tr.best_crop = _crop_face(frame, f.bbox)
                                matched_faces.add(c)

                        for fi, f in enumerate(faces):
                            if fi not in matched_faces:
                                pid = f"person_{len(tracks) + 1}"
                                tp = TrackedPerson(person_id=pid, label=f"Person {len(tracks) + 1}")
                                score = float(f.det_score)
                                area = float((f.bbox[2] - f.bbox[0]) * (f.bbox[3] - f.bbox[1]))
                                tp.embeddings.append(f.normed_embedding)
                                tp.frame_indices.append(frame_idx)
                                tp.timestamps.append(ts)
                                tp.confidences.append(score)
                                tp.bboxes[frame_idx] = [float(v) for v in f.bbox]
                                tp.best_crop = _crop_face(frame, f.bbox)
                                tp.best_score = score * np.sqrt(max(area, 1.0))
                                tracks.append(tp)

                if progress_cb and total_frames > 0:
                    progress_cb("face_detection", min(0.95, frame_idx / total_frames))

            frame_idx += 1
    finally:
        cap.release()

    tracks = _merge_tracks(tracks)

    # Filter out single-frame noise if video had >5 sampled frames
    if sampled_count > 5:
        filtered = [t for t in tracks if len(t.frame_indices) >= 2]
        if filtered:
            tracks = filtered

    # Order most prominent identities first
    tracks.sort(key=lambda t: len(t.frame_indices), reverse=True)

    faces_dir = TEMP_DIR / video_id / "faces"
    faces_dir.mkdir(parents=True, exist_ok=True)

    results: list[dict[str, Any]] = []
    for idx, tr in enumerate(tracks):
        pid = f"person_{idx + 1}"
        thumb_path = faces_dir / f"{pid}.jpg"
        if tr.best_crop is not None:
            cv2.imwrite(str(thumb_path), tr.best_crop, [cv2.IMWRITE_JPEG_QUALITY, 92])

        results.append(
            {
                "id": f"{video_id}_{pid}",
                "video_id": video_id,
                "person_label": f"Person {idx + 1}",
                "thumbnail_path": str(thumb_path),
                "frame_count": len(tr.frame_indices),
                "first_appearance": round(min(tr.timestamps), 2),
                "last_appearance": round(max(tr.timestamps), 2),
                "confidence": round(float(np.mean(tr.confidences)), 3),
                "embedding": tr.mean_embedding.astype(np.float32).tobytes(),
                "tracks": tr.bboxes,
            }
        )

    if progress_cb:
        progress_cb("identity_tracking", 1.0)
    return results


def detect_replacement_face(image_path: Path) -> tuple[int, Optional[Any]]:
    img = cv2.imread(str(image_path))
    if img is None:
        raise ValueError("Unable to decode uploaded image.")
    analyzer = get_face_analyzer()
    faces = analyzer.get(img)
    if not faces:
        return 0, None
    faces_sorted = sorted(
        faces,
        key=lambda f: float(f.det_score) * max(1.0, (f.bbox[2] - f.bbox[0]) * (f.bbox[3] - f.bbox[1])),
        reverse=True,
    )
    return len(faces), faces_sorted[0]


def _match_skin_tone(fake_bgr: np.ndarray, target_bgr: np.ndarray, mask: np.ndarray) -> np.ndarray:
    """Transfer target lighting & skin-tone statistics in LAB space inside the face oval."""
    core = mask > 0.5
    if np.count_nonzero(core) < 50:
        return fake_bgr

    fake_lab = cv2.cvtColor(fake_bgr, cv2.COLOR_BGR2LAB).astype(np.float32)
    targ_lab = cv2.cvtColor(target_bgr, cv2.COLOR_BGR2LAB).astype(np.float32)

    out_lab = fake_lab.copy()
    for ch in range(3):
        f_vals = fake_lab[:, :, ch][core]
        t_vals = targ_lab[:, :, ch][core]
        f_mean, f_std = float(np.mean(f_vals)), max(float(np.std(f_vals)), 1e-3)
        t_mean, t_std = float(np.mean(t_vals)), max(float(np.std(t_vals)), 1e-3)
        matched = (fake_lab[:, :, ch] - f_mean) * (t_std / f_std) + t_mean
        # Blend 65% toward target tone so identity features stay crisp while lighting matches
        out_lab[:, :, ch] = 0.35 * fake_lab[:, :, ch] + 0.65 * matched

    out_lab = np.clip(out_lab, 0, 255).astype(np.uint8)
    return cv2.cvtColor(out_lab, cv2.COLOR_LAB2BGR)


def _sharpen_face(bgr: np.ndarray) -> np.ndarray:
    """Subtle unsharp mask to restore crispness on 128x128 neural swap output."""
    blur = cv2.GaussianBlur(bgr, (0, 0), sigmaX=1.0)
    sharp = cv2.addWeighted(bgr, 1.35, blur, -0.35, 0)
    return np.clip(sharp, 0, 255).astype(np.uint8)


def _face_aspect_ratio(face: Any) -> float:
    """Compute width-to-height facial structure ratio in local eye-aligned coordinates."""
    lmk = getattr(face, "landmark_2d_106", None)
    if lmk is None or len(lmk) < 106:
        return 1.0
    eye_vec = face.kps[1] - face.kps[0]
    norm = float(np.linalg.norm(eye_vec))
    if norm < 1e-3:
        return 1.0
    ux, uy = eye_vec / norm
    vx, vy = -uy, ux
    pts = lmk - lmk.mean(axis=0, keepdims=True)
    u = pts[:, 0] * ux + pts[:, 1] * uy
    v = pts[:, 0] * vx + pts[:, 1] * vy
    w = float(np.percentile(u, 98) - np.percentile(u, 2))
    h = float(np.percentile(v, 98) - np.percentile(v, 2))
    return w / max(h, 1e-3)


def _blend_swapped_face(
    frame_bgr: np.ndarray,
    target_face: Any,
    source_face: Any,
    swapper: Any,
) -> np.ndarray:
    bgr_fake, M = swapper.get(frame_bgr, target_face, source_face, paste_back=False)
    aimg, _ = face_align.norm_crop2(frame_bgr, target_face.kps, 128)

    bgr_fake = _match_skin_tone(bgr_fake, aimg, _OVAL_MASK_128)
    bgr_fake = _sharpen_face(bgr_fake)

    # Preserve source person's facial width-to-height structure when pasting back
    src_ratio = _face_aspect_ratio(source_face)
    tgt_ratio = _face_aspect_ratio(target_face)
    scale_x = float(np.clip(src_ratio / max(tgt_ratio, 1e-3), 0.94, 1.12))
    inv_sx = 1.0 / scale_x

    m3 = np.vstack([M, [0.0, 0.0, 1.0]])
    s3 = np.array(
        [
            [inv_sx, 0.0, 64.0 * (1.0 - inv_sx)],
            [0.0, 1.0, 0.0],
            [0.0, 0.0, 1.0],
        ],
        dtype=np.float64,
    )
    m_adj = (s3 @ m3)[:2]

    h, w = frame_bgr.shape[:2]
    im_mat = cv2.invertAffineTransform(m_adj)
    warped_fake = cv2.warpAffine(
        bgr_fake,
        im_mat,
        (w, h),
        flags=cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REFLECT_101,
    )
    warped_mask = cv2.warpAffine(
        _OVAL_MASK_128,
        im_mat,
        (w, h),
        flags=cv2.INTER_LINEAR,
        borderValue=0.0,
    )
    alpha = np.clip(warped_mask, 0.0, 1.0)[..., None]
    blended = alpha * warped_fake.astype(np.float32) + (1.0 - alpha) * frame_bgr.astype(np.float32)
    return np.clip(blended, 0, 255).astype(np.uint8)


def swap_frame_faces(
    frame_bgr: np.ndarray,
    target_embeddings: dict[str, np.ndarray],
    replacement_faces: dict[str, Any],
    prev_bboxes: Optional[dict[str, list[float]]] = None,
) -> np.ndarray:
    analyzer = get_face_analyzer()
    swapper = get_face_swapper()

    detected = analyzer.get(frame_bgr)
    if not detected:
        return frame_bgr

    out = frame_bgr.copy()
    target_ids = list(target_embeddings.keys())

    cost = np.ones((len(target_ids), len(detected)), dtype=np.float32)
    for ti, fid in enumerate(target_ids):
        t_emb = target_embeddings[fid]
        p_box = prev_bboxes.get(fid) if prev_bboxes is not None else None
        for di, d_face in enumerate(detected):
            sim = _cosine_sim(t_emb, d_face.normed_embedding)
            iou_bonus = 0.0
            if p_box is not None:
                iou_bonus = 0.15 * _bbox_iou(p_box, [float(v) for v in d_face.bbox])
            cost[ti, di] = 1.0 - (sim + iou_bonus)

    row_ind, col_ind = linear_sum_assignment(cost)
    for r, c in zip(row_ind, col_ind):
        score = 1.0 - cost[r, c]
        if score >= 0.30:
            fid = target_ids[r]
            source_face = replacement_faces.get(fid)
            if source_face is not None:
                out = _blend_swapped_face(out, detected[c], source_face, swapper)
                if prev_bboxes is not None:
                    prev_bboxes[fid] = [float(v) for v in detected[c].bbox]

    return out
