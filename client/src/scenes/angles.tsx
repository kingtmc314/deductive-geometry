import { P, angleOf, arcPath, rad } from "@/lib/geo";
import type { Scene, SceneValues } from "@/lib/scenes";
import { DragPoint } from "@/components/geo/DragPoint";
import { AngleArc, Arc, Circle, Label, Point, Seg } from "@/components/geo/primitives";

const clampN = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const ray = (o: readonly [number, number], degrees: number, len: number): [number, number] => [
  o[0] + len * Math.cos(rad(degrees)),
  o[1] + len * Math.sin(rad(degrees)),
];

/* ------------------------------------------------------------------ 1. at a point */

const O1 = P(380, 300);

function AtAPoint({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const a = clampN(values?.a ?? 120, 40, 170);
  const b = clampN(values?.b ?? 130, 40, 170);
  const c = 360 - a - b;
  const A1 = ray(O1, 90, 214);
  const B1 = ray(O1, 90 - a, 214);
  const C1 = ray(O1, 90 - a - b, 214);
  return (
    <>
      <Seg a={O1} b={A1} />
      <Seg a={O1} b={B1} />
      <Seg a={O1} b={C1} />

      <AngleArc v={O1} a={A1} b={B1} r={64} at={1} tone="coral" label="a" />
      <AngleArc v={O1} a={B1} b={C1} r={64} at={2} tone="blue" label="b" />
      <AngleArc v={O1} a={C1} b={A1} r={64} at={3} tone="mint" label="c" />

      <Circle c={O1} r={96} at={4} tone="blue" w={1.3} dash="3 7" opacity={0.8} />
      <Label p={P(380, 42)} at={4} size={24} tone="ink" anchor="middle">
        {`${a}° + ${b}° + ${c}° = 360°`}
      </Label>

      <Label p={P(B1[0] + 30, B1[1] + 2)} at={0} size={10} mono tone="ink" anchor="start">
        拖動
      </Label>
      <Label p={P(C1[0] - 30, C1[1] + 2)} at={0} size={10} mono tone="ink" anchor="end">
        拖動
      </Label>
      <Point p={O1} label="O" at={0} dx={10} dy={16} />
      <Point p={A1} label="A" at={0} dx={0} dy={-14} anchor="middle" />
      <Point p={B1} label="B" at={0} dx={13} dy={6} />
      <Point p={C1} label="C" at={0} dx={-13} dy={6} anchor="end" />
      <DragPoint
        p={B1}
        label=""
        r={11}
        onDrag={(x, y) => onChange?.({ a: clampN(Math.round(90 - angleOf(O1, [x, y])), 40, 170) })}
      />
      <DragPoint
        p={C1}
        label=""
        r={11}
        onDrag={(x, y) =>
          onChange?.({ b: clampN(Math.round(90 - a - angleOf(O1, [x, y])), 40, 170) })
        }
      />
    </>
  );
}

const atAPoint: Scene = {
  id: "at-a-point",
  title: "Angles at a point",
  zh: "同頂角之和",
  caption: "三條射線把一周鋪滿",
  params: [
    { id: "a", label: "∠AOB", min: 40, max: 170, value: 120, unit: "°" },
    { id: "b", label: "∠BOC", min: 40, max: 170, value: 130, unit: "°" },
  ],
  steps: [
    {
      title: "給定圖形",
      statement: "三條射線 OA、OB、OC 由同一點 O 引出，把 O 點四周分成三個角。拖動 B 或 C 可改變角度。",
    },
    {
      title: "第一個角",
      statement: (v) => `設 ∠AOB = a = ${Math.round(v.a ?? 120)}°。`,
      note: "角的大小與射線長短無關，只取決於張開的程度。",
    },
    { title: "第二個角", statement: (v) => `設 ∠BOC = b = ${Math.round(v.b ?? 130)}°。` },
    {
      title: "第三個角",
      statement: (v) =>
        `設 ∠COA = c = ${360 - Math.round(v.a ?? 120) - Math.round(v.b ?? 130)}°。`,
    },
    {
      title: "鋪滿一周",
      statement: (v) => {
        const a = Math.round(v.a ?? 120);
        const b = Math.round(v.b ?? 130);
        return `三個角首尾相接，恰好鋪滿 O 點一周，所以 ${a}° + ${b}° + ${360 - a - b}° = 360°。`;
      },
      reason: "∠s at a pt.",
    },
  ],
  Figure: AtAPoint,
};

/* ------------------------------------------------------------------ 2. straight line */

const A2 = P(110, 330);
const O2 = P(380, 330);
const B2 = P(650, 330);

function StraightLine({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const a = Math.min(155, Math.max(25, values?.a ?? 115));
  const b = 180 - a;
  const L = 245;
  const C: [number, number] = [
    O2[0] - L * Math.cos((a * Math.PI) / 180),
    O2[1] - L * Math.sin((a * Math.PI) / 180),
  ];
  return (
    <>
      <Seg a={A2} b={B2} />
      <Seg a={O2} b={C} />
      <AngleArc v={O2} a={A2} b={C} r={62} at={1} tone="coral" label="a" />
      <AngleArc v={O2} a={C} b={B2} r={62} at={2} tone="blue" label="b" />
      <Arc d={arcPath(O2, 92, 180, 180)} at={3} tone="mint" w={1.5} />
      <Label p={P(380, 466)} at={3} size={22} tone="ink">
        {`${a}° + ${b}° = 180°`}
      </Label>
      <Label p={P(C[0] + 20, C[1] + 2)} at={0} size={10} mono tone="ink" anchor="start">
        拖動
      </Label>
      <Point p={A2} label="A" at={0} dx={-12} dy={6} anchor="end" />
      <Point p={B2} label="B" at={0} dx={12} dy={6} />
      <Point p={O2} label="O" at={0} dx={-4} dy={20} anchor="middle" />
      <DragPoint
        p={C}
        label="C"
        dy={-16}
        onDrag={(x, y) => {
          const theta = (Math.atan2(O2[1] - y, x - O2[0]) * 180) / Math.PI;
          onChange?.({ a: Math.min(155, Math.max(25, Math.round(180 - theta))) });
        }}
      />
    </>
  );
}

const straightLine: Scene = {
  id: "straight-line",
  title: "Adjacent angles on a line",
  zh: "直線上的鄰角",
  caption: "兩個鄰角合成一個平角",
  params: [{ id: "a", label: "∠AOC", min: 25, max: 155, value: 115, unit: "°" }],
  steps: [
    {
      title: "給定圖形",
      statement: "A、O、B 在同一直線上，射線 OC 由 O 引出，形成兩個相鄰的角。",
      note: "「相鄰」表示兩個角共用頂點 O 及公共邊 OC，且不重疊。拖動 C 或滑桿改變角度。",
    },
    {
      title: "左邊的角",
      statement: (v) => `設 ∠AOC = a = ${Math.round(v.a ?? 115)}°。`,
    },
    {
      title: "右邊的角",
      statement: (v) => `設 ∠COB = b = ${180 - Math.round(v.a ?? 115)}°。`,
    },
    {
      title: "合成平角",
      statement: (v) => {
        const a = Math.round(v.a ?? 115);
        return `OA 與 OB 成一直線，兩個角合起來就是一個平角：${a}° + ${180 - a}° = 180°。`;
      },
      reason: "adj. ∠s on st. line",
    },
  ],
  Figure: StraightLine,
};
/* ------------------------------------------------------------------ 3. vertically opposite */

const O3 = P(380, 272);

function VerticallyOpposite({ values, onChange }: { values?: SceneValues; onChange?: (p: SceneValues) => void }) {
  const a = clampN(values?.a ?? 62, 25, 155);
  const A3 = ray(O3, 160, 268);
  const B3 = ray(O3, -20, 268);
  const C3 = ray(O3, 160 + a, 250);
  const D3 = ray(O3, 340 + a, 250);
  const c = 180 - a;
  return (
    <>
      <Seg a={A3} b={B3} />
      <Seg a={C3} b={D3} />

      <AngleArc v={O3} a={A3} b={C3} r={48} at={1} tone="coral" label="a" />
      <AngleArc v={O3} a={B3} b={D3} r={48} at={2} tone="blue" label="b" />
      <AngleArc v={O3} a={A3} b={D3} r={70} at={3} tone="mint" label="c" />

      <Label p={P(46, 462)} at={3} size={15} anchor="start" tone="mint" italic={false} mono>
        {`a + c = ${a}° + ${c}° = 180°`}
      </Label>
      <Label p={P(46, 488)} at={4} size={15} anchor="start" tone="blue" italic={false} mono>
        {`b + c = ${a}° + ${c}° = 180°`}
      </Label>
      <Label p={P(706, 462)} at={5} size={22} anchor="end" tone="coral">
        {`a = b = ${a}°`}
      </Label>

      <Point p={O3} label="O" at={0} dx={8} dy={18} />
      <Point p={A3} label="A" at={0} dx={-12} dy={-6} anchor="end" />
      <Point p={B3} label="B" at={0} dx={12} dy={6} />
      <Point p={C3} label="C" at={0} dx={-12} dy={8} anchor="end" />
      <Point p={D3} label="D" at={0} dx={12} dy={-6} />
      <Label p={P(C3[0] - 18, C3[1] + 24)} at={0} size={10} mono tone="ink" anchor="end">
        拖動
      </Label>
      <DragPoint
        p={C3}
        label=""
        r={11}
        onDrag={(x, y) => {
          const raw = angleOf(O3, [x, y]) - 160;
          const next = ((raw % 360) + 360) % 360;
          onChange?.({ a: clampN(Math.round(next), 25, 155) });
        }}
      />
    </>
  );
}

const verticallyOpposite: Scene = {
  id: "vertically-opposite",
  title: "Vertically opposite angles",
  zh: "對頂角",
  caption: "兩條直線相交，對面的角相等",
  params: [{ id: "a", label: "∠AOC", min: 25, max: 155, value: 62, unit: "°" }],
  steps: [
    {
      title: "給定圖形",
      statement: "直線 AB 與 CD 相交於 O，形成四個角。拖動 C，兩條直線的夾角會即時改變。",
    },
    {
      title: "一對對頂角",
      statement: (v) => `設 ∠AOC = a = ${Math.round(v.a ?? 62)}°。它與 ∠BOD 位於 O 的兩側，稱為一對對頂角。`,
    },
    { title: "另一個", statement: (v) => `設 ∠BOD = b = ${Math.round(v.a ?? 62)}°。` },
    {
      title: "用平角連結",
      statement: (v) => {
        const a = Math.round(v.a ?? 62);
        return `∠AOD = c = ${180 - a}°。因為 CD 是直線，${a}° + ${180 - a}° = 180°。`;
      },
      reason: "adj. ∠s on st. line",
    },
    {
      title: "再數一次",
      statement: (v) => {
        const a = Math.round(v.a ?? 62);
        return `因為 AB 是直線，${a}° + ${180 - a}° = 180°。`;
      },
      reason: "adj. ∠s on st. line",
    },
    {
      title: "比較兩式",
      statement: (v) =>
        `兩式都等於 180°，相減得 a = b = ${Math.round(v.a ?? 62)}°。對頂角相等。`,
      reason: "vert. opp. ∠s",
      note: "這是「同一個補角」的技巧：a 與 b 都是 c 的補角。",
    },
  ],
  Figure: VerticallyOpposite,
};

export const angleScenes: Scene[] = [atAPoint, straightLine, verticallyOpposite];
