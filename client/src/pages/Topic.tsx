import { useState } from "react";
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { TOPICS, topicBySlug, topicIndex } from "@/lib/topics";
import { SCENES } from "@/scenes";
import { QUIZZES } from "@/lib/quizzes";
import { ScenePlayer } from "@/components/ScenePlayer";
import { QuickCheck } from "@/components/QuickCheck";
import { PolygonLab } from "@/components/PolygonLab";
import { NotFoundBody } from "./NotFound";

export default function Topic({ slug }: { slug: string }) {
  const topic = topicBySlug(slug);
  const [active, setActive] = useState(0);

  if (!topic) {
    return (
      <div className="wrap" style={{ paddingTop: 60 }}>
        <NotFoundBody message={`找不到「${slug}」這個課題。`} />
      </div>
    );
  }

  const scenes = SCENES[topic.slug] ?? [];
  const scene = scenes[Math.min(active, scenes.length - 1)];
  const quizzes = QUIZZES[topic.slug] ?? [];
  const idx = topicIndex(topic.slug);
  const prev = TOPICS[(idx - 1 + TOPICS.length) % TOPICS.length];
  const next = TOPICS[(idx + 1) % TOPICS.length];
  const stepCount = scenes.reduce((n, s) => n + s.steps.length, 0);

  return (
    <>
      <section className="topic-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="麵包屑">
            <a href="#/">首頁</a>
            <span>/</span>
            <a href="#/">課題</a>
            <span>/</span>
            <span style={{ color: "var(--ink)" }}>{topic.num}</span>
          </nav>

          <div className="topic-head">
            <div>
              <div className="topic-index">
                TOPIC {topic.num} / 09 · DSE COMPULSORY PART
              </div>
              <h1 className="topic-title-en">{topic.en}</h1>
              <div className="topic-title-zh">{topic.zh}</div>
              <p className="topic-tagline">{topic.tagline}</p>
            </div>
            <div className="pill-row" style={{ justifyContent: "flex-end", maxWidth: 260 }}>
              <span className="chip">{scenes.length} 段動畫</span>
              <span className="chip">{stepCount} 步推理</span>
              <span className="chip chip-blue">{quizzes.length} 題自測</span>
            </div>
          </div>

          <div className="scene-tabs" role="tablist" aria-label="動畫場景">
            {scenes.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={i === active}
                className={`scene-tab ${i === active ? "is-on" : ""}`}
                onClick={() => setActive(i)}
              >
                <b>{String(i + 1).padStart(2, "0")}</b>
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <ScenePlayer key={scene.id} scene={scene} accent={topic.accent} />

        <div className="split-2" style={{ marginTop: 26, alignItems: "start" }}>
          <div className="card card-pad theorem-card">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <BookOpen size={14} style={{ color: "var(--blue)" }} />
              <span className="eyebrow" style={{ color: "var(--blue)" }}>
                Theorem · 定理
              </span>
            </div>
            {topic.slug === "centres" ? (
              <dl className="kv" style={{ marginTop: 2 }}>
                <dt>G 重心</dt>
                <dd>三條中線交點；重心分每條中線成 2 : 1。</dd>
                <dt>O 外心</dt>
                <dd>三條垂直平分線交點；OA = OB = OC。</dd>
                <dt>I 內心</dt>
                <dd>三條角平分線交點；到三邊距離相等。</dd>
                <dt>H 垂心</dt>
                <dd>三條高（altitude）的交點。</dd>
              </dl>
            ) : (
              <p className="formula">{topic.theorem.formula}</p>
            )}
            <p style={{ marginTop: 12, fontSize: 13.5, lineHeight: 1.75, color: "var(--ink-2)" }}>
              {topic.theorem.body}
            </p>
            <p className="small" style={{ marginTop: 12 }}>
              {topic.exam}
            </p>
          </div>

          <div className="card card-pad">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <AlertTriangle size={14} style={{ color: "var(--coral)" }} />
              <span className="eyebrow" style={{ color: "var(--coral)" }}>
                Common slips · 常犯錯誤
              </span>
            </div>
            <ol style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 10 }}>
              {topic.mistakes.map((m, i) => (
                <li key={i} style={{ fontSize: 13, lineHeight: 1.7, color: "var(--ink-2)" }}>
                  {m}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {topic.extra ? (
          <div className="note-box" style={{ marginTop: 16, display: "flex", gap: 12 }}>
            <Sparkles size={16} style={{ flex: "none", marginTop: 2 }} />
            <div>
              <b>額外知識（不在 DSE 核心課程內）</b>
              <br />
              {topic.extra}
            </div>
          </div>
        ) : null}

        {topic.slug === "polygon" ? <PolygonLab /> : null}

        <QuickCheck quizzes={quizzes} />

        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="section-head" style={{ marginBottom: 14 }}>
            <div>
              <div className="rule-title">
                <span className="eyebrow">Keep going</span>
              </div>
              <h2 className="display-3">下一個課題</h2>
            </div>
            <a className="link-arrow small" href="#/reasons">
              理由銀行 →
            </a>
          </div>
          <div className="related">
            <a href={`#/topic/${prev.slug}`}>
              <span>
                <ArrowLeft size={11} style={{ display: "inline", marginRight: 4 }} />
                PREV · {prev.num}
              </span>
              <b>{prev.nav}</b>
              <span>{prev.zh}</span>
            </a>
            <a href={`#/topic/${next.slug}`}>
              <span>
                NEXT · {next.num}
                <ArrowRight size={11} style={{ display: "inline", marginLeft: 4 }} />
              </span>
              <b>{next.nav}</b>
              <span>{next.zh}</span>
            </a>
            <a href="#/reasons">
              <span>REFERENCE</span>
              <b>理由銀行</b>
              <span>60+ 條 DSE 標準理由寫法</span>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
