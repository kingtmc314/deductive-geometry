export type TopicMeta = {
  slug: string;
  num: string;
  en: string;
  zh: string;
  nav: string;
  tagline: string;
  blurb: string;
  accent: string;
  accentHex: string;
  exam: string;
  theorem: { formula: string; body: string };
  extra?: string;
  mistakes: string[];
};

export const TOPICS: TopicMeta[] = [
  {
    slug: "angles",
    num: "01",
    en: "Angles at a Point & on a Line",
    zh: "直線、點與角",
    nav: "Angles & Lines",
    tagline: "同頂角、直線鄰角、對頂角——三個最基本的理由，撐起整座幾何大廈。",
    blurb:
      "由一點出發的三條射線、一條直線上的兩個鄰角，到兩線相交的對頂角，逐格拆開 360° 與 180° 的來源。",
    accent: "var(--coral)",
    accentHex: "#f4553d",
    exam: "初中基礎 · DSE 證明題最常用的三個理由",
    theorem: {
      formula: "∠s at a pt. = 360°  ·  adj. ∠s on st. line = 180°  ·  vert. opp. ∠s",
      body: "同頂角之和為 360°；直線上的鄰角互補；兩直線相交，對頂角相等。這三個理由幾乎出現在每一道幾何證明題的第一行。",
    },
    mistakes: [
      "把「同頂角」與「對頂角」混淆：前者是一點四周的所有角，後者是兩線相交時對面的一對角。",
      "未確認 A、O、B 三點共線，就引用「直線上的鄰角」為 180°。",
    ],
  },
  {
    slug: "parallel",
    num: "02",
    en: "Parallel Lines",
    zh: "平行線",
    nav: "Parallel Lines",
    tagline: "同位角、內錯角、同旁內角：一條截線，三種角度看同一件事。",
    blurb:
      "把上方的角平移、把內錯角旋轉 180°，讓「相等」不再是背誦，而是看得見的重合。",
    accent: "var(--blue)",
    accentHex: "#2f4bf0",
    exam: "初中基礎 · DSE 幾何證明的高頻考點",
    theorem: {
      formula: "AB // CD ⟺ corr. ∠s equal ⟺ alt. ∠s equal ⟺ int. ∠s supplementary",
      body: "兩平行線被截線所截，同位角相等、內錯角相等、同旁內角互補。三個性質反過來，都可以用來判定兩線平行。",
    },
    mistakes: [
      "把同位角與內錯角的位置搞亂：同位角在截線的同側、對應位置；內錯角在截線的兩側、兩平行線之間。",
      "引用平行線性質時，未先說明 AB // CD；引用判定時，未先說明角相等。",
    ],
  },
  {
    slug: "triangle",
    num: "03",
    en: "Triangle",
    zh: "三角形",
    nav: "Triangle",
    tagline: "把三個角搬到同一條直線上，180° 就自己出現了。",
    blurb:
      "過頂點作平行線、延長一邊造外角、沿對稱軸對摺——三個經典構造，三次「原來如此」。",
    accent: "var(--mint)",
    accentHex: "#0f9f7f",
    exam: "初中基礎 · 外角定理與等腰三角形性質為 DSE 常考",
    theorem: {
      formula: "∠A + ∠B + ∠C = 180°  ·  ext. ∠ = sum of two int. opp. ∠s",
      body: "三角形內角和為 180°；任一外角等於兩個內對角之和；等腰三角形的兩底角相等，反之亦然。",
    },
    mistakes: [
      "外角定理誤用「相鄰」的內角，而不是兩個內對角。",
      "等腰三角形中把頂角與底角對調，或在未說明 AB = AC 前就引用底角相等。",
    ],
  },
  {
    slug: "congruent",
    num: "04",
    en: "Congruent Triangles",
    zh: "全等三角形",
    nav: "Congruent",
    tagline: "五個判定條件，一個核心問題：最少要知道多少，才能肯定兩個三角形完全一樣？",
    blurb:
      "SSS、SAS、ASA、AAS、RHS 逐個貼合驗證，再用 SSA 的反例說明為何它不在名單上。",
    accent: "var(--violet)",
    accentHex: "#7c3aed",
    exam: "DSE 必考 · 證明題的核心工具",
    theorem: {
      formula: "SSS · SAS · ASA · AAS · RHS",
      body: "五個判定條件中，SAS 的角必須是兩邊的夾角，RHS 必須先有直角。全等三角形的對應邊與對應角相等。",
    },
    mistakes: [
      "SAS 使用了非夾角（即 SSA），這不能保證全等。",
      "寫全等時頂點次序沒有對應：△ABC ≅ △DEF 表示 A↔D、B↔E、C↔F。",
    ],
  },
  {
    slug: "similar",
    num: "05",
    en: "Similar Triangles",
    zh: "相似三角形",
    nav: "Similar",
    tagline: "形狀不變、大小可變；邊長按 k 放大，面積卻按 k² 膨脹。",
    blurb:
      "由 AAA 到三邊成比例，再走進面積比與中點定理，理解「比例」如何貫穿整個課題。",
    accent: "var(--amber)",
    accentHex: "#e09a2d",
    exam: "DSE 高頻 · 常與面積比、立體體積比結合",
    theorem: {
      formula: "AB/DE = BC/EF = CA/FD  ·  area ratio = k²  ·  volume ratio = k³",
      body: "三個角相等（AAA）、三邊成比例、兩邊成比例且夾角相等，均可判定相似；周長比為 k，面積比為 k²，體積比為 k³。",
    },
    mistakes: [
      "把面積比當成 k 而不是 k²；把體積比當成 k² 而不是 k³。",
      "對應邊沒有按頂點次序配對，導致比例寫反。",
    ],
  },
  {
    slug: "centres",
    num: "06",
    en: "Four Centres of a Triangle",
    zh: "三角形四心",
    nav: "Four Centres",
    tagline: "中線、垂直平分線、角平分線、高——四組線，四個心，各有各的等距故事。",
    blurb:
      "同一個三角形，四種構造，四個交點；最後把 O、G、H 排成一條 Euler line（額外知識）。",
    accent: "var(--coral)",
    accentHex: "#e11d48",
    exam: "初中延伸 · 四心性質；Euler line 屬額外知識",
    theorem: {
      formula: "G: 2 : 1  ·  O: OA = OB = OC  ·  I: dist. to sides equal  ·  H: altitudes",
      body: "重心（三中線交點，分中線 2 : 1）、外心（三垂直平分線交點，到三頂點等距）、內心（三角平分線交點，到三邊等距）、垂心（三高交點）。",
    },
    extra:
      "歐拉線（Euler line）：O、G、H 三點共線，且 OG : GH = 1 : 2。此性質不在 DSE 必修課程內，標示為額外知識。",
    mistakes: [
      "把外心與內心的等距對象倒轉：外心到「頂點」等距，內心到「邊」等距。",
      "以為所有三角形的垂心都在三角形內；鈍角三角形的垂心在三角形外。",
    ],
  },
  {
    slug: "parallelogram",
    num: "07",
    en: "Parallelogram",
    zh: "平行四邊形",
    nav: "Parallelogram",
    tagline: "一條對角線，把平行四邊形切成兩個全等三角形——所有性質由此而來。",
    blurb:
      "對邊、對角、對角線，三組性質都可以用 ASA 證明；反過來，三組條件也能判定平行四邊形。",
    accent: "var(--mint)",
    accentHex: "#0d9488",
    exam: "DSE 常考 · 性質與判定必須分清",
    theorem: {
      formula: "opp. sides equal  ·  opp. ∠s equal  ·  diagonals bisect each other",
      body: "平行四邊形的對邊相等、對角相等、對角線互相平分。反過來，任何一組條件成立，都足以判定該四邊形是平行四邊形。",
    },
    mistakes: [
      "只證一組對邊相等，就當作平行四邊形（還需要平行或另一組對邊相等）。",
      "把「對角線相等」誤當成平行四邊形的性質——那是矩形獨有的。",
    ],
  },
  {
    slug: "quadrilaterals",
    num: "08",
    en: "Other Quadrilaterals",
    zh: "其他四邊形",
    nav: "Quadrilaterals",
    tagline: "矩形、菱形、箏形：對角線的脾氣，決定了四邊形的性格。",
    blurb:
      "矩形對角線相等、菱形對角線垂直、箏形對角線一高一低；用全等三角形逐一驗證。",
    accent: "var(--violet)",
    accentHex: "#4f46e5",
    exam: "初中基礎 · 與平行四邊形性質一併溫習",
    theorem: {
      formula: "rectangle: diag. equal  ·  rhombus: diag. ⊥  ·  kite: diag. ⊥",
      body: "矩形是有一個直角的平行四邊形，對角線相等；菱形是四邊相等的平行四邊形，對角線垂直且平分對角；箏形有兩對鄰邊相等，對角線垂直。",
    },
    mistakes: [
      "以為菱形的對角線相等（只有正方形與矩形才相等）。",
      "把箏形當成平行四邊形：箏形只有一對對角相等，對邊不一定平行。",
    ],
  },
  {
    slug: "polygon",
    num: "09",
    en: "Convex Polygon",
    zh: "凸多邊形",
    nav: "Polygon",
    tagline: "從一個頂點拉對角線，n 邊形就變成 n−2 個三角形；外角則是繞場一周的轉身。",
    blurb:
      "三角剖分推內角和，沿邊行走推外角和，再用滑桿探索正多邊形的每個角。",
    accent: "var(--blue)",
    accentHex: "#65a30d",
    exam: "初中基礎 · 正多邊形角度計算為 DSE 常見短題",
    theorem: {
      formula: "int. ∠ sum = (n − 2) × 180°  ·  ext. ∠ sum = 360°",
      body: "凸 n 邊形的內角和為 (n − 2) × 180°，外角和恆為 360°。正多邊形每個內角為 (n − 2) × 180° ÷ n，每個外角為 360° ÷ n。",
    },
    mistakes: [
      "把 n − 2 寫成 n − 3（對角線數目才是 n − 3）。",
      "把內角和與外角和混淆，或在求正多邊形邊數時用錯公式。",
    ],
  },
];

export const topicBySlug = (slug: string): TopicMeta | undefined =>
  TOPICS.find((t) => t.slug === slug);

export const topicIndex = (slug: string): number => TOPICS.findIndex((t) => t.slug === slug);
