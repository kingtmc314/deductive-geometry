import { P, dist, mid, type Pt } from "@/lib/geo";
import { DragPoint } from "@/components/geo/DragPoint";
import type { Scene, SceneValues } from "@/lib/scenes";

const clampN = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
import {
  AngleArc,
  Label,
  Par,
  Point,
  Poly,
  RA,
  Seg,
  Ticks,
} from "@/components/geo/primitives";

/* ------------------------------------------------------------------ 1. AAA */

const A = P(380, 80);
const B = P(270, 300);
const C = P(490, 300);
const K0 = 1.4;

function AAA({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const k = Math.min(1.8, Math.max(1.2, values?.k ?? K0));
  const D: Pt = [A[0] + k * (B[0] - A[0]), A[1] + k * (B[1] - A[1])];
  const E: Pt = [A[0] + k * (C[0] - A[0]), A[1] + k * (C[1] - A[1])];
  return (
    <>
      <Poly points={[A, B, C]} />
      <Poly points={[A, D, E]} tone="coral" />
      <Seg a={B} b={C} tone="ink" w={2.4} />
      <Par a={B} b={C} at={0} n={1} />
      <Par a={D} b={E} at={0} n={1} tone="coral" />
      <AngleArc v={A} a={B} b={C} r={58} at={1} tone="amber" label="a" />
      <AngleArc v={B} a={A} b={C} r={40} at={2} tone="coral" label="b" />
      <AngleArc v={D} a={A} b={E} r={40} at={2} tone="coral" label="b" />
      <AngleArc v={C} a={A} b={B} r={40} at={3} tone="mint" label="c" />
      <AngleArc v={E} a={A} b={D} r={40} at={3} tone="mint" label="c" />
      <Label p={P(60, 56)} at={4} size={17} anchor="start" mono italic={false} tone="ink">
        {`AB : AD = AC : AE = 1 : ${k.toFixed(1)}`}
      </Label>
      <Label p={P(380, 496)} at={4} size={22} tone="coral">
        △ABC ~ △ADE
      </Label>
      <Point p={A} label="A" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={B} label="B" at={0} dx={-12} dy={4} anchor="end" />
      <Point p={C} label="C" at={0} dx={12} dy={4} />
      <Point p={D} label="D" at={0} dx={-12} dy={10} anchor="end" />
      <Point p={E} label="E" at={0} dx={12} dy={10} />
      <Label p={P(E[0] + 14, E[1] + 22)} at={0} size={10} mono tone="ink" anchor="start">
        拖動
      </Label>
      <DragPoint
        p={E}
        label=""
        r={11}
        onDrag={(x, y) => {
          const next = dist(A, [x, y]) / dist(A, C);
          onChange?.({ k: clampN(Math.round(next * 10) / 10, 1.2, 1.8) });
        }}
      />
    </>
  );
}

const aaa: Scene = {
  id: "aaa",
  title: "AAA / equiangular",
  zh: "三個角相等",
  caption: "同一個角，兩條平行線",
  params: [{ id: "k", label: "相似比 k", min: 1.2, max: 1.8, step: 0.1, value: K0 }],
  steps: [
    {
      title: "給定圖形",
      statement: (v) =>
        `D 在 AB 的延長線上、E 在 AC 的延長線上，AD = ${(v.k ?? K0).toFixed(1)} × AB，且 BC // DE。`,
      note: "» 記號表示 BC 與 DE 平行。拖動滑桿改變相似比 k。",
    },
    {
      title: "公共角",
      statement: "∠BAC = ∠DAE，因為它們根本是同一個角。",
    },
    {
      title: "一對同位角",
      statement: "∠ABC = ∠ADE，因為 BC // DE，AB 是截線。",
      reason: "corr. ∠s, BC // DE",
    },
    {
      title: "另一對同位角",
      statement: "∠ACB = ∠AED，同理，AC 是截線。",
      reason: "corr. ∠s, BC // DE",
    },
    {
      title: "結論",
      statement: (v) =>
        `三個角分別相等，所以 △ABC ~ △ADE（AAA），對應邊成比例，比值為 1 : ${(v.k ?? K0).toFixed(1)}。`,
      reason: "AAA",
      note: "「~」表示相似：形狀相同，大小不一定相同。",
    },
  ],
  Figure: AAA,
};
/* ------------------------------------------------------------------ 2. SSS~ / SAS~ */

const A2 = P(90, 450);
const B2 = P(240, 450);
const C2 = P(90, 250);
const D2 = P(400, 470);

function Tests({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const k = clampN(values?.k ?? 1.4, 1.2, 1.6);
  const E2: Pt = [D2[0] + 150 * k, D2[1]];
  const F2: Pt = [D2[0], D2[1] - 200 * k];
  return (
    <>
      <Poly points={[A2, B2, C2]} />
      <Poly points={[D2, E2, F2]} />

      <RA v={A2} a={B2} b={C2} at={3} size={14} tone="coral" />
      <RA v={D2} a={E2} b={F2} at={3} size={14} tone="coral" />

      <Label p={P(165, 474)} at={1} size={16} tone="blue">
        150
      </Label>
      <Label p={P(66, 350)} at={1} size={16} tone="blue">
        200
      </Label>
      <Label p={P(188, 322)} at={1} size={16} tone="blue">
        250
      </Label>
      <Label p={P((D2[0] + E2[0]) / 2, 494)} at={1} size={16} tone="coral">
        {Math.round(150 * k)}
      </Label>
      <Label p={P(D2[0] - 26, (D2[1] + F2[1]) / 2)} at={1} size={16} tone="coral">
        {Math.round(200 * k)}
      </Label>
      <Label p={P((E2[0] + F2[0]) / 2 + 20, (E2[1] + F2[1]) / 2)} at={1} size={16} tone="coral">
        {Math.round(250 * k)}
      </Label>

      <Ticks a={A2} b={B2} at={2} n={1} tone="blue" />
      <Ticks a={D2} b={E2} at={2} n={1} tone="coral" />
      <Ticks a={A2} b={C2} at={2} n={2} tone="blue" />
      <Ticks a={D2} b={F2} at={2} n={2} tone="coral" />
      <Ticks a={B2} b={C2} at={2} n={3} tone="blue" />
      <Ticks a={E2} b={F2} at={2} n={3} tone="coral" />

      <Label p={P(36, 56)} at={2} size={14} anchor="start" mono italic={false} tone="blue">
        {`150 : ${Math.round(150 * k)} = 200 : ${Math.round(200 * k)} = 250 : ${Math.round(250 * k)} = 1 : ${k.toFixed(1)}`}
      </Label>
      <Label p={P(36, 84)} at={3} size={14} anchor="start" mono italic={false} tone="coral">
        {`3 組邊成同一比例 ⇒ 相似（k = ${k.toFixed(1)}）`}
      </Label>

      <Point p={A2} label="A" at={0} dx={-10} dy={10} anchor="end" />
      <Point p={B2} label="B" at={0} dx={10} dy={12} />
      <Point p={C2} label="C" at={0} dx={-10} dy={-8} anchor="end" />
      <Point p={D2} label="D" at={0} dx={-10} dy={10} anchor="end" />
      <Point p={E2} label="E" at={0} dx={10} dy={12} />
      <Point p={F2} label="F" at={0} dx={-10} dy={-8} anchor="end" />
      <Label p={P(F2[0] + 18, F2[1] + 2)} at={0} size={10} mono tone="ink" anchor="start">
        拖動
      </Label>
      <DragPoint
        p={F2}
        label=""
        r={11}
        onDrag={(_x, y) => onChange?.({ k: clampN(Math.round(((D2[1] - y) / 200) * 10) / 10, 1.2, 1.6) })}
      />
    </>
  );
}

const tests: Scene = {
  id: "tests",
  title: "3 sides proportional · 2 sides & included angle",
  zh: "三邊成比例 · 兩邊成比例且夾角相等",
  caption: "不必知道所有角，也能判定相似",
  params: [{ id: "k", label: "相似比 k", min: 1.2, max: 1.6, step: 0.1, value: 1.4 }],
  steps: [
    {
      title: "給定兩個三角形",
      statement: (v) => {
        const k = clampN(v.k ?? 1.4, 1.2, 1.6);
        return `△ABC 的三邊為 150、200、250；△DEF 的三邊為 ${Math.round(150 * k)}、${Math.round(200 * k)}、${Math.round(250 * k)}。`;
      },
      note: "兩者都是直角三角形，但先只看邊長。拖動 F 或拉動滑桿改變 k。",
    },
    {
      title: "計算三組比值",
      statement: (v) => {
        const k = clampN(v.k ?? 1.4, 1.2, 1.6);
        return `AB/DE = 150/${Math.round(150 * k)}、AC/DF = 200/${Math.round(200 * k)}、BC/EF = 250/${Math.round(250 * k)}，三個比值都是 1/${k.toFixed(1)}。`;
      },
    },
    {
      title: "三邊成比例",
      statement: "三組對應邊成同一比例，所以 △ABC ~ △DEF。",
      reason: "3 sides proportional",
      note: "這個判定不需要任何角的信息。",
    },
    {
      title: "另一個判定",
      statement: "若只知 AB/DE = AC/DF 且夾角 ∠A = ∠D，亦足以判定相似。",
      reason: "2 sides prop. & inc. ∠",
      note: "注意角必須是兩條邊的夾角，這與 SAS 全等的邏輯一致。",
    },
    {
      title: "結論",
      statement: "兩個三角形相似，對應角相等、對應邊成比例。",
    },
  ],
  Figure: Tests,
};

/* ------------------------------------------------------------------ 3. area ratio */

const BASE3 = 500;

function AreaRatio({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const base = clampN(values?.base ?? BASE3, 360, 560);
  const fx = clampN(values?.fx ?? 400, 260, 540);
  const fy = clampN(values?.fy ?? 90, 90, 330);
  const D3: Pt = [400 - base / 2, 440];
  const E3: Pt = [400 + base / 2, 440];
  const F3: Pt = [fx, fy];
  const M3 = mid(D3, E3);
  const N3 = mid(D3, F3);
  const P3 = mid(E3, F3);
  const T1: Pt = [(D3[0] + N3[0] + M3[0]) / 3, (D3[1] + N3[1] + M3[1]) / 3];
  const T2: Pt = [(M3[0] + E3[0] + P3[0]) / 3, (M3[1] + E3[1] + P3[1]) / 3];
  const T3: Pt = [(N3[0] + F3[0] + P3[0]) / 3, (N3[1] + F3[1] + P3[1]) / 3];
  const T4: Pt = [(N3[0] + M3[0] + P3[0]) / 3, (N3[1] + M3[1] + P3[1]) / 3];
  return (
    <>
      <Poly points={[D3, E3, F3]} />
      <Ticks a={D3} b={N3} at={1} n={1} tone="amber" size={6} />
      <Ticks a={N3} b={F3} at={1} n={1} tone="amber" size={6} />
      <Ticks a={E3} b={M3} at={1} n={2} tone="amber" size={6} />
      <Ticks a={M3} b={D3} at={1} n={2} tone="amber" size={6} />
      <Ticks a={F3} b={P3} at={1} n={3} tone="amber" size={6} />
      <Ticks a={P3} b={E3} at={1} n={3} tone="amber" size={6} />

      <Poly points={[D3, N3, M3]} at={2} fill="rgba(47,75,240,0.10)" tone="blue" w={1.6} />
      <Poly points={[M3, E3, P3]} at={2} fill="rgba(244,85,61,0.10)" tone="coral" w={1.6} />
      <Poly points={[N3, F3, P3]} at={2} fill="rgba(15,159,127,0.10)" tone="mint" w={1.6} />
      <Poly points={[N3, M3, P3]} at={2} fill="rgba(224,154,45,0.14)" tone="amber" w={1.6} />

      <Label p={T1} at={2} size={14} mono italic={false} tone="blue">
        1
      </Label>
      <Label p={T2} at={2} size={14} mono italic={false} tone="coral">
        2
      </Label>
      <Label p={T3} at={2} size={14} mono italic={false} tone="mint">
        3
      </Label>
      <Label p={T4} at={2} size={14} mono italic={false} tone="amber">
        4
      </Label>

      <Label p={P(380, 492)} at={4} size={22} tone="ink">
        面積比 = k² = 4
      </Label>

      <Point p={D3} label="D" at={0} dx={-10} dy={12} anchor="end" />
      <Point p={E3} label="E" at={0} dx={10} dy={12} />
      <Point p={F3} label="F" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={M3} label="M" at={1} dx={0} dy={20} anchor="middle" />
      <Point p={N3} label="N" at={1} dx={-12} dy={-4} anchor="end" />
      <Point p={P3} label="P" at={1} dx={12} dy={-4} />
      <Label p={P(F3[0] + 18, F3[1] + 2)} at={0} size={10} mono tone="ink" anchor="start">
        拖動
      </Label>
      <DragPoint
        p={F3}
        label=""
        r={11}
        onDrag={(x, y) =>
          onChange?.({ fx: clampN(Math.round(x), 260, 540), fy: clampN(Math.round(y), 90, 330) })
        }
      />
    </>
  );
}

const areaRatio: Scene = {
  id: "area-ratio",
  title: "Ratio of areas",
  zh: "相似三角形的面積比",
  caption: "邊長乘 k，面積乘 k²",
  params: [
    { id: "base", label: "底邊 DE", min: 360, max: 560, value: BASE3 },
    { id: "fx", label: "F 的 x", min: 260, max: 540, value: 400, hidden: true },
    { id: "fy", label: "F 的 y", min: 90, max: 330, value: 90, hidden: true },
  ],
  steps: [
    {
      title: "給定三角形",
      statement: (v) => `在 △DEF 中，DE = ${Math.round(v.base ?? BASE3)}，取三邊的中點 M、N、P。`,
    },
    {
      title: "中位線",
      statement: "把三邊的中點兩兩相連，得到三條中位線；每條中位線的長度是對應邊的一半。",
      reason: "mid-point theorem",
      note: "刻度顯示每一半都相等。拖動 F 改變三角形形狀，四分割仍然成立。",
    },
    {
      title: "四個全等的小三角形",
      statement: "三條中位線把 △DEF 分成 4 個全等的小三角形（SSS）。",
      reason: "SSS",
    },
    {
      title: "相似關係",
      statement: "每個小三角形都與 △DEF 相似，對應邊的比是 1 : 2。",
      reason: "AAA",
    },
    {
      title: "面積比",
      statement: "面積比等於邊長比的平方：(1/2)² = 1/4，所以 △DEF 的面積是小三角形的 4 倍。",
      reason: "~Δs: area ratio = k²",
      note: "一般地，若相似比為 k，則面積比為 k²；推廣到相似立體，體積比為 k³。",
    },
  ],
  Figure: AreaRatio,
};

/* ------------------------------------------------------------------ 4. midpoint theorem */

function Midpoint({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const base = clampN(values?.base ?? 380, 240, 520);
  const ax = clampN(values?.ax ?? 380, 220, 540);
  const ay = clampN(values?.ay ?? 120, 90, 380);
  const A4: Pt = [ax, ay];
  const B4: Pt = [380 - base / 2, 430];
  const C4: Pt = [380 + base / 2, 430];
  const M4 = mid(A4, B4);
  const N4 = mid(A4, C4);
  return (
    <>
      <Poly points={[A4, B4, C4]} />
      <Ticks a={A4} b={M4} at={0} n={1} tone="blue" />
      <Ticks a={M4} b={B4} at={0} n={1} tone="blue" />
      <Ticks a={A4} b={N4} at={0} n={2} tone="coral" />
      <Ticks a={N4} b={C4} at={0} n={2} tone="coral" />

      <AngleArc v={A4} a={B4} b={C4} r={54} at={1} tone="amber" label="a" />
      <Seg a={M4} b={N4} at={1} tone="violet" w={2.6} />

      <AngleArc v={M4} a={A4} b={N4} r={38} at={2} tone="violet" label="a" />
      <AngleArc v={B4} a={A4} b={C4} r={38} at={2} tone="violet" label="a" />

      <Par a={M4} b={N4} at={3} n={1} tone="violet" />
      <Par a={B4} b={C4} at={3} n={1} tone="ink" />

      <Label p={P(380, 486)} at={4} size={22} tone="violet">
        {`MN // BC, MN = ½ × ${base} = ${base / 2}`}
      </Label>

      <Point p={A4} label="A" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={B4} label="B" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={C4} label="C" at={0} dx={12} dy={8} />
      <Point p={M4} label="M" at={0} dx={-14} dy={4} anchor="end" />
      <Point p={N4} label="N" at={0} dx={14} dy={4} />
      <Label p={P(A4[0] + 16, A4[1] + 4)} at={0} size={10} mono tone="ink" anchor="start">
        拖動
      </Label>
      <DragPoint
        p={A4}
        label=""
        r={11}
        onDrag={(x, y) =>
          onChange?.({ ax: clampN(Math.round(x), 220, 540), ay: clampN(Math.round(y), 90, 380) })
        }
      />
    </>
  );
}

const midpoint: Scene = {
  id: "midpoint",
  title: "Mid-point theorem",
  zh: "中點定理",
  caption: "相似三角形的一個漂亮應用",
  params: [
    { id: "base", label: "BC 長度", min: 240, max: 520, value: 380 },
    { id: "ax", label: "A 的 x", min: 220, max: 540, value: 380, hidden: true },
    { id: "ay", label: "A 的 y", min: 90, max: 380, value: 120, hidden: true },
  ],
  steps: [
    {
      title: "給定三角形",
      statement: (v) => `在 △ABC 中，M、N 分別是 AB、AC 的中點（刻度顯示兩半相等）。BC = ${Math.round(v.base ?? 380)}。`,
      note: "拖動 A 或拉動滑桿改變三角形，M、N 始終是中點。",
    },
    {
      title: "用 SAS 證相似",
      statement: "AM/AB = AN/AC = 1/2，且 ∠A 是公共角，所以 △AMN ~ △ABC。",
      reason: "2 sides prop. & inc. ∠",
    },
    {
      title: "對應角相等",
      statement: "由相似，∠AMN = ∠ABC。這是一對同位角。",
      reason: "corr. ∠s, ~Δs",
    },
    {
      title: "因此平行",
      statement: "同位角相等，所以 MN // BC。",
      reason: "corr. ∠s equal ⇒ //",
    },
    {
      title: "長度關係",
      statement: (v) => {
        const base = Math.round(v.base ?? 380);
        return `由相似比 1 : 2，MN/BC = 1/2，即 MN = ${base} ÷ 2 = ${base / 2}。中點定理得證。`;
      },
      reason: "mid-point theorem",
      note: "逆定理亦成立：若 M 是 AB 的中點且 MN // BC，則 N 是 AC 的中點。",
    },
  ],
  Figure: Midpoint,
};

export const similarScenes: Scene[] = [aaa, tests, areaRatio, midpoint];
