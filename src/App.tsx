import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MODEL_URL,
  buildBustPointCloud,
  fetchGlbWithProgress,
} from './bustBuilder';
import { NoaScene, type StudioStage } from './NoaScene';
import Studio from './Studio';

const RING_COUNT = 96;
const RING_RADIUS = 92;

interface RingDot {
  cx: number;
  cy: number;
}

export default function App() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<NoaScene | null>(null);
  const [phase, setPhase] = useState<'loading' | 'ready'>('loading');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  const [swapped, setSwapped] = useState(false);
  const [view, setView] = useState<'hero' | 'studio'>('hero');
  const [studioStage, setStudioStage] = useState<StudioStage>('upload');

  useEffect(() => {
    sceneRef.current?.setStage(view === 'hero' ? 'hero' : studioStage);
  }, [view, studioStage]);

  const ringDots = useMemo<RingDot[]>(() => {
    const dots: RingDot[] = [];
    for (let i = 0; i < RING_COUNT; i++) {
      const angle = (i / RING_COUNT) * Math.PI * 2 - Math.PI / 2;
      dots.push({
        cx: Number((RING_RADIUS * Math.cos(angle)).toFixed(2)),
        cy: Number((RING_RADIUS * Math.sin(angle)).toFixed(2)),
      });
    }
    return dots;
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const controller = new AbortController();
    let sceneInstance: NoaScene | null = null;
    let cancelled = false;
    let rafId = 0;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let targetProgress = 0;
    let displayProgress = 0;
    let downloadDone = false;
    let resolvedDone: (() => void) | null = null;

    if (!reducedMotion) {
      let lastTime = performance.now();
      const maxRate = 1 / 2.2; // ~2.2s minimum to climb 0 -> 100

      const stepProgress = (now: number) => {
        if (cancelled) return;
        const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
        lastTime = now;

        const cap = downloadDone ? 1 : Math.min(0.95, targetProgress);
        if (displayProgress < cap) {
          displayProgress = Math.min(cap, displayProgress + maxRate * dt);
          setProgress(displayProgress);
        }

        if (downloadDone && displayProgress >= 1 - 1e-4) {
          setProgress(1);
          resolvedDone?.();
          resolvedDone = null;
          return;
        }
        rafId = requestAnimationFrame(stepProgress);
      };
      rafId = requestAnimationFrame(stepProgress);
    }

    async function init() {
      try {
        const buffer = await fetchGlbWithProgress(
          MODEL_URL,
          (ratio) => {
            if (cancelled) return;
            targetProgress = ratio;
            if (reducedMotion) setProgress(ratio);
          },
          controller.signal,
        );
        if (cancelled) return;

        const data = await buildBustPointCloud(buffer);
        if (cancelled) {
          data.geometry.dispose();
          return;
        }

        downloadDone = true;
        if (reducedMotion) {
          setProgress(1);
        } else {
          await new Promise<void>((resolve) => {
            if (displayProgress >= 1 - 1e-4) {
              setProgress(1);
              resolve();
            } else {
              resolvedDone = resolve;
            }
          });
        }
        if (cancelled) {
          data.geometry.dispose();
          return;
        }

        if (!reducedMotion) {
          await new Promise((resolve) => setTimeout(resolve, 380));
        }
        if (cancelled || !stage) {
          data.geometry.dispose();
          return;
        }

        sceneInstance = new NoaScene({
          container: stage,
          data,
          reducedMotion,
          onReady: () => {
            if (!cancelled) setPhase('ready');
          },
        });
        sceneRef.current = sceneInstance;
      } catch (err) {
        if (
          cancelled ||
          (err instanceof DOMException && err.name === 'AbortError')
        ) {
          return;
        }
        console.error(err);
        setError(true);
      }
    }

    init();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      controller.abort();
      sceneRef.current = null;
      sceneInstance?.dispose();
    };
  }, []);

  const handleSwap = () => {
    if (phase !== 'ready') return;
    sceneRef.current?.triggerSwap();
    setSwapped((prev) => !prev);
  };

  const percent = Math.round(progress * 100);
  const counterText = error
    ? 'Could not load'
    : String(percent).padStart(3, '0');
  const labelText = error ? 'Refresh to try again' : '66,000 dots';

  return (
    <main className="page" data-phase={phase} data-view={view}>
      <div
        ref={stageRef}
        className="stage"
        aria-hidden="true"
        onClick={view === 'hero' ? handleSwap : undefined}
      />

      <div
        className="loader"
        role="progressbar"
        aria-label="Loading the dots"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <svg
          className="ring"
          viewBox="-110 -110 220 220"
          aria-hidden="true"
        >
          {ringDots.map((dot, i) => {
            const lit = i / RING_COUNT < progress;
            return (
              <circle
                key={i}
                cx={dot.cx}
                cy={dot.cy}
                r={lit ? 2.2 : 1.6}
                data-on={lit ? '' : undefined}
              />
            );
          })}
        </svg>
        <span className="counter" data-error={error ? '' : undefined}>
          {counterText}
        </span>
        <span className="label">{labelText}</span>
      </div>

      {view === 'hero' ? (
        <>
          <a className="logo" href="./">
            FaceSwap.
          </a>
          <div className="hero-hud" aria-hidden="true">
            <span className="hero-hud-dot" />
            <span>
              {swapped ? 'IDENTITY B · SYNTHESIZED' : 'IDENTITY A · 66,000 POINTS'}
            </span>
          </div>
          <h1 className="name">Face Swap AI</h1>
          <p className="tagline">Real-time neural identity transfer</p>
          <p className="hint">Move the light · Click to swap</p>
          <button
            type="button"
            className="pill"
            onClick={handleSwap}
            aria-pressed={swapped}
          >
            {swapped ? 'Restore identity →' : 'Swap identity →'}
          </button>
          <button
            type="button"
            className="pill pill-studio"
            onClick={() => setView('studio')}
          >
            Open Video Studio →
          </button>
        </>
      ) : (
        <Studio
          onBackToHero={() => setView('hero')}
          onSwapPulse={() => sceneRef.current?.triggerSwap()}
          onStageChange={setStudioStage}
        />
      )}
    </main>
  );
}
