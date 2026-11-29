import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  angleArcPath,
  angleLabelPos,
  angleSpan,
  arcPath,
  parallelChevrons,
  polyPath,
  rightAnglePath,
  tickSegments,
  type Pt,
} from "@/lib/geo";
import { useStep } from "./StepContext";

export type Tone = "ink" | "blue" | "coral" | "mint" | "amber" | "violet" | "muted";

export const TONE: Record<Tone, string> = {
  ink: "var(--ink)",
  blue: "var(--blue)",
  coral: "var(--coral)",
  mint: "var(--mint)",
  amber: "var(--amber)",
  violet: "var(--violet)",
  muted: "var(--ink-3)",
};

type Base = { at?: number };

const show = (step: number, at: number): boolean => step >= at;

/* ------------------------------------------------------------------ lines */

export function Seg({
  a,
  b,
  at = 0,
  tone = "ink",
  w = 2,
  dash,
  opacity = 1,
  delay = 0,
  cap = "round",
}: Base & {
  a: Pt;
  b: Pt;
  tone?: Tone;
  w?: number;
  dash?: string;
  opacity?: number;
  delay?: number;
  cap?: "round" | "butt" | "square";
}) {
  const step = useStep();
  if (!show(step, at)) return null;
  return (
    <line
      x1={a[0]}
      y1={a[1]}
      x2={b[0]}
      y2={b[1]}
      stroke={TONE[tone]}
      strokeWidth={w}
      strokeLinecap={cap}
      strokeDasharray={dash}
      pathLength={dash ? undefined : 1}
      className={dash ? "anim-fade" : "anim-draw"}
      style={{ opacity, animationDelay: `${delay}s` }}
    />
  );
}

/** A thick dashed auxiliary line, extended slightly past both ends. */
export function Aux({
  a,
  b,
  at = 0,
  tone = "amber",
  w = 3,
  extend = 16,
  label,
  labelAt = 0.5,
  labelDy = -8,
}: Base & {
  a: Pt;
  b: Pt;
  tone?: Tone;
  w?: number;
  extend?: number;
  label?: string;
  labelAt?: number;
  labelDy?: number;
}) {
  const step = useStep();
  if (!show(step, at)) return null;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const a2: Pt = [a[0] - ux * extend, a[1] - uy * extend];
  const b2: Pt = [b[0] + ux * extend, b[1] + uy * extend];
  return (
    <g className="anim-fade">
      <line
        x1={a2[0]}
        y1={a2[1]}
        x2={b2[0]}
        y2={b2[1]}
        stroke={TONE[tone]}
        strokeWidth={w}
        strokeDasharray="11 8"
        strokeLinecap="round"
        opacity={0.9}
      />
      {label ? (
        <text
          className="cap-label"
          x={a[0] + dx * labelAt}
          y={a[1] + dy * labelAt + labelDy}
          textAnchor="middle"
          fill={TONE[tone]}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function Poly({
  points,
  at = 0,
  tone = "ink",
  w = 2,
  fill,
  opacity = 1,
  close = true,
}: Base & {
  points: Pt[];
  tone?: Tone;
  w?: number;
  fill?: string;
  opacity?: number;
  close?: boolean;
}) {
  const step = useStep();
  if (!show(step, at)) return null;
  const d = polyPath(points, close);
  if (fill) {
    return (
      <g className="anim-fade" style={{ opacity }}>
        <path d={d} fill={fill} stroke="none" />
        <path
          d={d}
          fill="none"
          stroke={TONE[tone]}
          strokeWidth={w}
          strokeLinejoin="round"
          pathLength={1}
          className="anim-draw"
        />
      </g>
    );
  }
  return (
    <path
      d={d}
      fill="none"
      stroke={TONE[tone]}
      strokeWidth={w}
      strokeLinejoin="round"
      strokeLinecap="round"
      pathLength={1}
      className="anim-draw"
      style={{ opacity }}
    />
  );
}

export function Circle({
  c,
  r,
  at = 0,
  tone = "blue",
  w = 1.6,
  dash,
  opacity = 1,
  fill,
}: Base & {
  c: Pt;
  r: number;
  tone?: Tone;
  w?: number;
  dash?: string;
  opacity?: number;
  fill?: string;
}) {
  const step = useStep();
  if (!show(step, at)) return null;
  return (
    <circle
      cx={c[0]}
      cy={c[1]}
      r={r}
      fill={fill ?? "none"}
      stroke={TONE[tone]}
      strokeWidth={w}
      strokeDasharray={dash}
      pathLength={dash ? undefined : 1}
      className={dash ? "anim-fade" : "anim-draw"}
      style={{ opacity }}
    />
  );
}

/** A raw arc path (e.g. a half-turn marker). */
export function Arc({
  d,
  at = 0,
  tone = "blue",
  w = 1.5,
  dash = "4 6",
}: Base & { d: string; tone?: Tone; w?: number; dash?: string }) {
  const step = useStep();
  if (!show(step, at)) return null;
  return (
    <path
      d={d}
      fill="none"
      stroke={TONE[tone]}
      strokeWidth={w}
      strokeDasharray={dash}
      strokeLinecap="round"
      className="anim-fade"
    />
  );
}

/* ------------------------------------------------------------------ angles */

export function AngleArc({
  v,
  a,
  b,
  r = 44,
  at = 0,
  tone = "coral",
  label,
  reflex = false,
  double = false,
  labelR,
  labelDx = 0,
  labelDy = 0,
  w = 2,
  showLabel = true,
}: Base & {
  v: Pt;
  a: Pt;
  b: Pt;
  r?: number;
  tone?: Tone;
  label?: string;
  reflex?: boolean;
  double?: boolean;
  labelR?: number;
  labelDx?: number;
  labelDy?: number;
  w?: number;
  showLabel?: boolean;
}) {
  const step = useStep();
  if (!show(step, at)) return null;
  const span = angleSpan(v, a, b, reflex);
  const p = angleLabelPos(v, a, b, labelR ?? r * 1.42, reflex);
  return (
    <g>
      <path
        d={angleArcPath(v, a, b, r, reflex)}
        fill="none"
        stroke={TONE[tone]}
        strokeWidth={w}
        strokeLinecap="round"
        pathLength={1}
        className="anim-draw"
      />
      {double ? (
        <path
          d={angleArcPath(v, a, b, r + 5, reflex)}
          fill="none"
          stroke={TONE[tone]}
          strokeWidth={w}
          strokeLinecap="round"
          pathLength={1}
          className="anim-draw"
          style={{ animationDelay: "0.08s" }}
        />
      ) : null}
      {label && showLabel ? (
        <text
          className="ang-label anim-fade"
          x={p[0] + labelDx}
          y={p[1] + labelDy}
          textAnchor="middle"
          dominantBaseline="central"
          fill={TONE[tone]}
          style={{ animationDelay: "0.3s" }}
        >
          {label}
        </text>
      ) : null}
      <title>{`${span.delta.toFixed(1)}°`}</title>
    </g>
  );
}

/** Filled wedge used to highlight a whole angle. */
export function Sector({
  v,
  a,
  b,
  r = 40,
  at = 0,
  tone = "blue",
  opacity = 0.12,
  reflex = false,
}: Base & { v: Pt; a: Pt; b: Pt; r?: number; tone?: Tone; opacity?: number; reflex?: boolean }) {
  const step = useStep();
  if (!show(step, at)) return null;
  const span = angleSpan(v, a, b, reflex);
  const large = Math.abs(span.delta) > 180 ? 1 : 0;
  const sweep = span.delta > 0 ? 1 : 0;
  const p1: Pt = [v[0] + r * Math.cos((span.start * Math.PI) / 180), v[1] + r * Math.sin((span.start * Math.PI) / 180)];
  const p2: Pt = [
    v[0] + r * Math.cos(((span.start + span.delta) * Math.PI) / 180),
    v[1] + r * Math.sin(((span.start + span.delta) * Math.PI) / 180),
  ];
  const d = `M ${v[0]} ${v[1]} L ${p1[0]} ${p1[1]} A ${r} ${r} 0 ${large} ${sweep} ${p2[0]} ${p2[1]} Z`;
  return <path d={d} fill={TONE[tone]} opacity={opacity} className="anim-fade" stroke="none" />;
}

export function RA({
  v,
  a,
  b,
  at = 0,
  size = 13,
  tone = "ink",
  w = 1.7,
}: Base & { v: Pt; a: Pt; b: Pt; size?: number; tone?: Tone; w?: number }) {
  const step = useStep();
  if (!show(step, at)) return null;
  return (
    <path
      d={rightAnglePath(v, a, b, size)}
      fill="none"
      stroke={TONE[tone]}
      strokeWidth={w}
      strokeLinejoin="miter"
      pathLength={1}
      className="anim-draw"
    />
  );
}

/* ------------------------------------------------------------------ marks */

export function Ticks({
  a,
  b,
  at = 0,
  n = 1,
  size = 7,
  tone = "ink",
  w = 1.8,
}: Base & { a: Pt; b: Pt; n?: number; size?: number; tone?: Tone; w?: number }) {
  const step = useStep();
  if (!show(step, at)) return null;
  return (
    <g>
      {tickSegments(a, b, n, size).map(([p, q], i) => (
        <line
          key={i}
          x1={p[0]}
          y1={p[1]}
          x2={q[0]}
          y2={q[1]}
          stroke={TONE[tone]}
          strokeWidth={w}
          strokeLinecap="round"
          pathLength={1}
          className="anim-draw"
        />
      ))}
    </g>
  );
}

export function Par({
  a,
  b,
  at = 0,
  n = 1,
  size = 9,
  tone = "ink",
  w = 1.8,
}: Base & { a: Pt; b: Pt; n?: number; size?: number; tone?: Tone; w?: number }) {
  const step = useStep();
  if (!show(step, at)) return null;
  return (
    <g>
      {parallelChevrons(a, b, n, size).map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={TONE[tone]}
          strokeWidth={w}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          className="anim-draw"
        />
      ))}
    </g>
  );
}

export function Point({
  p,
  label,
  at = 0,
  tone = "ink",
  dx = 9,
  dy = -8,
  anchor = "start",
  r = 3.4,
  pulse = false,
}: Base & {
  p: Pt;
  label?: string;
  tone?: Tone;
  dx?: number;
  dy?: number;
  anchor?: "start" | "middle" | "end";
  r?: number;
  pulse?: boolean;
}) {
  const step = useStep();
  if (!show(step, at)) return null;
  return (
    <g className="anim-pop">
      {pulse ? <circle cx={p[0]} cy={p[1]} r={r * 3.2} fill={TONE[tone]} opacity={0.12} /> : null}
      <circle cx={p[0]} cy={p[1]} r={r} fill={TONE[tone]} />
      {label ? (
        <text
          className="pt-label"
          x={p[0] + dx}
          y={p[1] + dy}
          textAnchor={anchor}
          dominantBaseline="middle"
          fill={TONE[tone]}
          stroke="#fffdf8"
          strokeWidth={4}
          paintOrder="stroke"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function Label({
  p,
  children,
  at = 0,
  tone = "ink",
  anchor = "middle",
  size = 13,
  mono = false,
  italic = true,
  weight,
  halo = true,
}: Base & {
  p: Pt;
  children: ReactNode;
  tone?: Tone;
  anchor?: "start" | "middle" | "end";
  size?: number;
  mono?: boolean;
  italic?: boolean;
  weight?: number;
  halo?: boolean;
}) {
  const step = useStep();
  if (!show(step, at)) return null;
  return (
    <text
      className="anim-fade"
      x={p[0]}
      y={p[1]}
      textAnchor={anchor}
      dominantBaseline="central"
      fill={TONE[tone]}
      style={{
        fontFamily: mono ? "var(--font-mono)" : "var(--font-display)",
        fontStyle: italic ? "italic" : "normal",
        fontSize: size,
        fontWeight: weight,
        paintOrder: halo ? "stroke" : undefined,
        stroke: halo ? "#fffdf8" : undefined,
        strokeWidth: halo ? 4 : undefined,
        strokeLinejoin: "round",
        letterSpacing: mono ? "0.04em" : undefined,
      }}
    >
      {children}
    </text>
  );
}

/** Small circular "turn" arrow, used for angle-at-a-point / exterior angles. */
export function TurnArrow({
  c,
  r = 58,
  at = 0,
  tone = "blue",
  from = -90,
  sweep = 300,
  w = 1.6,
}: Base & { c: Pt; r?: number; tone?: Tone; from?: number; sweep?: number; w?: number }) {
  const step = useStep();
  if (!show(step, at)) return null;
  const end = from + sweep;
  const ex = c[0] + r * Math.cos((end * Math.PI) / 180);
  const ey = c[1] + r * Math.sin((end * Math.PI) / 180);
  const dir = sweep > 0 ? 1 : -1;
  const tx = -Math.sin((end * Math.PI) / 180) * dir;
  const ty = Math.cos((end * Math.PI) / 180) * dir;
  const nx = Math.cos((end * Math.PI) / 180);
  const ny = Math.sin((end * Math.PI) / 180);
  const a1: Pt = [ex - tx * 9 + nx * 4.5, ey - ty * 9 + ny * 4.5];
  const a2: Pt = [ex - tx * 9 - nx * 4.5, ey - ty * 9 - ny * 4.5];
  return (
    <g>
      <path
        d={arcPath(c, r, from, sweep)}
        fill="none"
        stroke={TONE[tone]}
        strokeWidth={w}
        strokeDasharray="5 6"
        strokeLinecap="round"
        className="anim-fade"
      />
      <path d={`M ${a1[0]} ${a1[1]} L ${ex} ${ey} L ${a2[0]} ${a2[1]}`} fill="none" stroke={TONE[tone]} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" className="anim-fade" />
    </g>
  );
}

/* ------------------------------------------------------------------ morph */

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * A ghost copy that animates from one CSS transform to another when it appears.
 * Used for "slide this triangle onto that one" moments.
 */
export function Morph({
  at = 0,
  from = "translate(0px, 0px)",
  to,
  origin,
  dur = 0.95,
  opacity = 1,
  delay = 0.05,
  children,
}: Base & {
  from?: string;
  to: string;
  origin?: string;
  dur?: number;
  opacity?: number;
  delay?: number;
  children: ReactNode;
}) {
  const step = useStep();
  const [on, setOn] = useState(false);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (!show(step, at)) return;
    setOn(false);
    raf.current = requestAnimationFrame(() => {
      raf.current = requestAnimationFrame(() => setOn(true));
    });
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [step, at]);

  if (!show(step, at)) return null;
  const style: CSSProperties = {
    transform: on ? to : from,
    transformOrigin: origin,
    transformBox: "view-box",
    transition: `transform ${dur}s ${EASE} ${delay}s, opacity ${Math.min(dur, 0.6)}s ease ${delay}s`,
    opacity: on ? opacity : 0,
  };
  return <g style={style}>{children}</g>;
}
