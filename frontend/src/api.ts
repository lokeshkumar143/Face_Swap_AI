export interface VideoUploadResponse {
  video_id: string;
  filename: string;
  size_bytes: number;
  duration: number;
  width: number;
  height: number;
  fps: number;
  has_audio: boolean;
  thumbnail_url: string;
  preview_url: string;
}

export interface DetectedFace {
  id: string;
  video_id: string;
  person_label: string;
  thumbnail_url: string;
  frame_count: number;
  first_appearance: number;
  last_appearance: number;
  confidence: number;
}

export interface AnalysisStatusResponse {
  video_id: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'cancelled';
  error?: string | null;
  faces: DetectedFace[];
}

export interface ReplacementUploadResponse {
  assignment_id: string;
  video_id: string;
  face_id: string;
  image_url: string;
  face_count: number;
  warning?: string | null;
}

export interface JobStatusResponse {
  job_id: string;
  video_id: string;
  job_type: 'analysis' | 'process';
  status: 'queued' | 'running' | 'completed' | 'failed' | 'cancelled';
  stage: string;
  progress: number;
  error?: string | null;
  preview_url?: string | null;
  download_url?: string | null;
}

const STORAGE_KEY = 'faceswap_api_base';

export function getApiBase(): string {
  const envBase = (import.meta.env.VITE_API_BASE as string | undefined) || '';
  if (envBase) return envBase.replace(/\/+$/, '');
  try {
    return (localStorage.getItem(STORAGE_KEY) || '').replace(/\/+$/, '');
  } catch {
    return '';
  }
}

export function setApiBase(url: string): void {
  try {
    const clean = url.trim().replace(/\/+$/, '');
    if (clean) localStorage.setItem(STORAGE_KEY, clean);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function apiUrl(path: string): string {
  return `${getApiBase()}${path}`;
}

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(apiUrl('/api/health'));
    return res.ok;
  } catch {
    return false;
  }
}

export function uploadVideoWithProgress(
  file: File,
  onProgress: (ratio: number) => void,
): Promise<VideoUploadResponse> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', apiUrl('/api/videos/upload'));

    xhr.upload.onprogress = (ev) => {
      if (ev.lengthComputable && ev.total > 0) {
        onProgress(ev.loaded / ev.total);
      }
    };

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(data as VideoUploadResponse);
        } else {
          reject(new Error(data?.detail || `Upload failed (${xhr.status})`));
        }
      } catch {
        reject(new Error(`Upload failed (${xhr.status})`));
      }
    };

    xhr.onerror = () => reject(new Error('Network error while uploading video.'));

    const form = new FormData();
    form.append('file', file);
    xhr.send(form);
  });
}

export async function startAnalysis(
  videoId: string,
): Promise<{ job_id: string }> {
  const res = await fetch(apiUrl(`/api/videos/${videoId}/analyze`), {
    method: 'POST',
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.detail || 'Failed to start analysis');
  return data;
}

export async function fetchAnalysis(
  videoId: string,
): Promise<AnalysisStatusResponse> {
  const res = await fetch(apiUrl(`/api/videos/${videoId}/analysis`));
  const data = await res.json();
  if (!res.ok) throw new Error(data?.detail || 'Failed to fetch analysis');
  return data;
}

export async function uploadReplacementFace(
  videoId: string,
  faceId: string,
  file: File,
  crop?: { x: number; y: number; width: number; height: number },
): Promise<ReplacementUploadResponse> {
  const form = new FormData();
  form.append('face_id', faceId);
  form.append('file', file);
  if (crop) {
    form.append('crop_json', JSON.stringify(crop));
  }

  const res = await fetch(apiUrl(`/api/videos/${videoId}/replacement`), {
    method: 'POST',
    body: form,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.detail || 'Failed to upload replacement face');
  }
  return data;
}

export async function startProcessing(
  videoId: string,
  faceIds: string[],
  consentConfirmed: boolean,
): Promise<{ job_id: string }> {
  const res = await fetch(apiUrl(`/api/videos/${videoId}/process`), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      face_ids: faceIds,
      consent_confirmed: consentConfirmed,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.detail || 'Failed to start processing');
  return data;
}

export async function fetchJobStatus(
  jobId: string,
): Promise<JobStatusResponse> {
  const res = await fetch(apiUrl(`/api/jobs/${jobId}/status`));
  const data = await res.json();
  if (!res.ok) throw new Error(data?.detail || 'Failed to fetch job status');
  return data;
}

export async function cancelJob(jobId: string): Promise<void> {
  const res = await fetch(apiUrl(`/api/jobs/${jobId}/cancel`), {
    method: 'POST',
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data?.detail || 'Failed to cancel job');
  }
}
