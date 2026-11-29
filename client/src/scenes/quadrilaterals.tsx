import { P, mid } from "@/lib/geo";
import type { Scene } from "@/lib/scenes";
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

/* ------------------------------------------------------------------ 1. rectangle */

const A = P(160, 140);
const B = P(600, 140);
const C = P(600, 400);
const D = P(160, 400);
const M = mid(A, C);

function Rectangle() {
  return (
    <>
      <Poly points={[A, B, C, D]} />
      <RA v={A} a={B} b={D} at={0} size={14} tone="ink" />
      <RA v={B} a={A} b={C} at={0} size={14} tone="ink" />
      <RA v={C} a={B} b={D} at={0} size={14} tone="ink" />
      <RA v={D} a={A} b={C} at={0} size={14} tone="ink" />

      <Seg a={A} b={C} at={1} tone="violet" w={2} />
      <Seg a={B} b={D} at={1} tone="violet" w={2} />
      <Point p={M} at={1} tone="coral" r={4} label="M" dx={12} dy={-10} />

      <Ticks a={A} b={B} at={2} n={1} tone="blue" />
      <Ticks a={D} b={C} at={2} n={1} tone="blue" />
      <AngleArc v={B} a={A} b={C} r={40} at={3} tone="coral" label="90°" labelR={64} />
      <AngleArc v={C} a={B} b={D} r={40} at={3} tone="coral" label="90°" labelR={64} />

      <Ticks a={A} b={M} at={5} n={1} tone="mint" size={8} />
      <Ticks a={M} b={C} at={5} n={1} tone="mint" size={8} />
      <Ticks a={B} b={M} at={5} n={1} tone="mint" size={8} />
      <Ticks a={M} b={D} at={5} n={1} tone="mint" size={8} />

      <Label p={P(380, 462)} at={4} size={21} tone="coral">
        △ABC ≅ △DCB
      </Label>
      <Label p={P(380, 492)} at={5} size={17} mono italic={false} tone="ink">
        AC = BD, AM = MC = BM = MD
      </Label>

      <Point p={A} label="A" at={0} dx={-10} dy={-8} anchor="end" />
      <Point p={B} label="B" at={0} dx={10} dy={-8} />
      <Point p={C} label="C" at={0} dx={10} dy={12} />
      <Point p={D} label="D" at={0} dx={-10} dy={12} anchor="end" />
    </>
  );
}

const rectangle: Scene = {
  id: "rectangle",
  title: "Rectangle",
  zh: "矩形",
  caption: "四個直角，對角線相等且互相平分",
  steps: [
    {
      title: "給定矩形",
      statement: "ABCD 是矩形：四個角都是直角，且兩組對邊平行。",
      note: "矩形是特殊的平行四邊形，所以它擁有平行四邊形的全部性質。",
    },
    {
      title: "兩條對角線",
      statement: "連接 AC 與 BD，交於 M。",
      reason: "construction",
    },
    {
      title: "一組對邊相等",
      statement: "AB = DC，因為矩形的對邊相等。",
      reason: "opp. sides of //gram",
    },
    {
      title: "一對直角",
      statement: "∠ABC = ∠DCB = 90°，因為矩形的四個角都是直角。",
      reason: "prop. of rectangle",
    },
    {
      title: "全等",
      statement: "在 △ABC 與 △DCB 中：AB = DC、∠ABC = ∠DCB、BC = CB，所以兩三角形全等。",
      reason: "SAS",
    },
    {
      title: "對角線相等",
      statement: "由全等，AC = DB；又平行四邊形的對角線互相平分，所以 AM = MC = BM = MD。",
      reason: "diag. of rectangle",
      note: "反過來，對角線相等的平行四邊形就是矩形。",
    },
  ],
  Figure: Rectangle,
};

/* ------------------------------------------------------------------ 2. rhombus */

const A2 = P(380, 110);
const B2 = P(180, 300);
const C2 = P(380, 490);
const D2 = P(580, 300);
const M2 = P(380, 300);

function Rhombus() {
  return (
    <>
      <Poly points={[A2, B2, C2, D2]} />
      <Ticks a={A2} b={B2} at={0} n={1} tone="blue" />
      <Ticks a={B2} b={C2} at={0} n={1} tone="blue" />
      <Ticks a={C2} b={D2} at={0} n={1} tone="blue" />
      <Ticks a={D2} b={A2} at={0} n={1} tone="blue" />
      <Par a={A2} b={B2} at={0} n={1} />
      <Par a={D2} b={C2} at={0} n={1} />

      <Seg a={A2} b={C2} at={1} tone="violet" w={2} />
      <Seg a={B2} b={D2} at={1} tone="violet" w={2} />
      <Point p={M2} at={1} tone="coral" r={4} label="M" dx={12} dy={-10} />

      <AngleArc v={A2} a={B2} b={M2} r={58} at={2} tone="coral" showLabel={false} />
      <AngleArc v={A2} a={M2} b={D2} r={58} at={2} tone="coral" showLabel={false} />

      <RA v={M2} a={A2} b={B2} at={4} size={13} tone="amber" />
      <Ticks a={B2} b={M2} at={4} n={1} tone="amber" size={8} />
      <Ticks a={M2} b={D2} at={4} n={1} tone="amber" size={8} />

      <Label p={P(380, 536)} at={3} size={17} mono italic={false} tone="coral">
        ∠BAM = ∠MAD
      </Label>
      <Label p={P(380, 566)} at={5} size={17} mono italic={false} tone="ink">
        AC ⊥ BD, BM = MD
      </Label>

      <Point p={A2} label="A" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={B2} label="B" at={0} dx={-12} dy={-4} anchor="end" />
      <Point p={C2} label="C" at={0} dx={0} dy={20} anchor="middle" />
      <Point p={D2} label="D" at={0} dx={12} dy={-4} />
    </>
  );
}

const rhombus: Scene = {
  id: "rhombus",
  title: "Rhombus",
  zh: "菱形",
  caption: "四邊相等，對角線垂直且平分對角",
  viewBox: "0 0 760 600",
  steps: [
    {
      title: "給定菱形",
      statement: "ABCD 是菱形：四條邊都相等（相同刻度），所以它也是平行四邊形。",
      note: "菱形 = 四邊相等的平行四邊形。",
    },
    {
      title: "兩條對角線",
      statement: "連接 AC 與 BD，交於 M。",
      reason: "construction",
    },
    {
      title: "SSS 全等",
      statement: "△ABC ≅ △ADC（SSS：AB = AD、BC = DC、AC 共用），所以 ∠BAC = ∠DAC，即 AC 平分 ∠A。",
      reason: "SSS",
      note: "由對應角相等，AC 亦平分 ∠C。",
    },
    {
      title: "另一條對角線",
      statement: "同理，△ABD ≅ △CBD（SSS：AB = CB、AD = CD、BD 共用），所以 BD 平分 ∠B 與 ∠D。",
      reason: "corr. ∠s, ≅Δs",
      note: "這裡用了兩次 SSS 全等：△ABC ≅ △ADC 與 △ABD ≅ △CBD。",
    },
    {
      title: "垂直與平分",
      statement: "在等腰 △ABD 中，AB = AD，而 AM 是頂角的平分線，所以 AM ⊥ BD 且 BM = MD。",
      reason: "prop. of isos. Δ",
    },
    {
      title: "結論",
      statement: "菱形的對角線互相垂直，並且平分一組對角。",
      reason: "diag. of rhombus",
    },
  ],
  Figure: Rhombus,
};

/* ------------------------------------------------------------------ 3. kite */

const A3 = P(380, 100);
const B3 = P(200, 280);
const C3 = P(380, 430);
const D3 = P(560, 280);
const M3 = P(380, 280);

function Kite() {
  return (
    <>
      <Poly points={[A3, B3, C3, D3]} />
      <Ticks a={A3} b={B3} at={0} n={1} tone="blue" />
      <Ticks a={D3} b={A3} at={0} n={1} tone="blue" />
      <Ticks a={B3} b={C3} at={0} n={2} tone="coral" />
      <Ticks a={C3} b={D3} at={0} n={2} tone="coral" />

      <Seg a={A3} b={C3} at={1} tone="violet" w={2} />
      <Seg a={B3} b={D3} at={2} tone="violet" w={2} />
      <Point p={M3} at={2} tone="coral" r={4} label="M" dx={12} dy={-10} />

      <AngleArc v={A3} a={B3} b={M3} r={54} at={3} tone="coral" showLabel={false} />
      <AngleArc v={A3} a={M3} b={D3} r={54} at={3} tone="coral" showLabel={false} />

      <RA v={M3} a={A3} b={B3} at={4} size={13} tone="amber" />
      <Ticks a={B3} b={M3} at={4} n={1} tone="amber" size={8} />
      <Ticks a={M3} b={D3} at={4} n={1} tone="amber" size={8} />

      <Label p={P(380, 486)} at={4} size={17} mono italic={false} tone="amber">
        AC ⊥ BD, BM = MD
      </Label>
      <Label p={P(380, 516)} at={5} size={17} mono italic={false} tone="ink">
        AC bisects ∠A and ∠C
      </Label>

      <Point p={A3} label="A" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={B3} label="B" at={0} dx={-12} dy={-4} anchor="end" />
      <Point p={C3} label="C" at={0} dx={0} dy={20} anchor="middle" />
      <Point p={D3} label="D" at={0} dx={12} dy={-4} />
    </>
  );
}

const kite: Scene = {
  id: "kite",
  title: "Kite",
  zh: "箏形",
  caption: "兩對鄰邊相等，對角線一高一低",
  viewBox: "0 0 760 560",
  steps: [
    {
      title: "給定箏形",
      statement: "ABCD 中，AB = AD（單刻度），CB = CD（雙刻度）。",
      note: "箏形有兩對相鄰的邊分別相等，但四邊不一定相等。",
    },
    {
      title: "對稱軸",
      statement: "連接 AC，它是箏形的對稱軸。",
      reason: "construction",
    },
    {
      title: "另一條對角線",
      statement: "連接 BD，與 AC 交於 M。",
      reason: "construction",
    },
    {
      title: "SSS 全等",
      statement: "△ABC ≅ △ADC（AB = AD、BC = DC、AC 共用），所以 ∠BAC = ∠DAC。",
      reason: "SSS",
    },
    {
      title: "垂直平分",
      statement: "在等腰 △ABD 中，AB = AD 且 AM 平分頂角，所以 AM ⊥ BD 且 BM = MD。",
      reason: "prop. of isos. Δ",
    },
    {
      title: "結論",
      statement: "箏形的對角線互相垂直，其中一條對角線平分另一條，並平分一組對角。",
      reason: "diag. of kite",
    },
  ],
  Figure: Kite,
};

export const quadrilateralScenes: Scene[] = [rectangle, rhombus, kite];
