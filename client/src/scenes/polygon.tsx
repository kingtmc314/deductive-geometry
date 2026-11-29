import {
  P,
  add,
  angleOf,
  mul,
  norm180,
  regularPolygon,
  unit,
  type Pt,
} from "@/lib/geo";
import type { Scene, SceneValues } from "@/lib/scenes";
import { DragPoint } from "@/components/geo/DragPoint";
import {
  AngleArc,
  Label,
  Point,
  Poly,
  Sector,
  Seg,
  Ticks,
} from "@/components/geo/primitives";

const clampN = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const TONES = ["blue", "coral", "mint", "amber", "violet"] as const;

/* ------------------------------------------------------------------ 1. interior sum */

const C1: Pt = [380, 270];

function InteriorSum({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const n = Math.round(clampN(values?.n ?? 6, 3, 12));
  const rot = values?.rot ?? 0;
  const pts = regularPolygon(n, C1[0], C1[1], 190, -90 + rot);
  const total = (n - 2) * 180;
  return (
    <>
      <Poly points={pts} />
      {pts.map((p, i) => {
        if (i < 2 || i > n - 1) return null;
        return (
          <g key={`tri-${i}`}>
            <Poly
              points={[pts[0], pts[i - 1], pts[i]]}
              at={2}
              fill={`rgba(${i % 2 ? "244,85,61" : "47,75,240"},0.09)`}
              tone={TONES[i % TONES.length]}
              w={1.4}
            />
            {i <= n - 2 ? <Seg a={pts[0]} b={pts[i]} at={1} tone="violet" w={1.8} /> : null}
          </g>
        );
      })}
      {n === 3 ? <Seg a={pts[0]} b={pts[2]} at={1} tone="violet" w={1.8} /> : null}

      <Label p={P(380, 508)} at={3} size={17} mono italic={false} tone="ink">
        {`${n} 邊形 → ${n - 2} 個三角形`}
      </Label>
      <Label p={P(380, 538)} at={4} size={22} tone="ink">
        {`(${n} − 2) × 180° = ${total}°`}
      </Label>

      {pts.map((p, i) => {
        const dir = angleOf(C1, p);
        return (
          <Point
            key={i}
            p={p}
            label={String.fromCharCode(65 + i)}
            at={0}
            dx={20 * Math.cos((dir * Math.PI) / 180)}
            dy={20 * Math.sin((dir * Math.PI) / 180) + 4}
            anchor="middle"
          />
        );
      })}
      <DragPoint
        p={pts[0]}
        label=""
        r={12}
        onDrag={(x, y) => onChange?.({ rot: Math.round(angleOf(C1, [x, y]) + 90) })}
      />
    </>
  );
}

const interiorSum: Scene = {
  id: "interior-sum",
  title: "Sum of interior angles",
  zh: "多邊形內角和",
  caption: "從一個頂點拉對角線，把多邊形切成三角形",
  viewBox: "0 0 760 560",
  params: [
    { id: "n", label: "邊數 n", min: 3, max: 12, value: 6 },
    { id: "rot", label: "旋轉", min: 0, max: 360, value: 0, hidden: true },
  ],
  steps: [
    {
      title: "給定多邊形",
      statement: (v) => {
        const n = Math.round(v.n ?? 6);
        return `ABCDEF… 是一個凸 ${n} 邊形，n = ${n}。拖動頂點可旋轉整個多邊形。`;
      },
      note: "凸多邊形的所有內角都小於 180°。",
    },
    {
      title: "第一條對角線",
      statement: "由 A 連到 C，切出第 1 個三角形 ABC。",
      reason: "construction",
    },
    {
      title: "繼續拉對角線",
      statement: (v) => {
        const n = Math.round(v.n ?? 6);
        return `由 A 依次連到 D、E……，共可拉出 ${n - 3} 條對角線，把多邊形切成 ${n - 2} 個三角形。`;
      },
      reason: "construction",
    },
    {
      title: "數三角形",
      statement: (v) => {
        const n = Math.round(v.n ?? 6);
        return `從同一個頂點出發，對角線的數目是 n − 3 = ${n - 3}，三角形數目是 n − 2 = ${n - 2}。`;
      },
      reason: "∠ sum of Δ",
    },
    {
      title: "公式",
      statement: (v) => {
        const n = Math.round(v.n ?? 6);
        return `${n} 邊形的內角和 = (${n} − 2) × 180° = ${(n - 2) * 180}°；一般 n 邊形為 (n − 2) × 180°。`;
      },
      reason: "∠ sum of polygon",
    },
  ],
  Figure: InteriorSum,
};

/* ------------------------------------------------------------------ 2. exterior sum */

const C2: Pt = [310, 264];
const BASE5: Pt[] = [P(240, 110), P(420, 150), P(450, 330), P(300, 430), P(140, 300)];
const FAN: Pt = [630, 170];
const R_ACC = 85;

function isConvex(pts: Pt[]) {
  let sign = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const c = pts[(i + 2) % pts.length];
    const cross = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
    if (Math.abs(cross) < 1e-6) return false;
    const s = Math.sign(cross);
    if (sign === 0) sign = s;
    else if (s !== sign) return false;
  }
  return true;
}

/** Round angles to whole degrees while keeping the total exactly 360°. */
function roundTo360(vals: number[]): number[] {
  const out = vals.map(Math.floor);
  const rem = 360 - out.reduce((s, n) => s + n, 0);
  const order = vals
    .map((v, i) => ({ i, f: v - Math.floor(v) }))
    .sort((a, b) => b.f - a.f);
  for (let k = 0; k < rem; k++) out[order[k % order.length].i] += 1;
  return out;
}

function ExteriorSum({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const scale = clampN(values?.scale ?? 1, 0.8, 1.2);
  const verts: Pt[] = BASE5.map((base, i) => {
    const x = clampN(values?.[`x${i}`] ?? base[0], 100, 620);
    const y = clampN(values?.[`y${i}`] ?? base[1], 80, 470);
    return [C2[0] + (x - C2[0]) * scale, C2[1] + (y - C2[1]) * scale];
  });
  const exterior = verts.map((v, i) => {
    const prev = verts[(i + verts.length - 1) % verts.length];
    const next = verts[(i + 1) % verts.length];
    const inner = Math.abs(norm180(angleOf(v, next) - angleOf(v, prev)));
    return 180 - inner;
  });
  const shown = roundTo360(exterior);
  const extPts = verts.map((v, i) => add(v, mul(unit(verts[(i + verts.length - 1) % verts.length], v), 90)));

  let acc = -90;
  const wedges = exterior.map((e, i) => {
    const start = acc;
    acc += e;
    const a: Pt = [FAN[0] + R_ACC * Math.cos((start * Math.PI) / 180), FAN[1] + R_ACC * Math.sin((start * Math.PI) / 180)];
    const b: Pt = [FAN[0] + R_ACC * Math.cos(((start + e) * Math.PI) / 180), FAN[1] + R_ACC * Math.sin(((start + e) * Math.PI) / 180)];
    const m = start + e / 2;
    return {
      a,
      b,
      label: [FAN[0] + R_ACC * 0.68 * Math.cos((m * Math.PI) / 180), FAN[1] + R_ACC * 0.68 * Math.sin((m * Math.PI) / 180)] as Pt,
      tone: TONES[i % TONES.length],
    };
  });

  return (
    <>
      <Poly points={verts} />

      {verts.map((v, i) => (
        <Seg key={`ext-${i}`} a={v} b={extPts[i]} at={1 + i} tone="amber" w={2.4} dash="8 6" />
      ))}
      {verts.map((v, i) => (
        <AngleArc
          key={`ang-${i}`}
          v={v}
          a={extPts[i]}
          b={verts[(i + 1) % verts.length]}
          r={30}
          at={1 + i}
          tone="coral"
          label="e"
        />
      ))}

      {wedges.map((w, i) => (
        <Sector key={`w-${i}`} v={FAN} a={w.a} b={w.b} r={R_ACC} at={6} tone={w.tone} opacity={0.2} />
      ))}
      {wedges.map((w, i) => (
        <Label key={`wl-${i}`} p={w.label} at={6} size={10} mono italic={false} tone={w.tone}>
          {`${shown[i]}°`}
        </Label>
      ))}

      <Label p={P(630, 296)} at={6} size={12} anchor="middle" mono italic={false} tone="ink">
        {shown.map((e) => `${e}°`).join(" + ")}
      </Label>
      <Label p={P(630, 322)} at={7} size={18} anchor="middle" tone="ink">
        = 360°
      </Label>

      {verts.map((p, i) => (
        <Point
          key={i}
          p={p}
          label={String.fromCharCode(65 + i)}
          at={0}
          dx={i === 0 ? 0 : i === 1 ? 14 : i === 2 ? 14 : i === 3 ? 0 : -14}
          dy={i === 0 ? -16 : i === 3 ? 20 : 0}
          anchor={i === 0 || i === 3 ? "middle" : i < 3 ? "start" : "end"}
        />
      ))}
      <Label p={P(verts[0][0] + 14, verts[0][1] + 20)} at={0} size={10} mono tone="ink" anchor="start">
        拖動
      </Label>
      {verts.map((p, i) => (
        <DragPoint
          key={`drag-${i}`}
          p={p}
          label=""
          r={12}
          onDrag={(x, y) => {
            const sx = C2[0] + (x - C2[0]) / scale;
            const sy = C2[1] + (y - C2[1]) / scale;
            const stored = BASE5.map((base, j) => {
              const x0 = clampN(values?.[`x${j}`] ?? base[0], 100, 620);
              const y0 = clampN(values?.[`y${j}`] ?? base[1], 80, 470);
              return (j === i ? ([sx, sy] as Pt) : ([x0, y0] as Pt));
            });
            if (isConvex(stored)) onChange?.({ [`x${i}`]: sx, [`y${i}`]: sy });
          }}
        />
      ))}
    </>
  );
}

const exteriorSum: Scene = {
  id: "exterior-sum",
  title: "Sum of exterior angles",
  zh: "多邊形外角和",
  caption: "沿邊走一圈，總共轉了 360°",
  viewBox: "0 0 760 560",
  params: [
    { id: "scale", label: "大小", min: 0.8, max: 1.2, step: 0.05, value: 1 },
    ...BASE5.flatMap((p, i) => [
      { id: `x${i}`, label: `x${i}`, min: 100, max: 620, value: p[0], hidden: true },
      { id: `y${i}`, label: `y${i}`, min: 80, max: 470, value: p[1], hidden: true },
    ]),
  ],
  steps: [
    {
      title: "給定五邊形",
      statement: "ABCDE 是一個凸五邊形，n = 5。拖動任何頂點，五邊形會保持凸。",
    },
    {
      title: "在 A 點轉向",
      statement: "把 EA 延長，外角 e 就是由 EA 的方向轉到 AB 所需的角度。",
      reason: "ext. ∠ of polygon",
    },
    { title: "在 B 點轉向", statement: "同樣，把 AB 延長，標出外角 e。" },
    { title: "在 C 點轉向", statement: "把 BC 延長，標出外角 e。" },
    { title: "在 D 點轉向", statement: "把 CD 延長，標出外角 e。" },
    { title: "在 E 點轉向", statement: "把 DE 延長，標出外角 e。五個外角都已標示。" },
    {
      title: "搬到同一點",
      statement: "把五個外角平移到同一點，首尾相接；它們剛好鋪滿一周。",
      note: "這就像沿著多邊形的邊走一圈，每次轉向的角度加起來正好是 360°。",
      reason: "ext. ∠ sum of polygon",
    },
    {
      title: "結論",
      statement: (v) => {
        const scale = clampN(v.scale ?? 1, 0.8, 1.2);
        const verts = BASE5.map((base, i) => {
          const x = clampN(v[`x${i}`] ?? base[0], 100, 620);
          const y = clampN(v[`y${i}`] ?? base[1], 80, 470);
          return [C2[0] + (x - C2[0]) * scale, C2[1] + (y - C2[1]) * scale] as Pt;
        });
        const vals = verts.map((p, i) => {
          const prev = verts[(i + verts.length - 1) % verts.length];
          const next = verts[(i + 1) % verts.length];
          return 180 - Math.abs(norm180(angleOf(p, next) - angleOf(p, prev)));
        });
        return `任何凸多邊形的外角和都是 360°（此例：${roundTo360(vals).join("° + ")}° = 360°）。`;
      },
      reason: "ext. ∠ sum of polygon",
    },
  ],
  Figure: ExteriorSum,
};

/* ------------------------------------------------------------------ 3. regular polygon */

function RegularPolygons({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const n = Math.round(clampN(values?.n ?? 6, 3, 12));
  const rot = values?.rot ?? 0;
  const cx = 380;
  const cy = 250;
  const r = 168;
  const pts = regularPolygon(n, cx, cy, r, -90 + rot);
  const inner = Math.round(((n - 2) * 180 * 10) / n) / 10;
  const ext = Math.round((360 * 10) / n) / 10;
  const v = pts[0];
  const prev = pts[n - 1];
  const next = pts[1];
  const out = add(v, mul(unit(prev, v), 56));
  return (
    <>
      <Poly points={pts} tone="blue" w={1.8} />
      <AngleArc v={v} a={prev} b={next} r={44} tone="blue" label={`${inner}°`} labelR={68} />
      <Seg a={v} b={out} tone="amber" w={2} dash="7 4" />
      <AngleArc v={v} a={out} b={next} r={34} tone="coral" label={`${ext}°`} labelR={56} />
      <Label p={P(cx, cy + r + 34)} size={15} mono italic={false} tone="ink">
        {`n = ${n}`}
      </Label>
      <Label p={P(cx, cy + r + 62)} size={18} tone="ink">
        {`內角 ${inner}° · 外角 ${ext}°`}
      </Label>
      <Label p={P(40, 28)} size={10.5} mono italic={false} tone="muted" anchor="start">
        拖動頂點可旋轉 · 滑桿改變 n
      </Label>
      <DragPoint
        p={v}
        label=""
        r={12}
        onDrag={(x, y) => onChange?.({ rot: Math.round(angleOf([cx, cy], [x, y]) + 90) })}
      />
    </>
  );
}

const regular: Scene = {
  id: "regular",
  title: "Regular polygons",
  zh: "正多邊形",
  caption: "每個內角、外角都由 n 決定",
  viewBox: "0 0 760 560",
  params: [
    { id: "n", label: "邊數 n", min: 3, max: 12, value: 6 },
    { id: "rot", label: "旋轉", min: 0, max: 360, value: 0, hidden: true },
  ],
  steps: [
    {
      title: "正 n 邊形",
      statement: (v) => `這是一個正 ${Math.round(v.n ?? 6)} 邊形：所有邊等長，所有內角相等。`,
      note: "拖動滑桿改變 n，或拖動頂點旋轉多邊形。",
    },
    {
      title: "每個內角",
      statement: (v) => {
        const n = Math.round(clampN(v.n ?? 6, 3, 12));
        const inner = Math.round(((n - 2) * 180 * 10) / n) / 10;
        return `n = ${n}：內角 = (n − 2) × 180° ÷ n = ${inner}°。`;
      },
      reason: "∠ sum of polygon",
    },
    {
      title: "每個外角",
      statement: (v) => {
        const n = Math.round(clampN(v.n ?? 6, 3, 12));
        const ext = Math.round((360 * 10) / n) / 10;
        return `外角 = 360° ÷ n = ${ext}°，與內角互補（合共 180°）。`;
      },
      reason: "ext. ∠ sum of polygon",
    },
    {
      title: "一般公式",
      statement: "正 n 邊形的每個內角是 (n − 2) × 180° ÷ n，每個外角是 360° ÷ n；n 越大，內角越接近 180°。",
      reason: "regular polygon",
      note: "外角與內角互補：內角 + 外角 = 180°。",
    },
  ],
  Figure: RegularPolygons,
};

export const polygonScenes: Scene[] = [interiorSum, exteriorSum, regular];

export { exteriorSum as EXTERIOR_SCENE };
