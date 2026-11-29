import { P, arcPath, mid, type Pt } from "@/lib/geo";
import type { Scene, SceneValues } from "@/lib/scenes";
import { DragPoint } from "@/components/geo/DragPoint";
import {
  AngleArc,
  Arc,
  Aux,
  Label,
  Morph,
  Par,
  Point,
  Poly,
  RA,
  Seg,
  Ticks,
} from "@/components/geo/primitives";

/* ------------------------------------------------------------------ 1. angle sum */

const ASUM_A = P(250, 400);
const ASUM_B = P(600, 400);
const clampN = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

function angleAt(v: Pt, p: Pt, q: Pt): number {
  const a1 = Math.atan2(p[1] - v[1], p[0] - v[0]);
  const a2 = Math.atan2(q[1] - v[1], q[0] - v[0]);
  let d = (Math.abs(a1 - a2) * 180) / Math.PI;
  if (d > 180) d = 360 - d;
  return d;
}

function AngleSum({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const cx = clampN(values?.cx ?? 430, 300, 550);
  const cy = clampN(values?.cy ?? 150, 90, 340);
  const C: Pt = [cx, cy];
  const a = Math.round(angleAt(ASUM_A, ASUM_B, C));
  const b = Math.round(angleAt(ASUM_B, ASUM_A, C));
  const c = 180 - a - b;
  const D: Pt = [Math.max(20, cx - 220), cy];
  const E: Pt = [Math.min(740, cx + 220), cy];
  const r = Math.min(86, Math.max(42, (400 - cy) * 0.6));
  return (
    <>
      <Poly points={[ASUM_A, ASUM_B, C]} />
      <Par a={D} b={[D[0] + 56, cy]} at={2} n={1} tone="amber" />
      <Par a={ASUM_A} b={[ASUM_A[0] + 56, 400]} at={2} n={1} tone="ink" />
      <AngleArc v={ASUM_A} a={ASUM_B} b={C} r={50} at={1} tone="coral" label="a" />
      <AngleArc v={ASUM_B} a={ASUM_A} b={C} r={50} at={1} tone="blue" label="b" />
      <AngleArc v={C} a={ASUM_A} b={ASUM_B} r={50} at={1} tone="mint" label="c" />
      <Aux a={D} b={E} at={2} tone="amber" label="DE // AB" labelAt={0.16} labelDy={-12} />
      <AngleArc v={C} a={D} b={ASUM_A} r={r * 0.66} at={3} tone="coral" label="a" />
      <AngleArc v={C} a={ASUM_B} b={E} r={r * 0.66} at={4} tone="blue" label="b" />
      <Arc d={arcPath(C, r, 180, 180)} at={5} tone="mint" w={1.5} />
      <Label p={P(380, 486)} at={5} size={24} tone="ink">
        {`${a}° + ${b}° + ${c}° = 180°`}
      </Label>
      <Label p={P(cx + 22, cy - 2)} at={0} size={10} mono tone="ink" anchor="start">
        拖動
      </Label>
      <Point p={ASUM_A} label="A" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={ASUM_B} label="B" at={0} dx={12} dy={8} />
      <Point p={D} label="D" at={2} dx={-10} dy={-8} anchor="end" />
      <Point p={E} label="E" at={2} dx={10} dy={-8} />
      <DragPoint
        p={C}
        label="C"
        dy={-18}
        onDrag={(x, y) => onChange?.({ cx: clampN(x, 300, 550), cy: clampN(y, 90, 340) })}
      />
    </>
  );
}

const angleSum: Scene = {
  id: "angle-sum",
  title: "Angle sum of a triangle",
  zh: "三角形內角和",
  caption: "把三個角搬到同一條直線上",
  params: [
    { id: "cx", label: "C 的 x", min: 300, max: 550, value: 430, hidden: true },
    { id: "cy", label: "C 的 y", min: 90, max: 340, value: 150, hidden: true },
  ],
  steps: [
    {
      title: "給定三角形",
      statement: "在 △ABC 中，三個內角分別記為 a、b、c。拖動頂點 C，三隻角會即時改變。",
    },
    {
      title: "標示三個內角",
      statement: (v) => {
        const cx = clampN(v.cx ?? 430, 300, 550);
        const cy = clampN(v.cy ?? 150, 90, 340);
        const C: Pt = [cx, cy];
        const a = Math.round(angleAt(ASUM_A, ASUM_B, C));
        const b = Math.round(angleAt(ASUM_B, ASUM_A, C));
        return `∠A = a = ${a}°，∠B = b = ${b}°，∠C = c = ${180 - a - b}°。`;
      },
      note: "無論怎樣拖，a + b + c 都保持 180°。",
    },
    {
      title: "作輔助線",
      statement: "過 C 作直線 DE 平行於 AB（粗虛線為輔助線）。",
      reason: "construction",
      note: "這是整個證明的關鍵：把「三角形內」的角搬到「一條直線」上。",
    },
    {
      title: "搬第一個角",
      statement: (v) => {
        const C: Pt = [clampN(v.cx ?? 430, 300, 550), clampN(v.cy ?? 150, 90, 340)];
        return `∠DCA = a = ${Math.round(angleAt(ASUM_A, ASUM_B, C))}°，因為 DE // AB，而 CA 是截線，兩角為內錯角。`;
      },
      reason: "alt. ∠s, DE // AB",
    },
    {
      title: "搬第二個角",
      statement: (v) => {
        const C: Pt = [clampN(v.cx ?? 430, 300, 550), clampN(v.cy ?? 150, 90, 340)];
        return `∠BCE = b = ${Math.round(angleAt(ASUM_B, ASUM_A, C))}°，同理，CB 為截線，兩角為內錯角。`;
      },
      reason: "alt. ∠s, DE // AB",
    },
    {
      title: "合成平角",
      statement: (v) => {
        const C: Pt = [clampN(v.cx ?? 430, 300, 550), clampN(v.cy ?? 150, 90, 340)];
        const a = Math.round(angleAt(ASUM_A, ASUM_B, C));
        const b = Math.round(angleAt(ASUM_B, ASUM_A, C));
        return `在 C 點，∠DCA + ∠ACB + ∠BCE = ${a}° + ${180 - a - b}° + ${b}° = 180°。`;
      },
      reason: "adj. ∠s on st. line",
      note: "∠ sum of Δ：三角形內角和等於 180°。",
    },
  ],
  Figure: AngleSum,
};
/* ------------------------------------------------------------------ 2. exterior angle */

const A2 = P(220, 380);
const B2 = P(560, 380);
const C2 = P(400, 150);
const D2 = P(690, 380);

function ExteriorAngle() {
  return (
    <>
      <Poly points={[A2, B2, C2]} />
      <Seg a={B2} b={D2} at={1} />

      <AngleArc v={B2} a={C2} b={D2} r={62} at={1} tone="coral" label="x" />
      <AngleArc v={A2} a={B2} b={C2} r={48} at={2} tone="blue" label="a" />
      <AngleArc v={C2} a={A2} b={B2} r={48} at={2} tone="mint" label="c" />
      <AngleArc v={B2} a={A2} b={C2} r={40} at={3} tone="violet" label="180°−x" labelR={62} />

      <Label p={P(52, 62)} at={3} size={13} anchor="start" mono italic={false} tone="violet">
        ∠ABC = 180° − x
      </Label>
      <Label p={P(52, 88)} at={4} size={13} anchor="start" mono italic={false} tone="ink">
        a + c + (180° − x) = 180°
      </Label>
      <Label p={P(380, 482)} at={5} size={25} tone="coral">
        x = a + c
      </Label>

      <Point p={A2} label="A" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={B2} label="B" at={0} dx={-6} dy={20} anchor="middle" />
      <Point p={C2} label="C" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={D2} label="D" at={1} dx={12} dy={8} />
    </>
  );
}

const exteriorAngle: Scene = {
  id: "exterior-angle",
  title: "Exterior angle of a triangle",
  zh: "三角形外角",
  caption: "外角等於兩個內對角之和",
  steps: [
    {
      title: "給定三角形",
      statement: "在 △ABC 中，把邊 AB 延長至 D，形成外角 ∠CBD。",
    },
    {
      title: "標示外角",
      statement: "設外角 ∠CBD = x。",
      note: "外角是三角形一邊與另一邊延長線所夾的角。",
    },
    {
      title: "兩個內對角",
      statement: "設 ∠A = a、∠C = c，它們是與外角相對的兩個內角。",
    },
    {
      title: "直線上的鄰角",
      statement: "A、B、D 成一直線，所以 ∠ABC = 180° − x。",
      reason: "adj. ∠s on st. line",
    },
    {
      title: "三角形內角和",
      statement: "在 △ABC 中：a + c + (180° − x) = 180°。",
      reason: "∠ sum of Δ",
    },
    {
      title: "化簡",
      statement: "兩邊消去 180°，移項得 x = a + c。外角等於兩個內對角之和。",
      reason: "ext. ∠ of Δ",
    },
  ],
  Figure: ExteriorAngle,
};

/* ------------------------------------------------------------------ 3. isosceles */

const A3 = P(380, 120);
const B3 = P(230, 400);
const C3 = P(530, 400);
const D3 = mid(B3, C3);

function Isosceles() {
  return (
    <>
      <Poly points={[A3, B3, C3]} />
      <Ticks a={A3} b={B3} at={0} n={1} tone="blue" />
      <Ticks a={A3} b={C3} at={0} n={1} tone="blue" />

      <Aux a={A3} b={D3} at={1} tone="amber" extend={6} w={2.6} />
      <RA v={D3} a={A3} b={C3} at={1} tone="amber" />
      <Ticks a={B3} b={D3} at={2} n={2} tone="amber" size={6} />
      <Ticks a={D3} b={C3} at={2} n={2} tone="amber" size={6} />

      <Morph at={3} from="scaleX(1)" to="scaleX(-1)" origin={`${D3[0]}px 0px`} dur={1.2} opacity={0.55}>
        <Poly points={[A3, B3, D3]} tone="coral" w={1.6} fill="rgba(244,85,61,0.12)" />
      </Morph>
      <Label p={P(D3[0] + 16, 300)} at={3} size={11} mono italic={false} tone="coral">
        對摺 fold
      </Label>

      <AngleArc v={B3} a={A3} b={C3} r={44} at={3} tone="mint" label="b" double />
      <AngleArc v={C3} a={A3} b={B3} r={44} at={3} tone="mint" label="b" double />

      <Label p={P(380, 478)} at={4} size={24} tone="ink">
        ∠B = ∠C
      </Label>

      <Point p={A3} label="A" at={0} dx={0} dy={-16} anchor="middle" />
      <Point p={B3} label="B" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={C3} label="C" at={0} dx={12} dy={8} />
      <Point p={D3} label="D" at={1} dx={0} dy={20} anchor="middle" />
    </>
  );
}

const isosceles: Scene = {
  id: "isosceles",
  title: "Base angles of an isosceles triangle",
  zh: "等腰三角形底角",
  caption: "沿 AD 對摺，兩底角重合",
  steps: [
    {
      title: "給定等腰三角形",
      statement: "在 △ABC 中，AB = AC（以相同刻度標示）。",
      note: "等邊對等角：兩條等長的邊所對的角相等。",
    },
    {
      title: "作垂線 AD",
      statement: "由 A 作 AD ⊥ BC，垂足為 D。",
      reason: "construction",
      note: "AD 是頂角 A 到對邊 BC 的垂線。",
    },
    {
      title: "RHS 全等",
      statement: "在 △ABD 與 △ACD 中：AB = AC（已知）、AD 共用、∠ADB = ∠ADC = 90°，所以 △ABD ≅ △ACD（RHS）。",
      reason: "RHS",
      note: "由全等得 BD = DC，所以 D 是 BC 的中點。",
    },
    {
      title: "比較底角",
      statement: "由全等得 ∠B = ∠C（對應角相等）。沿 AD 對摺，兩底角亦完全重合。",
      reason: "corr. ∠s, ≅Δs",
    },
    {
      title: "結論",
      statement: "等腰三角形的兩個底角相等；反過來，若兩個角相等，則對邊相等。",
      reason: "sides opp. equal ∠s",
    },
  ],
  Figure: Isosceles,
};

export const triangleScenes: Scene[] = [angleSum, exteriorAngle, isosceles];
