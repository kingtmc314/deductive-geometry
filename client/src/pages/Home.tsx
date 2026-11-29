import { TOPICS } from "@/lib/topics";
import { SCENES, TOTAL_SCENES, TOTAL_STEPS } from "@/scenes";
import { QUIZZES } from "@/lib/quizzes";
import { TopicGlyph } from "@/components/TopicGlyph";
import { AngleArc, Point, Seg } from "@/components/geo/primitives";
import { P } from "@/lib/geo";

const QUIZ_TOTAL = Object.values(QUIZZES).reduce((n, q) => n + q.length, 0);

const A = P(260, 74);
const B = P(96, 374);
const C = P(432, 374);
const D = P(58, 74);
const E = P(462, 74);
const MAB = P((A[0] + B[0]) / 2, (A[1] + B[1]) / 2);
const MBC = P((B[0] + C[0]) / 2, (B[1] + C[1]) / 2);
const MCA = P((C[0] + A[0]) / 2, (C[1] + A[1]) / 2);
const G = P((A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3);

function HeroPlate() {
  return (
    <div className="plate hero-figure">
      <div className="plate-head">
        <span className="plate-title">Fig. 00 — angle sum</span>
        <span className="plate-dots">
          <i /> <i /> <i />
        </span>
      </div>
      <div className="plate-body">
        <span className="reg reg-tl" />
        <span className="reg reg-tr" />
        <span className="reg reg-bl" />
        <span className="reg reg-br" />
        <svg className="geo-svg" viewBox="0 0 520 470" role="img" aria-label="三角形內角和的動畫示意圖">
          <style>{`
            @keyframes heroDash { to { stroke-dashoffset: -38 } }
            .hero-draw { animation: heroDash 2.4s linear infinite; }
            @keyframes heroPulse { 0%,100% { opacity:.18; transform: scale(.75) } 50% { opacity:.75; transform: scale(1.15) } }
            .hero-pulse { transform-box: fill-box; transform-origin: center; animation: heroPulse 3.4s ease-in-out infinite; }
            @keyframes heroFloat { 50% { transform: translateY(-5px) } }
            .hero-float { animation: heroFloat 5s ease-in-out infinite; }
          `}</style>

          <line
            x1={D[0]}
            y1={D[1]}
            x2={E[0]}
            y2={E[1]}
            stroke="var(--amber)"
            strokeWidth={3.2}
            strokeDasharray="11 8"
            strokeLinecap="round"
            className="hero-draw"
          />

          <Seg a={A} b={B} w={2.1} />
          <Seg a={B} b={C} w={2.1} />
          <Seg a={C} b={A} w={2.1} />

          <g stroke="var(--blue)" strokeWidth={1.2} strokeDasharray="5 5" opacity={0.55}>
            <line x1={A[0]} y1={A[1]} x2={MBC[0]} y2={MBC[1]} />
            <line x1={B[0]} y1={B[1]} x2={MCA[0]} y2={MCA[1]} />
            <line x1={C[0]} y1={C[1]} x2={MAB[0]} y2={MAB[1]} />
          </g>

          <circle cx={G[0]} cy={G[1]} r={22} fill="var(--coral)" opacity={0.18} className="hero-pulse" />
          <circle cx={G[0]} cy={G[1]} r={4.4} fill="var(--coral)" />

          <AngleArc v={A} a={B} b={C} r={62} tone="blue" label="a" labelR={84} />
          <AngleArc v={A} a={D} b={B} r={38} tone="coral" label="b" labelR={58} />
          <AngleArc v={A} a={C} b={E} r={38} tone="mint" label="c" labelR={58} />

          <Point p={A} label="A" dx={-4} dy={-14} />
          <Point p={B} label="B" dx={-12} dy={16} />
          <Point p={C} label="C" dx={12} dy={16} />
          <Point p={D} label="D" dx={-10} dy={-8} />
          <Point p={E} label="E" dx={10} dy={-8} />
          <Point p={G} label="G" dx={10} dy={16} />

          <g className="hero-float">
            <rect x={126} y={410} width={268} height={40} rx={20} fill="#fffdf8" stroke="var(--line)" />
            <text x={260} y={435} textAnchor="middle" className="eq-label" style={{ fontSize: 16 }}>
              ∠a + ∠b + ∠c = 180°
            </text>
          </g>
          <text x={260} y={462} textAnchor="middle" className="cap-label">
            DE ∥ BC · INT. ∠S OF △
          </text>
        </svg>
      </div>
    </div>
  );
}

const MARQUEE = [
  "∠s at a pt.",
  "adj. ∠s on st. line",
  "vert. opp. ∠s",
  "corr. ∠s, AB ∥ CD",
  "alt. ∠s, AB ∥ CD",
  "int. ∠s, AB ∥ CD",
  "∠ sum of △",
  "ext. ∠ of △",
  "SAS",
  "ASA",
  "AAS",
  "SSS",
  "RHS",
  "AAA",
  "3 sides proportional",
  "2 sides proportional + inc. ∠",
  "mid-pt. theorem",
  "diags. of parallelogram bisect each other",
  "opp. sides of parallelogram",
  "int. ∠ sum of polygon",
  "ext. ∠ sum of polygon",
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy reveal-up">
            <p className="eyebrow">DSE Mathematics · Compulsory Part</p>
            <h1 className="display-1 hero-title" style={{ marginTop: 14 }}>
              看得見的
              <br />
              <em>幾何證明。</em>
            </h1>
            <p className="lead" style={{ marginTop: 20, maxWidth: 500 }}>
              九個演繹幾何課題，拆成 {TOTAL_SCENES} 段逐步動畫。每個結論都附上 DSE 理由縮寫，
              由「看圖」走到「自己寫得出」。
            </p>
            <div className="hero-actions">
              <a className="btn btn-solid" href="#/topic/angles">
                開始學習 <span aria-hidden>→</span>
              </a>
              <a className="btn" href="#/reasons">
                理由銀行
              </a>
            </div>
            <div className="hero-facts">
              <div className="hero-fact">
                <b>9</b>
                <span>課題</span>
              </div>
              <div className="hero-fact">
                <b>{TOTAL_SCENES}</b>
                <span>動畫</span>
              </div>
              <div className="hero-fact">
                <b>{TOTAL_STEPS}</b>
                <span>推理步驟</span>
              </div>
              <div className="hero-fact">
                <b>{QUIZ_TOTAL}</b>
                <span>自測題</span>
              </div>
            </div>
          </div>
          <div className="reveal-up" style={{ animationDelay: "0.12s" }}>
            <HeroPlate />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>
              {m} <span style={{ opacity: 0.4 }}>·</span>
            </span>
          ))}
        </div>
      </div>

      <section className="section" id="topics">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="rule-title">
                <span className="eyebrow">The syllabus</span>
              </div>
              <h2 className="display-2">九個課題，一條推理鏈</h2>
            </div>
            <p className="small" style={{ maxWidth: 380 }}>
              由最基本的角開始，一層一層建到多邊形。每一課都假設你已掌握前面的理由。
            </p>
          </div>

          <div className="topic-wall">
            {TOPICS.map((t, i) => (
              <a
                key={t.slug}
                className="topic-card reveal-up"
                href={`#/topic/${t.slug}`}
                style={{ animationDelay: `${Math.min(i, 8) * 0.04}s` }}
              >
                <div className="topic-card-top">
                  <span className="topic-num">TOPIC {t.num}</span>
                  <span
                    className="mono"
                    style={{ marginLeft: "auto", fontSize: 10, color: "var(--ink-3)" }}
                  >
                    {SCENES[t.slug]?.length ?? 0} 段
                  </span>
                  <span
                    className="swatch"
                    style={{ background: t.accent, marginTop: 0, marginLeft: 6 }}
                    aria-hidden
                  />
                </div>
                <div className="topic-card-glyph">
                  <TopicGlyph slug={t.slug} />
                </div>
                <div className="topic-card-body">
                  <div className="topic-card-title">{t.nav}</div>
                  <div className="topic-card-zh">{t.zh}</div>
                  <p className="small" style={{ fontSize: 12, lineHeight: 1.55 }}>
                    {t.tagline}
                  </p>
                  <div className="topic-card-foot">
                    <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>
                      {t.exam.split("·")[0].trim()}
                    </span>
                    <span className="link-arrow">→</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="rule-title">
                <span className="eyebrow">How to use</span>
              </div>
              <h2 className="display-2">三步，把圖變成證明</h2>
            </div>
          </div>
          <div className="how-grid">
            {[
              {
                k: "01",
                t: "看它長出來",
                d: "每一段動畫都由已知條件開始，輔助線以粗虛線延伸，逐條長出。你可以暫停、前後跳，或重播任何一步。",
              },
              {
                k: "02",
                t: "讀理由，不只讀結論",
                d: "右欄同步顯示 DSE 標準理由：SAS、int. ∠s, AB ∥ CD、mid-pt. theorem。理由才是拿分的關鍵。",
              },
              {
                k: "03",
                t: "自己寫一次",
                d: "用即時自測檢查理解，再回理由銀行核對寫法。考場上，你要寫的是「因為」與「所以」。",
              },
            ].map((x) => (
              <div className="how-item" key={x.k}>
                <span className="mono" style={{ color: "var(--coral)" }}>
                  {x.k}
                </span>
                <h3>{x.t}</h3>
                <p className="small">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="split-2" style={{ gap: 26, alignItems: "start" }}>
            <div>
              <div className="rule-title">
                <span className="eyebrow">Figure legend</span>
              </div>
              <h2 className="display-3" style={{ marginBottom: 16 }}>
                圖例
              </h2>
              <div className="legend" style={{ gridTemplateColumns: "1fr 1fr" }}>
                {[
                  ["var(--ink)", "已知圖形", "題目原本給的線與點。"],
                  ["var(--blue)", "推導結果", "由理由推出來的線、角或等量記號。"],
                  ["var(--coral)", "輔助線", "粗虛線，通常用於延長邊或作平行線。"],
                  ["var(--mint)", "目標結論", "這一步要證明的東西。"],
                ].map(([c, t, d]) => (
                  <div className="legend-item" key={t}>
                    <span className="swatch" style={{ background: c }} />
                    <span>
                      <b style={{ color: "var(--ink)" }}>{t}</b>
                      <br />
                      {d}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card card-pad" style={{ background: "var(--ink)", color: "#f3eee4" }}>
              <p className="eyebrow" style={{ color: "rgba(255,255,255,0.5)" }}>
                Reason bank
              </p>
              <h2 className="display-3" style={{ margin: "10px 0 12px", color: "#fff" }}>
                唔記得理由點寫？
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.72)" }}>
                六十多條 DSE 常用理由，按課題分組，附英文標準寫法與中文解釋。
                搜尋 "alt" 或「內錯角」即刻找到。
              </p>
              <a className="btn btn-accent" style={{ marginTop: 18 }} href="#/reasons">
                打開理由銀行 →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
