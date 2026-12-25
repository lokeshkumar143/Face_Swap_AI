import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MODEL_URL,
  buildBustPointCloud,
  fetchGlbWithProgress,
} from './bustBuilder';
import { NoaScene } from './NoaScene';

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

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    async function init() {
      try {
        const buffer = await fetchGlbWithProgress(
          MODEL_URL,
          (ratio) => {
            if (!cancelled) setProgress(ratio);
          },
          controller.signal,
        );
        if (cancelled) return;

        const data = await buildBustPointCloud(buffer);
        if (cancelled) {
          data.geometry.dispose();
          return;
        }

        setProgress(1);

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
    <main className="page" data-phase={phase}>
      <div
        ref={stageRef}
        className="stage"
        aria-hidden="true"
        onClick={handleSwap}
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

      <a className="logo" href="./">
        FaceSwap.
      </a>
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
    </main>
  );
}
