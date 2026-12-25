import { useEffect, useRef, useState } from 'react';
import {
  type AnalysisStatusResponse,
  type DetectedFace,
  type JobStatusResponse,
  type ReplacementUploadResponse,
  type VideoUploadResponse,
  apiUrl,
  cancelJob,
  checkHealth,
  fetchAnalysis,
  fetchJobStatus,
  getApiBase,
  setApiBase,
  startAnalysis,
  startProcessing,
  uploadReplacementFace,
  uploadVideoWithProgress,
} from './api';
import { type StudioStage } from './NoaScene';
import './studio.css';

interface StudioProps {
  onBackToHero: () => void;
  onSwapPulse?: () => void;
  onStageChange?: (stage: StudioStage) => void;
}

const STAGE_LABELS: Record<string, string> = {
  queued: 'Queued',
  video_preparation: 'Video preparation',
  frame_extraction: 'Frame extraction',
  face_detection: 'Face detection',
  identity_tracking: 'Identity tracking',
  face_alignment: 'Face alignment',
  ai_face_replacement: 'AI face replacement',
  frame_reconstruction: 'Frame reconstruction',
  audio_synchronization: 'Audio synchronization',
  final_video_generation: 'Final video generation',
  completed: 'Completed',
  cancelled: 'Cancelled',
  failed: 'Failed',
};

const PROCESS_STAGES = [
  'video_preparation',
  'frame_extraction',
  'face_alignment',
  'ai_face_replacement',
  'frame_reconstruction',
  'audio_synchronization',
  'final_video_generation',
] as const;

const MAX_VIDEO_MB = 250;
const MAX_IMAGE_MB = 20;

function fmtTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export default function Studio({
  onBackToHero,
  onSwapPulse,
  onStageChange,
}: StudioProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const origVideoRef = useRef<HTMLVideoElement>(null);
  const swappedVideoRef = useRef<HTMLVideoElement>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);

  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [video, setVideo] = useState<VideoUploadResponse | null>(null);

  const [analysisJobId, setAnalysisJobId] = useState<string | null>(null);
  const [analysisJob, setAnalysisJob] = useState<JobStatusResponse | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisStatusResponse | null>(null);

  const [selectedFaceIds, setSelectedFaceIds] = useState<string[]>([]);
  const [replacements, setReplacements] = useState<
    Record<string, ReplacementUploadResponse>
  >({});
  const [repFiles, setRepFiles] = useState<Record<string, File>>({});
  const [repErrors, setRepErrors] = useState<Record<string, string>>({});
  const [repLoading, setRepLoading] = useState<Record<string, boolean>>({});
  const [crops, setCrops] = useState<
    Record<string, { x: number; y: number; zoom: number }>
  >({});

  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [processJobId, setProcessJobId] = useState<string | null>(null);
  const [processJob, setProcessJob] = useState<JobStatusResponse | null>(null);
  const [processError, setProcessError] = useState<string | null>(null);

  const [previewMode, setPreviewMode] = useState<
    'original' | 'processed' | 'split' | 'wipe'
  >('original');
  const [wipePct, setWipePct] = useState(50);
  const [wiping, setWiping] = useState(false);
  const wipeContainerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const [apiInput, setApiInput] = useState(() => getApiBase());
  const [activePage, setActivePage] = useState<
    'upload' | 'analyze' | 'select' | 'process' | 'preview'
  >('upload');

  useEffect(() => {
    let mounted = true;
    void checkHealth().then((ok) => {
      if (mounted) setBackendOnline(ok);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Poll analysis job & face list
  useEffect(() => {
    if (!video || !analysisJobId) return;
    let active = true;
    const timer = setInterval(async () => {
      try {
        const [jobRes, anaRes] = await Promise.all([
          fetchJobStatus(analysisJobId),
          fetchAnalysis(video.video_id),
        ]);
        if (!active) return;
        setAnalysisJob(jobRes);
        setAnalysis(anaRes);
        if (
          jobRes.status === 'completed' ||
          jobRes.status === 'failed' ||
          jobRes.status === 'cancelled'
        ) {
          clearInterval(timer);
          if (anaRes.faces.length > 0) {
            setSelectedFaceIds((prev) =>
              prev.length > 0 ? prev : [anaRes.faces[0].id],
            );
          }
        }
      } catch {
        // ignore transient poll error
      }
    }, 800);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [video, analysisJobId]);

  // Poll processing job
  useEffect(() => {
    if (!processJobId) return;
    let active = true;
    const timer = setInterval(async () => {
      try {
        const jobRes = await fetchJobStatus(processJobId);
        if (!active) return;
        setProcessJob(jobRes);
        if (
          jobRes.status === 'completed' ||
          jobRes.status === 'failed' ||
          jobRes.status === 'cancelled'
        ) {
          clearInterval(timer);
          if (jobRes.status === 'completed') {
            setPreviewMode('wipe');
            setActivePage('preview');
            onSwapPulse?.();
          } else if (jobRes.error) {
            setProcessError(jobRes.error);
          }
        }
      } catch {
        // ignore transient poll error
      }
    }, 800);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [processJobId]);

  const handleVideoFile = async (file: File) => {
    setUploadError(null);
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!['mp4', 'mov', 'webm'].includes(ext)) {
      setUploadError('Unsupported video format. Please upload MP4, MOV, or WEBM.');
      return;
    }
    if (file.size > MAX_VIDEO_MB * 1024 * 1024) {
      setUploadError(`Video exceeds maximum size of ${MAX_VIDEO_MB} MB.`);
      return;
    }

    setVideo(null);
    setAnalysis(null);
    setAnalysisJob(null);
    setAnalysisJobId(null);
    setSelectedFaceIds([]);
    setReplacements({});
    setRepFiles({});
    setRepErrors({});
    setProcessJob(null);
    setProcessJobId(null);
    setProcessError(null);
    setPreviewMode('original');
    setUploadProgress(0);

    try {
      const uploaded = await uploadVideoWithProgress(file, (r) =>
        setUploadProgress(r),
      );
      setUploadProgress(null);
      setVideo(uploaded);
      setDuration(uploaded.duration);

      const { job_id } = await startAnalysis(uploaded.video_id);
      setAnalysisJobId(job_id);
      setActivePage('analyze');
    } catch (err) {
      setUploadProgress(null);
      setUploadError(
        err instanceof Error ? err.message : 'Failed to upload video.',
      );
    }
  };

  const toggleFace = (faceId: string) => {
    setSelectedFaceIds((prev) =>
      prev.includes(faceId)
        ? prev.filter((id) => id !== faceId)
        : [...prev, faceId],
    );
  };

  const handleReplacementFile = async (
    faceId: string,
    file: File,
    customCrop?: { x: number; y: number; zoom: number },
  ) => {
    if (!video) return;
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!['jpg', 'jpeg', 'png', 'webp'].includes(ext)) {
      setRepErrors((p) => ({
        ...p,
        [faceId]: 'Unsupported image format. Use JPG, JPEG, PNG, or WEBP.',
      }));
      return;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setRepErrors((p) => ({
        ...p,
        [faceId]: `Image exceeds maximum size of ${MAX_IMAGE_MB} MB.`,
      }));
      return;
    }

    setRepFiles((p) => ({ ...p, [faceId]: file }));
    setRepErrors((p) => {
      const next = { ...p };
      delete next[faceId];
      return next;
    });
    setRepLoading((p) => ({ ...p, [faceId]: true }));

    const c = customCrop || crops[faceId];
    const cropPayload = c
      ? {
          x: Math.max(0, Math.min(1 - 1 / c.zoom, c.x * (1 - 1 / c.zoom))),
          y: Math.max(0, Math.min(1 - 1 / c.zoom, c.y * (1 - 1 / c.zoom))),
          width: 1 / c.zoom,
          height: 1 / c.zoom,
        }
      : undefined;

    try {
      const res = await uploadReplacementFace(
        video.video_id,
        faceId,
        file,
        cropPayload,
      );
      setReplacements((p) => ({ ...p, [faceId]: res }));
    } catch (err) {
      setRepErrors((p) => ({
        ...p,
        [faceId]:
          err instanceof Error ? err.message : 'Failed to validate image.',
      }));
    } finally {
      setRepLoading((p) => ({ ...p, [faceId]: false }));
    }
  };

  const handleStartProcess = async () => {
    if (!video) return;
    setProcessError(null);
    try {
      const { job_id } = await startProcessing(
        video.video_id,
        selectedFaceIds,
        consentConfirmed,
      );
      setProcessJobId(job_id);
      setActivePage('process');
      onSwapPulse?.();
      setProcessJob({
        job_id,
        video_id: video.video_id,
        job_type: 'process',
        status: 'queued',
        stage: 'video_preparation',
        progress: 0,
      });
    } catch (err) {
      setProcessError(
        err instanceof Error ? err.message : 'Failed to start AI processing.',
      );
    }
  };

  const handleCancelProcess = async () => {
    if (!processJobId) return;
    try {
      await cancelJob(processJobId);
    } catch (err) {
      setProcessError(
        err instanceof Error ? err.message : 'Failed to cancel job.',
      );
    }
  };

  const updateWipeFromPointer = (clientX: number) => {
    const el = wipeContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setWipePct(Math.max(4, Math.min(96, pct)));
  };

  const togglePlay = () => {
    const vids = [origVideoRef.current, swappedVideoRef.current].filter(
      Boolean,
    ) as HTMLVideoElement[];
    if (vids.length === 0) return;
    if (isPlaying) {
      vids.forEach((v) => v.pause());
      setIsPlaying(false);
    } else {
      vids.forEach((v) => {
        v.currentTime = currentTime;
        void v.play();
      });
      setIsPlaying(true);
    }
  };

  const handleSeek = (t: number) => {
    setCurrentTime(t);
    if (origVideoRef.current) origVideoRef.current.currentTime = t;
    if (swappedVideoRef.current) swappedVideoRef.current.currentTime = t;
  };

  const handleVolume = (vol: number) => {
    setVolume(vol);
    if (origVideoRef.current) origVideoRef.current.volume = vol;
    if (swappedVideoRef.current) swappedVideoRef.current.volume = vol;
  };

  const handleFullscreen = () => {
    void playerContainerRef.current?.requestFullscreen?.();
  };

  const isProcessingActive =
    processJob?.status === 'queued' || processJob?.status === 'running';
  const currentStage: StudioStage = activePage;

  useEffect(() => {
    onStageChange?.(currentStage);
  }, [currentStage, onStageChange]);

  const STAGE_BANNER: Record<StudioStage, string> = {
    hero: 'Idle',
    upload: 'Avatar · Awaiting source video',
    analyze: 'Avatar · Scanning facial landmarks',
    select: 'Avatar · Identities locked',
    process: 'Avatar · Synthesizing replacement',
    preview: 'Avatar · Identity transformed',
  };

  const panelAlign =
    activePage === 'upload' || activePage === 'select' ? 'left' : 'right';

  const allSelectedHaveReplacement =
    selectedFaceIds.length > 0 &&
    selectedFaceIds.every((id) => Boolean(replacements[id]));
  const faces: DetectedFace[] = analysis?.faces || [];

  return (
    <div className="studio">
      <header className="studio-header">
        <div className="studio-brand">
          <button
            type="button"
            className="studio-logo"
            onClick={onBackToHero}
          >
            FaceSwap.
          </button>
          <span className="studio-subtitle">
            {STAGE_BANNER[currentStage]}
          </span>
        </div>
        <div className="studio-header-right">
          <div className="engine-pill" title="Backend AI Engine Status">
            <span
              className="engine-dot"
              data-online={
                backendOnline === true
                  ? 'true'
                  : backendOnline === false
                    ? 'false'
                    : undefined
              }
            />
            <span>
              {backendOnline === true
                ? 'Engine Online · FFmpeg + InsightFace'
                : backendOnline === false
                  ? 'Engine Offline'
                  : 'Checking Engine…'}
            </span>
          </div>
          <button type="button" className="studio-back" onClick={onBackToHero}>
            ← 3D Hero
          </button>
        </div>
      </header>

      <nav className="studio-nav" aria-label="Studio stages">
        <button
          type="button"
          className="studio-nav-btn"
          data-active={activePage === 'upload'}
          onClick={() => setActivePage('upload')}
        >
          01 Upload
        </button>
        <button
          type="button"
          className="studio-nav-btn"
          data-active={activePage === 'analyze'}
          disabled={!video}
          onClick={() => setActivePage('analyze')}
        >
          02 Detect Faces
        </button>
        <button
          type="button"
          className="studio-nav-btn"
          data-active={activePage === 'select'}
          disabled={faces.length === 0}
          onClick={() => setActivePage('select')}
        >
          03 Select Face
        </button>
        <button
          type="button"
          className="studio-nav-btn"
          data-active={activePage === 'process'}
          disabled={!allSelectedHaveReplacement && !processJob}
          onClick={() => setActivePage('process')}
        >
          04 Generate
        </button>
        <button
          type="button"
          className="studio-nav-btn"
          data-active={activePage === 'preview'}
          disabled={!processJob?.preview_url && !video}
          onClick={() => setActivePage('preview')}
        >
          05 Preview & Export
        </button>
      </nav>

      {backendOnline === false && (
        <div className="backend-bar">
          <span>
            Backend API not reachable. Start the FastAPI server locally or
            enter your backend URL:
          </span>
          <input
            type="url"
            className="backend-input"
            placeholder="http://127.0.0.1:8000"
            value={apiInput}
            onChange={(e) => setApiInput(e.target.value)}
            aria-label="Backend API URL"
          />
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setApiBase(apiInput);
              void checkHealth().then(setBackendOnline);
            }}
          >
            Connect
          </button>
        </div>
      )}

      <div className="studio-stage-shell" data-align={panelAlign}>
        <div
          key={activePage}
          className="studio-panel"
          data-wide={activePage === 'preview'}
        >
          {activePage === 'upload' && (
            <section className="studio-card">
              <div className="studio-card-head">
                <div>
                  <div className="studio-step-label">Page 01</div>
                  <h2 className="studio-card-title">Upload Source Video</h2>
                </div>
                {video && (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Change video
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept=".mp4,.mov,.webm,video/mp4,video/quicktime,video/webm"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleVideoFile(f);
                }}
              />

              <div
                className="dropzone"
                data-drag={dragActive}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  const f = e.dataTransfer.files?.[0];
                  if (f) void handleVideoFile(f);
                }}
              >
                <p className="dropzone-title">
                  {video
                    ? video.filename
                    : 'Drop a video here or click to browse'}
                </p>
                <p className="dropzone-meta">
                  MP4, MOV, WEBM · Up to {MAX_VIDEO_MB} MB
                </p>
              </div>

              {uploadProgress !== null && (
                <div>
                  <div className="meta-row">
                    <span>Uploading {Math.round(uploadProgress * 100)}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${Math.round(uploadProgress * 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {video && (
                <div className="video-meta-wrap">
                  <img
                    src={apiUrl(video.thumbnail_url)}
                    alt="Video thumbnail"
                    className="video-thumb"
                  />
                  <div className="meta-row" style={{ marginTop: 0 }}>
                    <span className="meta-chip">
                      {video.width}×{video.height}
                    </span>
                    <span className="meta-chip">{video.fps} fps</span>
                    <span className="meta-chip">{fmtTime(video.duration)}</span>
                    <span className="meta-chip">
                      {video.has_audio ? 'Audio track' : 'No audio'}
                    </span>
                  </div>
                </div>
              )}

              {uploadError && <div className="alert-error">{uploadError}</div>}

              {video && (
                <div className="studio-footer-actions">
                  <span />
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setActivePage('analyze')}
                  >
                    Next: Detect Faces →
                  </button>
                </div>
              )}
            </section>
          )}

          {activePage === 'analyze' && (
            <section className="studio-card">
              <div className="studio-card-head">
                <div>
                  <div className="studio-step-label">Page 02</div>
                  <h2 className="studio-card-title">
                    Detected Identities ({faces.length})
                  </h2>
                </div>
                {analysisJob && (
                  <span className="stage-pill">
                    {STAGE_LABELS[analysisJob.stage] || analysisJob.stage} ·{' '}
                    {Math.round(analysisJob.progress * 100)}%
                  </span>
                )}
              </div>

              {video && analysis?.status === 'running' && analysisJob && (
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.round(analysisJob.progress * 100)}%`,
                    }}
                  />
                </div>
              )}

              {analysis?.status === 'failed' && (
                <div className="alert-error">
                  {analysis.error || 'Video analysis failed.'}
                </div>
              )}

              {analysis?.status === 'completed' && faces.length === 0 && (
                <div className="alert-warn">
                  No detectable faces were found in this video.
                </div>
              )}

              {analysis?.status === 'completed' && faces.length > 0 && video && (
                <div className="meta-row" style={{ marginBottom: '14px' }}>
                  <span className="meta-chip">
                    {faces.length} {faces.length === 1 ? 'face' : 'faces'}{' '}
                    detected in {video.filename}
                  </span>
                  <span className="meta-chip">
                    Total tracked frames:{' '}
                    {faces.reduce((sum, f) => sum + f.frame_count, 0)}
                  </span>
                </div>
              )}

              {faces.length > 0 && (
                <div className="faces-grid">
                  {faces.map((f) => (
                    <div key={f.id} className="face-card">
                      <img
                        src={apiUrl(f.thumbnail_url)}
                        alt={f.person_label}
                        className="face-thumb"
                      />
                      <div className="face-name">
                        <span>{f.person_label}</span>
                        <span>{f.frame_count} frames</span>
                      </div>
                      <div className="face-stats">
                        Span: {fmtTime(f.first_appearance)} –{' '}
                        {fmtTime(f.last_appearance)}
                        <br />
                        Conf: {Math.round(f.confidence * 100)}%
                      </div>
                      {video && video.duration > 0 && (
                        <div
                          className="face-timeline"
                          title="Appearance timeline in video"
                        >
                          <div
                            className="face-timeline-bar"
                            style={{
                              left: `${Math.max(0, (f.first_appearance / video.duration) * 100)}%`,
                              width: `${Math.max(
                                6,
                                ((f.last_appearance - f.first_appearance) /
                                  video.duration) *
                                  100,
                              )}%`,
                            }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <div className="studio-footer-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setActivePage('upload')}
                >
                  ← Upload
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  disabled={faces.length === 0}
                  onClick={() => setActivePage('select')}
                >
                  Next: Select Face →
                </button>
              </div>
            </section>
          )}

          {activePage === 'select' && (
            <section className="studio-card">
              <div className="studio-card-head">
                <div>
                  <div className="studio-step-label">Page 03</div>
                  <h2 className="studio-card-title">
                    Select Target & Assign Replacement
                  </h2>
                </div>
              </div>

              {faces.length > 0 && (
                <div className="faces-grid" style={{ marginBottom: '16px' }}>
                  {faces.map((f) => {
                    const selected = selectedFaceIds.includes(f.id);
                    return (
                      <button
                        key={f.id}
                        type="button"
                        className="face-card"
                        data-selected={selected}
                        onClick={() => toggleFace(f.id)}
                        aria-pressed={selected}
                      >
                        <img
                          src={apiUrl(f.thumbnail_url)}
                          alt={f.person_label}
                          className="face-thumb"
                        />
                        <div className="face-name">
                          <span>{f.person_label}</span>
                          <span>{selected ? 'Selected' : 'Select'}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="studio-col">
                {selectedFaceIds.map((fid) => {
                  const face = faces.find((x) => x.id === fid);
                  const rep = replacements[fid];
                  const crop = crops[fid] || { x: 0.5, y: 0.5, zoom: 1 };
                  if (!face) return null;

                  return (
                    <div key={fid} className="assignment-row">
                      <div className="assignment-pair">
                        <img
                          src={apiUrl(face.thumbnail_url)}
                          alt={face.person_label}
                          className="mini-thumb"
                        />
                        <span className="fusion-link">
                          {rep ? '⇄ Linked' : '→'}
                        </span>
                        {rep ? (
                          <img
                            src={apiUrl(rep.image_url)}
                            alt={`Replacement for ${face.person_label}`}
                            className="mini-thumb"
                          />
                        ) : (
                          <div className="mini-thumb" />
                        )}
                        <div style={{ flex: 1 }}>
                          <div>{face.person_label}</div>
                          <div className="dropzone-meta">
                            JPG, JPEG, PNG, WEBP · Max {MAX_IMAGE_MB} MB
                          </div>
                        </div>
                        <label className="btn-secondary">
                          {repLoading[fid]
                            ? 'Validating…'
                            : rep
                              ? 'Change photo'
                              : 'Upload photo'}
                          <input
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                            hidden
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) void handleReplacementFile(fid, file);
                            }}
                          />
                        </label>
                      </div>

                      {repFiles[fid] && (
                        <div className="crop-controls">
                          <label>
                            Crop X
                            <input
                              type="range"
                              min={0}
                              max={1}
                              step={0.05}
                              value={crop.x}
                              onChange={(e) => {
                                const next = {
                                  ...crop,
                                  x: Number(e.target.value),
                                };
                                setCrops((p) => ({ ...p, [fid]: next }));
                              }}
                              onPointerUp={() =>
                                void handleReplacementFile(
                                  fid,
                                  repFiles[fid],
                                  crop,
                                )
                              }
                              onKeyUp={() =>
                                void handleReplacementFile(
                                  fid,
                                  repFiles[fid],
                                  crop,
                                )
                              }
                            />
                          </label>
                          <label>
                            Crop Y
                            <input
                              type="range"
                              min={0}
                              max={1}
                              step={0.05}
                              value={crop.y}
                              onChange={(e) => {
                                const next = {
                                  ...crop,
                                  y: Number(e.target.value),
                                };
                                setCrops((p) => ({ ...p, [fid]: next }));
                              }}
                              onPointerUp={() =>
                                void handleReplacementFile(
                                  fid,
                                  repFiles[fid],
                                  crop,
                                )
                              }
                              onKeyUp={() =>
                                void handleReplacementFile(
                                  fid,
                                  repFiles[fid],
                                  crop,
                                )
                              }
                            />
                          </label>
                          <label>
                            Zoom ({crop.zoom.toFixed(1)}×)
                            <input
                              type="range"
                              min={1}
                              max={2.2}
                              step={0.1}
                              value={crop.zoom}
                              onChange={(e) => {
                                const next = {
                                  ...crop,
                                  zoom: Number(e.target.value),
                                };
                                setCrops((p) => ({ ...p, [fid]: next }));
                              }}
                              onPointerUp={() =>
                                void handleReplacementFile(
                                  fid,
                                  repFiles[fid],
                                  crop,
                                )
                              }
                              onKeyUp={() =>
                                void handleReplacementFile(
                                  fid,
                                  repFiles[fid],
                                  crop,
                                )
                              }
                            />
                          </label>
                        </div>
                      )}

                      {rep?.warning && (
                        <div className="alert-warn">{rep.warning}</div>
                      )}
                      {repErrors[fid] && (
                        <div className="alert-error">{repErrors[fid]}</div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="studio-footer-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setActivePage('analyze')}
                >
                  ← Detect Faces
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  disabled={!allSelectedHaveReplacement}
                  onClick={() => setActivePage('process')}
                >
                  Next: Generate AI Video →
                </button>
              </div>
            </section>
          )}

          {activePage === 'process' && (
            <section className="studio-card">
              <div className="studio-card-head">
                <div>
                  <div className="studio-step-label">Page 04</div>
                  <h2 className="studio-card-title">AI Face Replacement</h2>
                </div>
                {processJob && (
                  <span className="stage-pill">
                    {STAGE_LABELS[processJob.stage] || processJob.stage} ·{' '}
                    {Math.round(processJob.progress * 100)}%
                  </span>
                )}
              </div>

              <label className="consent-row">
                <input
                  type="checkbox"
                  checked={consentConfirmed}
                  onChange={(e) => setConsentConfirmed(e.target.checked)}
                />
                <span>
                  I confirm I have consent from all identifiable individuals and
                  understand the generated video will be labeled as AI-modified.
                </span>
              </label>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-primary"
                  disabled={
                    !video ||
                    !allSelectedHaveReplacement ||
                    !consentConfirmed ||
                    isProcessingActive
                  }
                  onClick={() => void handleStartProcess()}
                >
                  {isProcessingActive
                    ? 'Processing…'
                    : processJob?.status === 'failed' ||
                        processJob?.status === 'cancelled'
                      ? 'Retry AI Video →'
                      : 'Generate AI Video →'}
                </button>

                {isProcessingActive && (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => void handleCancelProcess()}
                  >
                    Cancel
                  </button>
                )}
              </div>

              {processJob && (
                <>
                  <div className="process-ring-row">
                    <svg
                      className="process-ring-svg"
                      viewBox="-36 -36 72 72"
                      aria-hidden="true"
                    >
                      {Array.from({ length: 24 }).map((_, i) => {
                        const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
                        const lit = i / 24 < processJob.progress;
                        return (
                          <circle
                            key={i}
                            cx={Number((28 * Math.cos(a)).toFixed(2))}
                            cy={Number((28 * Math.sin(a)).toFixed(2))}
                            r={lit ? 2.4 : 1.3}
                            fill={
                              lit
                                ? 'var(--color-paper)'
                                : 'color-mix(in srgb, var(--color-paper) 20%, transparent)'
                            }
                          />
                        );
                      })}
                    </svg>
                    <div>
                      <div className="process-ring-pct">
                        {Math.round(processJob.progress * 100)}%
                      </div>
                      <div className="dropzone-meta">
                        {STAGE_LABELS[processJob.stage] || processJob.stage}
                      </div>
                    </div>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${Math.round(processJob.progress * 100)}%`,
                      }}
                    />
                  </div>
                  <div className="stage-list">
                    {PROCESS_STAGES.map((st, i) => {
                      const activeIdx = PROCESS_STAGES.indexOf(
                        processJob.stage as (typeof PROCESS_STAGES)[number],
                      );
                      const state =
                        processJob.status === 'completed' ||
                        (activeIdx >= 0 && i < activeIdx)
                          ? 'done'
                          : i === activeIdx
                            ? 'active'
                            : 'pending';
                      return (
                        <div key={st} className="stage-item" data-state={state}>
                          {STAGE_LABELS[st]}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {processError && <div className="alert-error">{processError}</div>}

              <div className="studio-footer-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setActivePage('select')}
                >
                  ← Select Face
                </button>
                {processJob?.preview_url && (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setActivePage('preview')}
                  >
                    Next: Preview & Download →
                  </button>
                )}
              </div>
            </section>
          )}

          {activePage === 'preview' && video && (
            <section className="studio-card" ref={playerContainerRef}>
              <div className="studio-card-head">
                <div>
                  <div className="studio-step-label">Page 05</div>
                  <h2 className="studio-card-title">Preview & Export MP4</h2>
                </div>
                {processJob?.download_url && (
                  <a
                    className="btn-primary"
                    href={apiUrl(processJob.download_url)}
                    download
                  >
                    Download MP4 →
                  </a>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  marginBottom: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  className="btn-secondary"
                  data-active={previewMode === 'original'}
                  onClick={() => setPreviewMode('original')}
                >
                  Original
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  data-active={previewMode === 'processed'}
                  disabled={!processJob?.preview_url}
                  onClick={() => setPreviewMode('processed')}
                >
                  AI-Modified
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  data-active={previewMode === 'wipe'}
                  disabled={!processJob?.preview_url}
                  onClick={() => setPreviewMode('wipe')}
                >
                  Interactive Wipe
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  data-active={previewMode === 'split'}
                  disabled={!processJob?.preview_url}
                  onClick={() => setPreviewMode('split')}
                >
                  Side-by-Side
                </button>
              </div>

              {previewMode === 'wipe' && processJob?.preview_url ? (
                <div
                  ref={wipeContainerRef}
                  className="wipe-stage"
                  onPointerDown={(e) => {
                    setWiping(true);
                    updateWipeFromPointer(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (wiping) updateWipeFromPointer(e.clientX);
                  }}
                  onPointerUp={() => setWiping(false)}
                  onPointerLeave={() => setWiping(false)}
                >
                  <span className="video-badge">Original</span>
                  <span
                    className="video-badge"
                    data-ai="true"
                    style={{ left: 'auto', right: '10px' }}
                  >
                    AI-Modified
                  </span>
                  <video
                    ref={origVideoRef}
                    src={apiUrl(video.preview_url)}
                    playsInline
                    onLoadedMetadata={(e) =>
                      setDuration(e.currentTarget.duration || video.duration)
                    }
                    onTimeUpdate={(e) =>
                      setCurrentTime(e.currentTarget.currentTime)
                    }
                    onEnded={() => setIsPlaying(false)}
                  />
                  <div
                    className="wipe-overlay"
                    style={{
                      clipPath: `inset(0 0 0 ${wipePct}%)`,
                    }}
                  >
                    <video
                      ref={swappedVideoRef}
                      src={apiUrl(processJob.preview_url)}
                      playsInline
                      muted
                      onEnded={() => setIsPlaying(false)}
                    />
                  </div>
                  <div
                    className="wipe-divider"
                    style={{ left: `${wipePct}%` }}
                  >
                    <div className="wipe-handle">⇄</div>
                  </div>
                </div>
              ) : (
                <div className="video-stage" data-mode={previewMode}>
                  {(previewMode === 'original' || previewMode === 'split') && (
                    <div className="video-box">
                      <span className="video-badge">Original</span>
                      <video
                        ref={origVideoRef}
                        src={apiUrl(video.preview_url)}
                        playsInline
                        onLoadedMetadata={(e) =>
                          setDuration(
                            e.currentTarget.duration || video.duration,
                          )
                        }
                        onTimeUpdate={(e) =>
                          setCurrentTime(e.currentTarget.currentTime)
                        }
                        onEnded={() => setIsPlaying(false)}
                      />
                    </div>
                  )}

                  {(previewMode === 'processed' || previewMode === 'split') &&
                    processJob?.preview_url && (
                      <div className="video-box">
                        <span className="video-badge" data-ai="true">
                          AI-Modified
                        </span>
                        <video
                          ref={swappedVideoRef}
                          src={apiUrl(processJob.preview_url)}
                          playsInline
                          muted={previewMode === 'split'}
                          onTimeUpdate={(e) => {
                            if (previewMode === 'processed') {
                              setCurrentTime(e.currentTarget.currentTime);
                            }
                          }}
                          onEnded={() => setIsPlaying(false)}
                        />
                      </div>
                    )}
                </div>
              )}

              <div className="player-controls">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={togglePlay}
                >
                  {isPlaying ? 'Pause' : 'Play'}
                </button>
                <span>
                  {fmtTime(currentTime)} / {fmtTime(duration)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={Math.max(0.1, duration)}
                  step={0.05}
                  value={currentTime}
                  onChange={(e) => handleSeek(Number(e.target.value))}
                  aria-label="Seek timeline"
                />
                <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  Vol
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => handleVolume(Number(e.target.value))}
                    style={{ width: 64, minWidth: 64 }}
                    aria-label="Volume"
                  />
                </label>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleFullscreen}
                >
                  Fullscreen
                </button>
              </div>

              <div className="studio-footer-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setActivePage('process')}
                >
                  ← Generate
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setActivePage('upload')}
                >
                  New Video
                </button>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
