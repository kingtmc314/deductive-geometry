import { P, add, footOfPerp, intersect, mid, mul, perp, unit, type Pt } from "@/lib/geo";
import type { Scene } from "@/lib/scenes";
import {
  AngleArc,
  Aux,
  Circle,
  Label,
  Point,
  Poly,
  RA,
  Seg,
  Ticks,
} from "@/components/geo/primitives";

const A = P(380, 110);
const B = P(160, 420);
const C = P(620, 420);
const D = mid(B, C);
const E = mid(A, C);
const F = mid(A, B);

const G = P(386.67, 316.67);
const O = P(390, 350.16);
const R = 240.37;
const I = P(384.04, 304.27);
const IR = 115.73;
const H = P(380, 249.68);

const VIEWBOX = "0 0 760 620";

function bisector(a: Pt, b: Pt, len = 320): [Pt, Pt] {
  const m = mid(a, b);
  const n = perp(unit(a, b));
  return [add(m, mul(n, len)), add(m, mul(n, -len))];
}

/* ------------------------------------------------------------------ centroid */

function Centroid() {
  return (
    <>
      <Poly points={[A, B, C]} />
      <Ticks a={B} b={D} at={0} n={1} size={6} />
      <Ticks a={D} b={C} at={0} n={1} size={6} />
      <Ticks a={C} b={E} at={0} n={2} size={6} />
      <Ticks a={E} b={A} at={0} n={2} size={6} />
      <Ticks a={A} b={F} at={0} n={3} size={6} />
      <Ticks a={F} b={B} at={0} n={3} size={6} />

      <Seg a={A} b={D} at={1} tone="blue" w={2.2} />
      <Seg a={B} b={E} at={2} tone="blue" w={2.2} />
      <Seg a={C} b={F} at={3} tone="blue" w={2.2} />

      <Point p={G} at={4} tone="coral" r={5} pulse label="G" dx={16} dy={8} />

      <Ticks a={A} b={G} at={5} n={2} tone="coral" size={8} />
      <Ticks a={G} b={D} at={5} n={1} tone="coral" size={8} />
      <Label p={P(360, 214)} at={5} size={15} mono italic={false} tone="coral">
        2
      </Label>
      <Label p={P(404, 372)} at={5} size={15} mono italic={false} tone="coral">
        1
      </Label>
      <Label p={P(380, 596)} at={5} size={21} tone="ink">
        AG : GD = 2 : 1
      </Label>

      <Point p={A} label="A" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={B} label="B" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={C} label="C" at={0} dx={12} dy={8} />
      <Point p={D} label="D" at={0} dx={0} dy={20} anchor="middle" />
      <Point p={E} label="E" at={0} dx={14} dy={-2} />
      <Point p={F} label="F" at={0} dx={-14} dy={-2} anchor="end" />
    </>
  );
}

const centroid: Scene = {
  id: "centroid",
  title: "Centroid",
  zh: "重心",
  caption: "三條中線交於一點，把中線分成 2 : 1",
  viewBox: VIEWBOX,
  steps: [
    {
      title: "三邊中點",
      statement: "D、E、F 分別是 BC、CA、AB 的中點，以刻度標示每一對相等的半邊。",
    },
    {
      title: "第一條中線",
      statement: "連接 A 與 D，得中線 AD。",
      note: "中線由頂點連到對邊的中點。",
    },
    { title: "第二條中線", statement: "連接 B 與 E，得中線 BE。" },
    { title: "第三條中線", statement: "連接 C 與 F，得中線 CF。" },
    {
      title: "三線共點",
      statement: "三條中線交於一點 G，稱為三角形的重心（centroid）。",
      reason: "centroid",
    },
    {
      title: "2 : 1 的比例",
      statement: "重心把每條中線分成 2 : 1：AG : GD = BG : GE = CG : GF = 2 : 1。",
      reason: "prop. of centroid",
      note: "換句話說，由頂點到重心的長度是整條中線的 2/3。",
    },
  ],
  Figure: Centroid,
};

/* ------------------------------------------------------------------ circumcentre */

const PB_BC = bisector(B, C, 250);
const PB_AC = bisector(A, C, 320);
const PB_AB = bisector(A, B, 320);

function Circumcentre() {
  return (
    <>
      <Poly points={[A, B, C]} />
      <Ticks a={B} b={D} at={0} n={1} size={6} />
      <Ticks a={D} b={C} at={0} n={1} size={6} />
      <Ticks a={C} b={E} at={0} n={2} size={6} />
      <Ticks a={E} b={A} at={0} n={2} size={6} />
      <Ticks a={A} b={F} at={0} n={3} size={6} />
      <Ticks a={F} b={B} at={0} n={3} size={6} />

      <Aux a={PB_BC[0]} b={PB_BC[1]} at={1} tone="amber" w={2.2} extend={0} />
      <RA v={D} a={C} b={PB_BC[0]} at={1} tone="amber" size={11} />
      <Aux a={PB_AC[0]} b={PB_AC[1]} at={2} tone="amber" w={2.2} extend={0} />
      <RA v={E} a={C} b={PB_AC[0]} at={2} tone="amber" size={11} />
      <Aux a={PB_AB[0]} b={PB_AB[1]} at={3} tone="amber" w={2.2} extend={0} />
      <RA v={F} a={A} b={PB_AB[0]} at={3} tone="amber" size={11} />

      <Point p={O} at={4} tone="coral" r={5} pulse label="O" dx={16} dy={10} />
      <Circle c={O} r={R} at={5} tone="blue" w={1.8} />
      <Seg a={O} b={A} at={5} tone="coral" w={1.6} dash="6 5" />
      <Seg a={O} b={B} at={5} tone="coral" w={1.6} dash="6 5" />
      <Seg a={O} b={C} at={5} tone="coral" w={1.6} dash="6 5" />
      <Label p={P(380, 596)} at={5} size={20} tone="ink">
        OA = OB = OC
      </Label>

      <Point p={A} label="A" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={B} label="B" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={C} label="C" at={0} dx={12} dy={8} />
      <Point p={D} label="D" at={0} dx={0} dy={20} anchor="middle" />
      <Point p={E} label="E" at={0} dx={14} dy={-2} />
      <Point p={F} label="F" at={0} dx={-14} dy={-2} anchor="end" />
    </>
  );
}

const circumcentre: Scene = {
  id: "circumcentre",
  title: "Circumcentre",
  zh: "外心",
  caption: "三條垂直平分線交於一點，到三頂點等距",
  viewBox: VIEWBOX,
  steps: [
    {
      title: "三邊中點",
      statement: "D、E、F 分別是 BC、CA、AB 的中點。",
    },
    {
      title: "BC 的垂直平分線",
      statement: "過 D 作 BC 的垂直平分線（粗虛線）。",
      reason: "construction",
      note: "垂直平分線上的任一點，到 B 與 C 的距離相等。",
    },
    {
      title: "CA 的垂直平分線",
      statement: "過 E 作 CA 的垂直平分線。",
      reason: "construction",
    },
    {
      title: "AB 的垂直平分線",
      statement: "過 F 作 AB 的垂直平分線。",
      reason: "construction",
    },
    {
      title: "三線共點",
      statement: "三條垂直平分線交於一點 O，稱為外心（circumcentre）。",
      reason: "circumcentre",
    },
    {
      title: "外接圓",
      statement: "因為 O 在每條垂直平分線上，OA = OB = OC；以 O 為圓心、OA 為半徑作圓，必過三個頂點。",
      reason: "⊥ bisector: equidistant",
      note: "這個圓稱為外接圓（circumcircle）；鈍角三角形的外心會落在三角形外。",
    },
  ],
  Figure: Circumcentre,
};

/* ------------------------------------------------------------------ incentre */

const FOOT_A = intersect(A, I, B, C);
const FOOT_B = intersect(B, I, A, C);
const FOOT_C = intersect(C, I, A, B);
const P_BC = footOfPerp(I, B, C);
const P_CA = footOfPerp(I, C, A);
const P_AB = footOfPerp(I, A, B);

function Incentre() {
  return (
    <>
      <Poly points={[A, B, C]} />

      <Seg a={A} b={FOOT_A} at={1} tone="blue" w={2} />
      <Seg a={B} b={FOOT_B} at={2} tone="blue" w={2} />
      <Seg a={C} b={FOOT_C} at={3} tone="blue" w={2} />

      <AngleArc v={A} a={B} b={I} r={54} at={1} tone="coral" showLabel={false} />
      <AngleArc v={A} a={I} b={C} r={54} at={1} tone="coral" showLabel={false} />
      <AngleArc v={B} a={A} b={I} r={46} at={2} tone="mint" showLabel={false} />
      <AngleArc v={B} a={I} b={C} r={46} at={2} tone="mint" showLabel={false} />
      <AngleArc v={C} a={A} b={I} r={46} at={3} tone="violet" showLabel={false} />
      <AngleArc v={C} a={I} b={B} r={46} at={3} tone="violet" showLabel={false} />

      <Point p={I} at={4} tone="coral" r={5} pulse label="I" dx={14} dy={-10} />

      <Seg a={I} b={P_BC} at={5} tone="amber" w={1.8} dash="7 5" />
      <Seg a={I} b={P_CA} at={5} tone="amber" w={1.8} dash="7 5" />
      <Seg a={I} b={P_AB} at={5} tone="amber" w={1.8} dash="7 5" />
      <RA v={P_BC} a={B} b={I} at={5} tone="amber" size={10} />
      <RA v={P_CA} a={C} b={I} at={5} tone="amber" size={10} />
      <RA v={P_AB} a={A} b={I} at={5} tone="amber" size={10} />
      <Ticks a={I} b={P_BC} at={5} n={1} tone="mint" size={7} />
      <Ticks a={I} b={P_CA} at={5} n={1} tone="mint" size={7} />
      <Ticks a={I} b={P_AB} at={5} n={1} tone="mint" size={7} />

      <Circle c={I} r={IR} at={6} tone="blue" w={1.8} />
      <Label p={P(380, 596)} at={6} size={20} tone="ink">
        distance to AB = BC = CA
      </Label>
      <Point p={P_BC} label="P" at={5} dx={0} dy={18} anchor="middle" r={2.6} tone="amber" />
      <Point p={P_CA} label="Q" at={5} dx={12} dy={0} r={2.6} tone="amber" />
      <Point p={P_AB} label="R" at={5} dx={-12} dy={0} anchor="end" r={2.6} tone="amber" />

      <Point p={A} label="A" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={B} label="B" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={C} label="C" at={0} dx={12} dy={8} />
    </>
  );
}

const incentre: Scene = {
  id: "incentre",
  title: "Incentre",
  zh: "內心",
  caption: "三條角平分線交於一點，到三邊等距",
  viewBox: VIEWBOX,
  steps: [
    {
      title: "給定三角形",
      statement: "在 △ABC 中，作三個內角的角平分線。",
    },
    {
      title: "∠A 的角平分線",
      statement: "把 ∠A 平分成兩個相等的角（以相同圓弧標示）。",
      reason: "construction",
      note: "角平分線上的任一點，到角的兩邊距離相等。",
    },
    {
      title: "∠B 的角平分線",
      statement: "同樣平分 ∠B。",
      reason: "construction",
    },
    {
      title: "∠C 的角平分線",
      statement: "同樣平分 ∠C。",
      reason: "construction",
    },
    {
      title: "三線共點",
      statement: "三條角平分線交於一點 I，稱為內心（incentre）。",
      reason: "incentre",
    },
    {
      title: "到三邊等距",
      statement: "由 I 向三邊作垂線，垂足分別為 P、Q、R；因為 I 在角平分線上，IP = IQ = IR。",
      reason: "∠ bisector: equidistant",
    },
    {
      title: "內切圓",
      statement: "以 I 為圓心、IP 為半徑作圓，圓與三邊相切，稱為內切圓（incircle）。",
      reason: "incircle",
    },
  ],
  Figure: Incentre,
};

/* ------------------------------------------------------------------ orthocentre */

const ALT_B = intersect(B, add(B, perp(unit(A, C))), A, C);
const ALT_C = intersect(C, add(C, perp(unit(A, B))), A, B);
const ALT_A = P(A[0], 420);

function Orthocentre() {
  return (
    <>
      <Poly points={[A, B, C]} />

      <Seg a={A} b={ALT_A} at={1} tone="blue" w={2} />
      <RA v={ALT_A} a={C} b={A} at={1} tone="blue" size={11} />
      <Seg a={B} b={ALT_B} at={2} tone="blue" w={2} />
      <RA v={ALT_B} a={C} b={B} at={2} tone="blue" size={11} />
      <Seg a={C} b={ALT_C} at={3} tone="blue" w={2} />
      <RA v={ALT_C} a={A} b={C} at={3} tone="blue" size={11} />

      <Point p={H} at={4} tone="coral" r={5} pulse label="H" dx={-16} dy={-6} anchor="end" />
      <Point p={ALT_A} label="D" at={1} dx={0} dy={18} anchor="middle" r={2.8} tone="blue" />
      <Point p={ALT_B} label="E" at={2} dx={12} dy={-4} r={2.8} tone="blue" />
      <Point p={ALT_C} label="F" at={3} dx={-12} dy={-4} anchor="end" r={2.8} tone="blue" />
      <Label p={P(380, 596)} at={4} size={20} tone="ink">
        AD ⊥ BC, BE ⊥ CA, CF ⊥ AB
      </Label>

      <Point p={A} label="A" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={B} label="B" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={C} label="C" at={0} dx={12} dy={8} />
    </>
  );
}

const orthocentre: Scene = {
  id: "orthocentre",
  title: "Orthocentre",
  zh: "垂心",
  caption: "三條高交於一點",
  viewBox: VIEWBOX,
  steps: [
    {
      title: "給定三角形",
      statement: "在 △ABC 中，由每個頂點向對邊作垂線。",
    },
    {
      title: "由 A 作高",
      statement: "AD ⊥ BC，D 為垂足；AD 稱為由 A 作出的高（altitude）。",
      reason: "construction",
    },
    {
      title: "由 B 作高",
      statement: "BE ⊥ CA，E 為垂足。",
      reason: "construction",
    },
    {
      title: "由 C 作高",
      statement: "CF ⊥ AB，F 為垂足。",
      reason: "construction",
    },
    {
      title: "三線共點",
      statement: "三條高交於一點 H，稱為垂心（orthocentre）。",
      reason: "orthocentre",
      note: "鈍角三角形的垂心會落在三角形外；直角三角形的垂心就是直角頂點。",
    },
  ],
  Figure: Orthocentre,
};

/* ------------------------------------------------------------------ Euler line (extra) */

const dir = unit(H, O);
const E1 = add(H, mul(dir, -110));
const E2 = add(O, mul(dir, 120));

function EulerLine() {
  return (
    <>
      <Poly points={[A, B, C]} tone="muted" w={1.6} />

      <Seg a={E1} b={E2} at={1} tone="violet" w={2} dash="9 6" />
      <Point p={H} at={0} tone="coral" r={5} label="H" dx={-14} dy={-8} anchor="end" />
      <Point p={G} at={0} tone="mint" r={5} label="G" dx={16} dy={8} />
      <Point p={O} at={0} tone="blue" r={5} label="O" dx={16} dy={10} />

      <Ticks a={O} b={G} at={2} n={1} tone="violet" size={8} />
      <Ticks a={G} b={H} at={2} n={2} tone="violet" size={8} />
      <Label p={P(420, 344)} at={2} size={14} mono italic={false} tone="violet">
        1
      </Label>
      <Label p={P(366, 276)} at={2} size={14} mono italic={false} tone="violet">
        2
      </Label>
      <Label p={P(380, 596)} at={2} size={20} tone="violet">
        OG : GH = 1 : 2
      </Label>

      <Label p={P(60, 62)} at={3} size={12} mono italic={false} tone="amber">
        EXTRA · beyond DSE compulsory
      </Label>
    </>
  );
}

const euler: Scene = {
  id: "euler",
  title: "Euler line",
  zh: "歐拉線",
  caption: "外心、重心、垂心共線，比例 1 : 2",
  viewBox: VIEWBOX,
  steps: [
    {
      title: "同一個三角形",
      statement: "在同一個三角形上，標出外心 O、重心 G、垂心 H。",
      extra: true,
    },
    {
      title: "三點共線",
      statement: "O、G、H 三點共線，這條直線稱為歐拉線（Euler line）。",
      reason: "Euler line",
      extra: true,
    },
    {
      title: "固定比例",
      statement: "而且 OG : GH = 1 : 2，重心永遠把 O 與 H 的連線分成 1 : 2。",
      reason: "OG : GH = 1 : 2",
      extra: true,
      note: "等邊三角形是唯一例外：O、G、H 重合，歐拉線不唯一。",
    },
    {
      title: "課程標示",
      statement: "歐拉線不屬於 DSE 必修課程，此頁標示為額外知識，僅供延伸欣賞。",
      extra: true,
    },
  ],
  Figure: EulerLine,
};

export const centreScenes: Scene[] = [centroid, circumcentre, incentre, orthocentre, euler];
