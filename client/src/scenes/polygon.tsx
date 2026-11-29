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
import type { Scene } from "@/lib/scenes";
import {
  AngleArc,
  Label,
  Point,
  Poly,
  Sector,
  Seg,
  Ticks,
} from "@/components/geo/primitives";

/* ------------------------------------------------------------------ 1. interior sum */

const HEX = regularPolygon(6, 380, 270, 190);
const [H0, H1, H2, H3, H4, H5] = HEX;

function InteriorSum() {
  return (
    <>
      <Poly points={HEX} />
      <Poly points={[H0, H1, H2]} at={1} fill="rgba(47,75,240,0.10)" tone="blue" w={1.6} />
      <Seg a={H0} b={H2} at={1} tone="violet" w={2} />
      <Poly points={[H0, H2, H3]} at={2} fill="rgba(244,85,61,0.10)" tone="coral" w={1.6} />
      <Seg a={H0} b={H3} at={2} tone="violet" w={2} />
      <Poly points={[H0, H3, H4]} at={3} fill="rgba(15,159,127,0.10)" tone="mint" w={1.6} />
      <Seg a={H0} b={H4} at={3} tone="violet" w={2} />
      <Poly points={[H0, H4, H5]} at={4} fill="rgba(224,154,45,0.12)" tone="amber" w={1.6} />

      <Label p={P(470, 210)} at={1} size={14} mono italic={false} tone="blue">
        1
      </Label>
      <Label p={P(470, 300)} at={2} size={14} mono italic={false} tone="coral">
        2
      </Label>
      <Label p={P(322, 300)} at={3} size={14} mono italic={false} tone="mint">
        3
      </Label>
      <Label p={P(268, 206)} at={4} size={14} mono italic={false} tone="amber">
        4
      </Label>

      <Label p={P(380, 508)} at={4} size={17} mono italic={false} tone="ink">
        4 triangles · 4 × 180° = 720°
      </Label>
      <Label p={P(380, 538)} at={5} size={22} tone="ink">
        (6 − 2) × 180° = 720°
      </Label>

      {HEX.map((p, i) => (
        <Point
          key={i}
          p={p}
          label={String.fromCharCode(65 + i)}
          at={0}
          dx={i === 0 ? 0 : i < 3 ? 14 : i === 3 ? 0 : -14}
          dy={i === 0 ? -16 : i === 3 ? 20 : i < 3 ? 0 : 0}
          anchor={i === 0 || i === 3 ? "middle" : i < 3 ? "start" : "end"}
        />
      ))}
    </>
  );
}

const interiorSum: Scene = {
  id: "interior-sum",
  title: "Sum of interior angles",
  zh: "多邊形內角和",
  caption: "從一個頂點拉對角線，把多邊形切成三角形",
  viewBox: "0 0 760 560",
  steps: [
    {
      title: "給定六邊形",
      statement: "ABCDEF 是一個凸六邊形，n = 6。",
      note: "凸多邊形的所有內角都小於 180°。",
    },
    {
      title: "第一條對角線",
      statement: "由 A 連到 C，切出第 1 個三角形 ABC。",
      reason: "construction",
    },
    {
      title: "第二條對角線",
      statement: "由 A 連到 D，切出第 2 個三角形 ACD。",
      reason: "construction",
    },
    {
      title: "第三條對角線",
      statement: "由 A 連到 E，切出第 3 個三角形 ADE。",
      reason: "construction",
    },
    {
      title: "剩下的三角形",
      statement: "最後剩下三角形 AEF，共 4 個三角形。每個三角形內角和是 180°。",
      reason: "∠ sum of Δ",
      note: "由同一個頂點出發，對角線的數目是 n − 3，三角形數目是 n − 2。",
    },
    {
      title: "公式",
      statement: "六邊形的內角和 = 4 × 180° = 720°；一般 n 邊形為 (n − 2) × 180°。",
      reason: "∠ sum of polygon",
    },
  ],
  Figure: InteriorSum,
};

/* ------------------------------------------------------------------ 2. exterior sum */

const PENT: Pt[] = [P(240, 110), P(420, 150), P(450, 330), P(300, 430), P(140, 300)];
const EXTERIOR = PENT.map((v, i) => {
  const prev = PENT[(i + PENT.length - 1) % PENT.length];
  const next = PENT[(i + 1) % PENT.length];
  const inner = Math.abs(norm180(angleOf(v, next) - angleOf(v, prev)));
  return 180 - inner;
});
const SUM = EXTERIOR.reduce((a, b) => a + b, 0);
const EXT_PTS = PENT.map((v, i) => add(v, mul(unit(PENT[(i + PENT.length - 1) % PENT.length], v), 90)));
const CENTER = P(596, 280);
const R_ACC = 104;

function ExteriorSum() {
  let acc = -90;
  const wedges = EXTERIOR.map((e, i) => {
    const start = acc;
    acc += e;
    const a: Pt = [
      CENTER[0] + R_ACC * Math.cos((start * Math.PI) / 180),
      CENTER[1] + R_ACC * Math.sin((start * Math.PI) / 180),
    ];
    const b: Pt = [
      CENTER[0] + R_ACC * Math.cos(((start + e) * Math.PI) / 180),
      CENTER[1] + R_ACC * Math.sin(((start + e) * Math.PI) / 180),
    ];
    const mid = start + e / 2;
    return {
      a,
      b,
      label: [
        CENTER[0] + R_ACC * 0.68 * Math.cos((mid * Math.PI) / 180),
        CENTER[1] + R_ACC * 0.68 * Math.sin((mid * Math.PI) / 180),
      ] as Pt,
      tone: (["blue", "coral", "mint", "amber", "violet"] as const)[i % 5],
    };
  });

  return (
    <>
      <Poly points={PENT} />

      {PENT.map((v, i) => (
        <Seg
          key={`ext-${i}`}
          a={v}
          b={EXT_PTS[i]}
          at={1 + i}
          tone="amber"
          w={2.4}
          dash="8 6"
        />
      ))}
      {PENT.map((v, i) => (
        <AngleArc
          key={`ang-${i}`}
          v={v}
          a={EXT_PTS[i]}
          b={PENT[(i + 1) % PENT.length]}
          r={30}
          at={1 + i}
          tone="coral"
          label="e"
        />
      ))}

      {wedges.map((w, i) => (
        <Sector
          key={`w-${i}`}
          v={CENTER}
          a={w.a}
          b={w.b}
          r={R_ACC}
          at={6}
          tone={w.tone}
          opacity={0.2}
        />
      ))}
      {wedges.map((w, i) => (
        <Label key={`wl-${i}`} p={w.label} at={6} size={12} mono italic={false} tone={w.tone}>
          e
        </Label>
      ))}

      <Label p={P(596, 424)} at={6} size={13} anchor="middle" mono italic={false} tone="ink">
        {EXTERIOR.map((e) => `${Math.round(e)}°`).join(" + ")}
      </Label>
      <Label p={P(596, 452)} at={7} size={20} anchor="middle" tone="ink">
        = 360°
      </Label>

      {PENT.map((p, i) => (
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
    </>
  );
}

const exteriorSum: Scene = {
  id: "exterior-sum",
  title: "Sum of exterior angles",
  zh: "多邊形外角和",
  caption: "沿邊走一圈，總共轉了 360°",
  viewBox: "0 0 760 560",
  steps: [
    {
      title: "給定五邊形",
      statement: "ABCDE 是一個凸五邊形，n = 5。",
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
      statement: `任何凸多邊形的外角和都是 360°（此例：${EXTERIOR.map((e) => `${Math.round(e)}°`).join(" + ")} = 360°）。`,
      reason: "ext. ∠ sum of polygon",
    },
  ],
  Figure: ExteriorSum,
};

/* ------------------------------------------------------------------ 3. regular polygon */

function RegularFigure({
  n,
  cx,
  cy,
  r,
  at,
  tone,
  label,
}: {
  n: number;
  cx: number;
  cy: number;
  r: number;
  at: number;
  tone: "blue" | "coral" | "mint";
  label: string;
}) {
  const pts = regularPolygon(n, cx, cy, r);
  const inner = ((n - 2) * 180) / n;
  const ext = 360 / n;
  return (
    <>
      <Poly points={pts} at={at} tone={tone} w={1.8} />
      <AngleArc
        v={pts[0]}
        a={pts[n - 1]}
        b={pts[1]}
        r={Math.min(34, r * 0.32)}
        at={at}
        tone={tone}
        showLabel={false}
      />
      <Label p={P(cx, cy + r + 32)} at={at} size={13} mono italic={false} tone={tone}>
        n = {n}
      </Label>
      <Label p={P(cx, cy + r + 56)} at={at} size={17} tone="ink">
        {inner}° / {ext}°
      </Label>
      <Label p={P(cx, cy - r - 26)} at={at} size={11} mono italic={false} tone="muted">
        {label}
      </Label>
    </>
  );
}

function RegularPolygons() {
  return (
    <>
      <RegularFigure n={5} cx={130} cy={250} r={86} at={0} tone="blue" label="interior / exterior" />
      <RegularFigure n={6} cx={380} cy={250} r={86} at={1} tone="coral" label="interior / exterior" />
      <RegularFigure n={8} cx={630} cy={250} r={86} at={2} tone="mint" label="interior / exterior" />
      <Label p={P(380, 470)} at={3} size={18} tone="ink">
        內角 = (n − 2) × 180° ÷ n
      </Label>
      <Label p={P(380, 500)} at={3} size={18} tone="ink">
        外角 = 360° ÷ n
      </Label>
      <Label p={P(380, 528)} at={3} size={12} mono italic={false} tone="muted">
        n 越大，內角越接近 180°，圖形越接近圓
      </Label>
    </>
  );
}

const regular: Scene = {
  id: "regular",
  title: "Regular polygons",
  zh: "正多邊形",
  caption: "每個內角、外角都由 n 決定",
  viewBox: "0 0 760 560",
  steps: [
    {
      title: "正五邊形",
      statement: "n = 5：內角 = (5 − 2) × 180° ÷ 5 = 108°，外角 = 360° ÷ 5 = 72°。",
      reason: "∠ sum of polygon",
    },
    {
      title: "正六邊形",
      statement: "n = 6：內角 = 120°，外角 = 60°。",
    },
    {
      title: "正八邊形",
      statement: "n = 8：內角 = 135°，外角 = 45°。",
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

export { SUM as EXTERIOR_SUM };
