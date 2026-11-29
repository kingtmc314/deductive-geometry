import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  DEFAULT_VIEWBOX,
  sceneText,
  type Scene,
  type SceneValues,
} from "@/lib/scenes";
import { StepContext } from "./geo/StepContext";

const DWELL = 4600;

type Props = {
  scene: Scene;
  accent?: string;
  autoPlay?: boolean;
};

export function ScenePlayer({ scene, accent = "var(--blue)", autoPlay = true }: Props) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const defaults = useMemo<SceneValues>(
    () => Object.fromEntries((scene.params ?? []).map((p) => [p.id, p.value])),
    [scene],
  );
  const [values, setValues] = useState<SceneValues>(defaults);
  useEffect(() => setValues(defaults), [defaults]);
  const [inView, setInView] = useState(false);
  const [reduce, setReduce] = useState(false);
  const plateRef = useRef<HTMLDivElement | null>(null);
  const total = scene.steps.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduce(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = plateRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback(
    (next: number) => setStep(Math.max(0, Math.min(total - 1, next))),
    [total],
  );

  useEffect(() => {
    if (!playing || !inView || reduce) return;
    if (step >= total - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setStep((s) => Math.min(total - 1, s + 1)), DWELL);
    return () => window.clearTimeout(t);
  }, [playing, inView, step, total, reduce]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!inView) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.closest("input, textarea, select, [contenteditable='true']"))) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setPlaying(false);
        go(step + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setPlaying(false);
        go(step - 1);
      } else if (e.key === " " || e.code === "Space") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, step, go]);

  const restart = () => {
    setStep(0);
    setPlaying(true);
  };
  const setParam = (id: string, raw: string) => {
    const spec = scene.params?.find((p) => p.id === id);
    if (!spec) return;
    const n = Number(raw);
    if (!Number.isFinite(n)) return;
    const next = Math.min(spec.max, Math.max(spec.min, n));
    setValues((prev) => ({ ...prev, [id]: next }));
    setPlaying(false);
  };
  const change = (patch: SceneValues) => {
    setValues((prev) => ({ ...prev, ...patch }));
    setPlaying(false);
  };

  const Figure = scene.Figure;
  const progress = useMemo(() => ((step + 1) / total) * 100, [step, total]);

  return (
    <div className="work-grid">
      <div ref={plateRef}>
        <div className="plate">
          <div className="plate-head">
            <span className="plate-title">Figure · 圖版</span>
            <span className="plate-dots" aria-hidden>
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="scene-title-row" style={{ borderTop: 0 }}>
            <h3 className="scene-title">{scene.title}</h3>
            <span className="scene-sub zh">{scene.zh}</span>
          </div>

        {scene.params?.some((p) => !p.hidden) ? (
          <div className="param-strip">
            <div className="param-head">
              <span className="param-kicker">
                <SlidersHorizontal size={13} strokeWidth={2.2} />
                互動數值 · live values
              </span>
              <button className="param-reset" onClick={() => setValues(defaults)} title="回復預設值">
                重設
              </button>
            </div>
            <div className="param-grid">
              {scene.params.filter((p) => !p.hidden).map((p) => (
                <label className="param" key={p.id}>
                  <span className="param-label">{p.label}</span>
                  <input
                    className="param-range"
                    type="range"
                    min={p.min}
                    max={p.max}
                    step={p.step ?? 1}
                    value={values[p.id]}
                    onChange={(e) => setParam(p.id, e.target.value)}
                    aria-label={`${p.label} 滑桿`}
                  />
                  <span className="param-num">
                    <input
                      type="number"
                      min={p.min}
                      max={p.max}
                      step={p.step ?? 1}
                      value={values[p.id]}
                      onChange={(e) => setParam(p.id, e.target.value)}
                      aria-label={`${p.label} 數值`}
                    />
                    {p.unit ? <em>{p.unit}</em> : null}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ) : null}

          <div className="plate-body">
            <span className="reg reg-tl" />
            <span className="reg reg-tr" />
            <span className="reg reg-bl" />
            <span className="reg reg-br" />
            <svg
              className="geo-svg"
              viewBox={scene.viewBox ?? DEFAULT_VIEWBOX}
              role="img"
              aria-label={`${scene.title} 動畫圖`}
            >
              <StepContext.Provider value={step}>
                <Figure values={values} onChange={change} />
              </StepContext.Provider>
            </svg>
          </div>

          <div className="player-bar">
            <button className="ctrl" onClick={restart} aria-label="重播 Replay" title="重播">
              <RotateCcw size={15} strokeWidth={2.2} />
            </button>
            <button
              className="ctrl"
              onClick={() => {
                setPlaying(false);
                go(step - 1);
              }}
              disabled={step === 0}
              aria-label="上一步 Previous step"
              title="上一步 (←)"
            >
              <ChevronLeft size={17} strokeWidth={2.4} />
            </button>
            <button
              className="ctrl ctrl-primary"
              onClick={() => {
                if (step >= total - 1) restart();
                else setPlaying((p) => !p);
              }}
              aria-label={playing ? "暫停 Pause" : "播放 Play"}
              title="播放 / 暫停 (Space)"
            >
              {playing ? <Pause size={16} strokeWidth={2.4} /> : <Play size={16} strokeWidth={2.4} />}
            </button>
            <button
              className="ctrl"
              onClick={() => {
                setPlaying(false);
                go(step + 1);
              }}
              disabled={step >= total - 1}
              aria-label="下一步 Next step"
              title="下一步 (→)"
            >
              <ChevronRight size={17} strokeWidth={2.4} />
            </button>

            <div className="dots" aria-hidden>
              {scene.steps.map((_, i) => (
                <button
                  key={i}
                  className={`dot ${i <= step ? "is-on" : ""} ${i === step ? "is-current" : ""}`}
                  onClick={() => {
                    setPlaying(false);
                    go(i);
                  }}
                  tabIndex={-1}
                />
              ))}
            </div>

            <div className="player-meta">
              <span>
                {String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>

            <div className="player-track" aria-hidden>
              <div
                key={`${step}-${playing}`}
                className="player-fill"
                style={{
                  width: playing ? undefined : `${progress}%`,
                  animationDuration: `${DWELL}ms`,
                  animationPlayState: playing ? "running" : "paused",
                  ...(playing ? {} : { animation: "none" }),
                }}
              />
            </div>
          </div>
        </div>
        <p className="small" style={{ marginTop: 10, display: "flex", gap: 8, alignItems: "center" }}>
          <Sparkles size={13} style={{ flex: "none", color: accent }} />
          <span>
            用 <span className="mono">←</span> <span className="mono">→</span> 逐步看，或按空白鍵播放。每一步只新增必要的構造。
          </span>
        </p>
      </div>

      <div className="card proof" style={{ padding: "14px 8px 16px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 12px 10px",
          }}
        >
          <span className="eyebrow">Derivation · 推導</span>
          <span className="mono" style={{ color: accent }}>
            STEP {String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        {scene.steps.map((s, i) => {
          const state = i < step ? "is-done" : i === step ? "is-current" : "is-future";
          return (
            <div key={i} className={`step ${state}`}>
              <div className="step-num">{String(i + 1).padStart(2, "0")}</div>
              <div className="step-body">
                <div className="step-statement">{sceneText(s.statement, values)}</div>
                {i <= step ? (
                  <>
                    {s.note ? (
                      <div className="step-note">{sceneText(s.note, values)}</div>
                    ) : null}
                    <div className="step-reason">
                      {s.reason ? <span className="reason">{s.reason}</span> : null}
                      {s.extra ? <span className="chip chip-extra">EXTRA 額外</span> : null}
                    </div>
                  </>
                ) : (
                  <div className="step-locked">· · ·</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
