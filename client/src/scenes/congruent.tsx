import { P, add, angleOf, rad, rotate, sub, type Pt } from "@/lib/geo";
import type { Scene, SceneValues } from "@/lib/scenes";
import {
  AngleArc,
  Circle,
  Label,
  Morph,
  Point,
  Poly,
  RA,
  Seg,
  Ticks,
} from "@/components/geo/primitives";

/* ------------------------------------------------------------------ 1. SSS */

const A = P(210, 150);
const B = P(120, 400);
const C = P(360, 380);
const D = P(560, 160);
const E = P(470, 410);
const F = P(710, 390);

function SSS() {
  return (
    <>
      <Poly points={[A, B, C]} />
      <Poly points={[D, E, F]} tone="muted" />

      <Ticks a={A} b={B} at={0} n={1} tone="blue" />
      <Ticks a={D} b={E} at={0} n={1} tone="blue" />
      <Ticks a={B} b={C} at={0} n={2} tone="coral" />
      <Ticks a={E} b={F} at={0} n={2} tone="coral" />
      <Ticks a={A} b={C} at={0} n={3} tone="mint" />
      <Ticks a={D} b={F} at={0} n={3} tone="mint" />

      <Morph at={1} to="translate(-350px, -10px)" dur={1.15} opacity={0.9}>
        <Poly points={[D, E, F]} tone="coral" w={2.2} fill="rgba(244,85,61,0.10)" />
      </Morph>
      <Label p={P(560, 470)} at={1} size={11} mono italic={false} tone="coral">
        平移 slide
      </Label>

      <Label p={P(380, 60)} at={2} size={21} tone="ink">
        AB = DE, BC = EF, AC = DF
      </Label>
      <Label p={P(380, 492)} at={3} size={24} tone="coral">
        △ABC ≅ △DEF
      </Label>

      <Point p={A} label="A" at={0} dx={-12} dy={-6} anchor="end" />
      <Point p={B} label="B" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={C} label="C" at={0} dx={8} dy={16} />
      <Point p={D} label="D" at={0} dx={-4} dy={-14} anchor="middle" />
      <Point p={E} label="E" at={0} dx={-8} dy={18} anchor="middle" />
      <Point p={F} label="F" at={0} dx={12} dy={10} />
    </>
  );
}

const sss: Scene = {
  id: "sss",
  title: "SSS",
  zh: "三邊相等",
  caption: "三條邊定死了整個三角形",
  steps: [
    {
      title: "給定條件",
      statement: "在 △ABC 與 △DEF 中，AB = DE、BC = EF、AC = DF（相同刻度表示等長）。",
      note: "三組對應邊分別相等。",
    },
    {
      title: "平移貼合",
      statement: "把 △DEF 平移，使 D 與 A 重合。",
      reason: "translation",
    },
    {
      title: "三邊重合",
      statement: "因為三條邊分別等長，E 必與 B 重合、F 必與 C 重合，兩個三角形完全疊合。",
    },
    {
      title: "結論",
      statement: "三邊分別相等的兩個三角形全等。",
      reason: "SSS",
      note: "全等時，對應邊與對應角都相等（corr. sides / corr. ∠s, ≅Δs）。",
    },
  ],
  Figure: SSS,
};

/* ------------------------------------------------------------------ 2. SAS */
const A2 = P(200, 180);
const B2 = P(120, 390);
const ROT = -25;
const SHIFT: Pt = [270, 10];
const AC_LEN = 250;

function SAS({ values }: { values?: SceneValues }) {
  const theta = Math.min(110, Math.max(35, values?.theta ?? 60));
  const alpha = Math.atan2(B2[1] - A2[1], B2[0] - A2[0]);
  const dir = alpha - (theta * Math.PI) / 180;
  const C2: Pt = [A2[0] + AC_LEN * Math.cos(dir), A2[1] + AC_LEN * Math.sin(dir)];
  const D2 = add(A2, SHIFT);
  const E2 = add(D2, rotate(sub(B2, A2), [0, 0], ROT));
  const F2 = add(D2, rotate(sub(C2, A2), [0, 0], ROT));
  return (
    <>
      <Poly points={[A2, B2, C2]} />
      <Poly points={[D2, E2, F2]} tone="muted" />
      <Ticks a={A2} b={B2} at={0} n={1} tone="blue" />
      <Ticks a={D2} b={E2} at={0} n={1} tone="blue" />
      <Ticks a={A2} b={C2} at={0} n={2} tone="coral" />
      <Ticks a={D2} b={F2} at={0} n={2} tone="coral" />
      <AngleArc v={A2} a={B2} b={C2} r={46} at={0} tone="mint" double showLabel={false} />
      <AngleArc v={D2} a={E2} b={F2} r={46} at={0} tone="mint" double showLabel={false} />
      <Label p={P(A2[0] + 62, A2[1] + 44)} at={0} size={16} tone="mint">
        a
      </Label>
      <Label p={P(D2[0] + 34, D2[1] + 62)} at={0} size={16} tone="mint">
        a
      </Label>
      <Morph
        at={2}
        to={`translate(${SHIFT[0]}px, ${SHIFT[1]}px) rotate(${ROT}deg)`}
        origin={`${A2[0]}px ${A2[1]}px`}
        dur={1.2}
        opacity={0.9}
      >
        <Poly points={[A2, B2, C2]} tone="coral" w={2.2} fill="rgba(244,85,61,0.10)" />
      </Morph>
      <Label p={P(380, 60)} at={1} size={20} tone="ink">
        {`AB = DE, AC = DF, ∠A = ∠D = ${theta}°`}
      </Label>
      <Label p={P(380, 492)} at={3} size={24} tone="coral">
        △ABC ≅ △DEF
      </Label>
      <Point p={A2} label="A" at={0} dx={-12} dy={-6} anchor="end" />
      <Point p={B2} label="B" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={C2} label="C" at={0} dx={4} dy={18} anchor="middle" />
      <Point p={D2} label="D" at={0} dx={-2} dy={-14} anchor="middle" />
      <Point p={E2} label="E" at={0} dx={-10} dy={16} anchor="middle" />
      <Point p={F2} label="F" at={0} dx={10} dy={16} />
    </>
  );
}

const sas: Scene = {
  id: "sas",
  title: "SAS",
  zh: "兩邊及其夾角",
  caption: "兩邊夾住的那個角，是關鍵",
  params: [{ id: "theta", label: "夾角 ∠A", min: 35, max: 110, value: 60, unit: "°" }],
  steps: [
    {
      title: "給定條件",
      statement: (v) => `AB = DE、AC = DF，且夾角 ∠A = ∠D = ${Math.round(v.theta ?? 60)}°。`,
      note: "「夾角」必須由這兩條邊圍成，不能是其他角。拖動滑桿改變夾角，兩個三角形依然全等。",
    },
    {
      title: "記錄條件",
      statement: "兩組對應邊及其夾角分別相等。",
    },
    {
      title: "旋轉加平移",
      statement: "把 △ABC 旋轉再平移，使 A 與 D 重合、AB 落在 DE 上。因為夾角相等，AC 亦會落在 DF 上。",
    },
    {
      title: "結論",
      statement: (v) =>
        `B 與 E、C 與 F 分別重合，故 △ABC ≅ △DEF（SAS，夾角 ${Math.round(v.theta ?? 60)}°）。`,
      reason: "SAS",
    },
  ],
  Figure: SAS,
};
/* ------------------------------------------------------------------ 3. ASA / AAS */

const A3 = P(170, 160);
const B3 = P(110, 410);
const C3 = P(420, 390);
const D3 = P(470, 180);
const E3 = P(410, 430);
const F3 = P(720, 410);

function ASA() {
  return (
    <>
      <Poly points={[A3, B3, C3]} />
      <Poly points={[D3, E3, F3]} tone="muted" />

      <Ticks a={B3} b={C3} at={0} n={1} tone="blue" />
      <Ticks a={E3} b={F3} at={0} n={1} tone="blue" />

      <AngleArc v={B3} a={A3} b={C3} r={40} at={0} tone="coral" double showLabel={false} />
      <AngleArc v={E3} a={D3} b={F3} r={40} at={0} tone="coral" double showLabel={false} />
      <AngleArc v={C3} a={A3} b={B3} r={40} at={0} tone="mint" showLabel={false} />
      <AngleArc v={F3} a={D3} b={E3} r={40} at={0} tone="mint" showLabel={false} />

      <Label p={P(150, 360)} at={0} size={16} tone="coral">
        b
      </Label>
      <Label p={P(450, 380)} at={0} size={16} tone="coral">
        b
      </Label>
      <Label p={P(392, 352)} at={0} size={16} tone="mint">
        c
      </Label>
      <Label p={P(692, 372)} at={0} size={16} tone="mint">
        c
      </Label>

      <AngleArc v={A3} a={B3} b={C3} r={52} at={1} tone="violet" label="a" />
      <AngleArc v={D3} a={E3} b={F3} r={52} at={1} tone="violet" label="a" />

      <Morph at={3} to="translate(-300px, -20px)" dur={1.15} opacity={0.9}>
        <Poly points={[D3, E3, F3]} tone="coral" w={2.2} fill="rgba(244,85,61,0.10)" />
      </Morph>

      <Label p={P(380, 60)} at={1} size={18} tone="violet" mono italic={false}>
        ∠A = 180° − b − c = ∠D
      </Label>
      <Label p={P(380, 492)} at={4} size={23} tone="coral">
        △ABC ≅ △DEF
      </Label>

      <Point p={A3} label="A" at={0} dx={-10} dy={-10} anchor="end" />
      <Point p={B3} label="B" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={C3} label="C" at={0} dx={6} dy={18} anchor="middle" />
      <Point p={D3} label="D" at={0} dx={-2} dy={-14} anchor="middle" />
      <Point p={E3} label="E" at={0} dx={-10} dy={16} anchor="middle" />
      <Point p={F3} label="F" at={0} dx={10} dy={14} />
    </>
  );
}

const asa: Scene = {
  id: "asa",
  title: "ASA & AAS",
  zh: "兩角及一邊",
  caption: "第三個角由內角和自動確定",
  steps: [
    {
      title: "給定條件",
      statement: "∠B = ∠E、∠C = ∠F，且夾邊 BC = EF。",
      note: "這是 ASA：兩角及其夾邊。",
    },
    {
      title: "第三個角也相等",
      statement: "由三角形內角和，∠A = 180° − ∠B − ∠C = 180° − ∠E − ∠F = ∠D。",
      reason: "∠ sum of Δ",
    },
    {
      title: "AAS 化為 ASA",
      statement: "若原本已知的是兩角及其中一角的對邊（AAS），先用內角和求出第三角，便同樣有「兩角及夾邊」。",
      reason: "AAS",
    },
    {
      title: "貼合",
      statement: "把 △DEF 平移，使 E 與 B、F 與 C 重合；因為三個角都相等，D 必與 A 重合。",
    },
    {
      title: "結論",
      statement: "兩角及其夾邊（或兩角及其中一角的對邊）分別相等，兩個三角形全等。",
      reason: "ASA / AAS",
    },
  ],
  Figure: ASA,
};

/* ------------------------------------------------------------------ 4. RHS */

const A4 = P(200, 180);
const C4 = P(200, 380);
const B4 = P(440, 380);
const D4 = P(490, 190);
const F4 = P(490, 390);
const E4 = P(730, 390);

function RHS() {
  return (
    <>
      <Poly points={[A4, B4, C4]} />
      <Poly points={[D4, E4, F4]} tone="muted" />

      <RA v={C4} a={A4} b={B4} at={0} size={15} tone="coral" />
      <RA v={F4} a={D4} b={E4} at={0} size={15} tone="coral" />

      <Ticks a={A4} b={B4} at={1} n={3} tone="violet" />
      <Ticks a={D4} b={E4} at={1} n={3} tone="violet" />
      <Ticks a={A4} b={C4} at={2} n={1} tone="blue" />
      <Ticks a={D4} b={F4} at={2} n={1} tone="blue" />

      <Morph at={3} to="translate(-290px, -10px)" dur={1.15} opacity={0.9}>
        <Poly points={[D4, E4, F4]} tone="coral" w={2.2} fill="rgba(244,85,61,0.10)" />
      </Morph>

      <Label p={P(380, 60)} at={1} size={18} tone="violet" mono italic={false}>
        AB = DE（斜邊 hypotenuse）
      </Label>
      <Label p={P(380, 492)} at={4} size={24} tone="coral">
        △ABC ≅ △DEF
      </Label>

      <Point p={A4} label="A" at={0} dx={-10} dy={-8} anchor="end" />
      <Point p={B4} label="B" at={0} dx={10} dy={14} />
      <Point p={C4} label="C" at={0} dx={-10} dy={14} anchor="end" />
      <Point p={D4} label="D" at={0} dx={-10} dy={-8} anchor="end" />
      <Point p={E4} label="E" at={0} dx={10} dy={14} />
      <Point p={F4} label="F" at={0} dx={-10} dy={14} anchor="end" />
    </>
  );
}

const rhs: Scene = {
  id: "rhs",
  title: "RHS",
  zh: "斜邊及一股",
  caption: "直角、斜邊、一股，足夠了",
  steps: [
    {
      title: "兩個直角三角形",
      statement: "∠C = ∠F = 90°（以直角記號標示）。",
    },
    {
      title: "斜邊相等",
      statement: "AB = DE，即兩個三角形的斜邊相等。",
    },
    {
      title: "一股相等",
      statement: "AC = DF，即其中一組直角邊（股）相等。",
      note: "RHS 只要求「斜邊 + 任一股」，另一股可由勾股定理推出。",
    },
    {
      title: "貼合",
      statement: "平移 △DEF 使 F 與 C 重合、D 與 A 重合；因 ∠C = 90°，E 必落在 CB 的延長射線上，而 EF = CB，故 E 與 B 重合。",
    },
    {
      title: "結論",
      statement: "斜邊及一股分別相等的兩個直角三角形全等。",
      reason: "RHS",
    },
  ],
  Figure: RHS,
};

/* ------------------------------------------------------------------ 5. SSA is not a test */

const A5 = P(180, 390);
const ANG = 35;
const AC = 250;
const CB = 190;
const C5: Pt = [A5[0] + AC * Math.cos(rad(ANG)), A5[1] - AC * Math.sin(rad(ANG))];
const HALF = Math.sqrt(CB * CB - (C5[1] - A5[1]) ** 2);
const B5 = P(C5[0] - HALF, 390);
const B6 = P(C5[0] + HALF, 390);
const BASE_END = P(720, 390);

function SSA() {
  return (
    <>
      <Seg a={A5} b={BASE_END} />
      <Seg a={A5} b={C5} />
      <Seg a={C5} b={B5} tone="blue" w={2.2} />
      <Seg a={C5} b={B6} tone="coral" w={2.2} />

      <Circle c={C5} r={CB} at={1} tone="amber" w={1.3} dash="5 6" opacity={0.9} />
      <Point p={B5} at={1} tone="blue" />
      <Point p={B6} at={1} tone="coral" />

      <AngleArc v={A5} a={P(A5[0] + 80, A5[1])} b={C5} r={54} at={0} tone="mint" label="a" double />

      <Ticks a={A5} b={C5} at={0} n={1} tone="ink" />
      <Ticks a={C5} b={B5} at={0} n={2} tone="blue" />
      <Ticks a={C5} b={B6} at={0} n={2} tone="coral" />

      <Label p={P(430, 80)} at={1} size={18} tone="ink">
        CB = CB′
      </Label>
      <Label p={P(430, 108)} at={2} size={14} mono italic={false} tone="ink">
        同一個 a、同一條 AC、同一條 CB
      </Label>
      <Label p={P(430, 134)} at={3} size={14} mono italic={false} tone="coral">
        但兩個三角形不全等
      </Label>

      <Point p={A5} label="A" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={C5} label="C" at={0} dx={10} dy={-10} />
      <Point p={B5} label="B" at={0} dx={-6} dy={20} anchor="middle" />
      <Point p={B6} label="B′" at={0} dx={8} dy={20} anchor="middle" />
    </>
  );
}

const ssa: Scene = {
  id: "ssa",
  title: "Why not SSA?",
  zh: "為何 SSA 不行",
  caption: "兩邊及非夾角，會出現兩個答案",
  steps: [
    {
      title: "給定 SSA",
      statement: "已知 ∠A = a、AC 及 CB，其中 CB 不是夾在 ∠A 兩邊之間的邊。",
      note: "這種「邊-邊-角」的組合稱為 SSA。",
    },
    {
      title: "以 C 為圓心作圓",
      statement: "以 C 為圓心、CB 為半徑作圓，圓與射線 AB 交於 B 和 B′ 兩點。",
      reason: "construction",
    },
    {
      title: "兩個都符合條件",
      statement: "△ABC 與 △AB′C 都有相同的 ∠A、相同的 AC、相同的 CB（CB = CB′），但形狀明顯不同。",
    },
    {
      title: "結論",
      statement: "SSA 不能保證全等，所以不在五個判定條件之中。",
      note: "若角是兩邊的夾角（SAS），圓與射線只會有一個交點，就不會出現這個問題。",
    },
  ],
  Figure: SSA,
};

export const congruentScenes: Scene[] = [sss, sas, asa, rhs, ssa];
