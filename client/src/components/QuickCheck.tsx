import { useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import type { Quiz } from "@/lib/quizzes";

function Question({ quiz, index }: { quiz: Quiz; index: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const correct = picked === quiz.answer;
  const Figure = quiz.Figure;

  return (
    <div className="quiz">
      <div className="quiz-head">
        <span className="mono" style={{ color: "var(--ink-3)", fontSize: 10.5 }}>
          Q{index + 1}
        </span>
        <span style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.4 }}>{quiz.prompt}</span>
      </div>
      <div className="quiz-body">
        <div className="quiz-grid">
          <div
            style={{
              border: "1px solid var(--line-soft)",
              borderRadius: 6,
              background: "#fffdf8",
              overflow: "hidden",
            }}
          >
            <Figure />
          </div>
          <div>
            <div className="opts" style={{ marginTop: 0 }}>
              {quiz.options.map((opt, i) => {
                const cls = !answered
                  ? "opt"
                  : i === quiz.answer
                    ? "opt is-correct"
                    : i === picked
                      ? "opt is-wrong"
                      : "opt";
                return (
                  <button
                    key={i}
                    className={cls}
                    disabled={answered}
                    onClick={() => setPicked(i)}
                  >
                    <b>{String.fromCharCode(65 + i)}</b>
                    <span>{opt}</span>
                    {answered && i === quiz.answer ? (
                      <Check size={14} style={{ marginLeft: "auto", flex: "none", color: "var(--mint)" }} />
                    ) : null}
                    {answered && i === picked && i !== quiz.answer ? (
                      <X size={14} style={{ marginLeft: "auto", flex: "none", color: "var(--coral)" }} />
                    ) : null}
                  </button>
                );
              })}
            </div>
            {answered ? (
              <>
                <div className="explain">
                  <b style={{ color: correct ? "var(--mint)" : "var(--coral)" }}>
                    {correct ? "答對了。" : "再想想。"}
                  </b>{" "}
                  {quiz.explanation}
                </div>
                <button
                  className="btn btn-sm"
                  style={{ marginTop: 10 }}
                  onClick={() => setPicked(null)}
                >
                  <RotateCcw size={12} /> 再試一次
                </button>
              </>
            ) : (
              <p className="small" style={{ marginTop: 10 }}>
                選一個答案，即刻看解釋。
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuickCheck({ quizzes }: { quizzes: Quiz[] }) {
  if (!quizzes?.length) return null;
  return (
    <section className="section" style={{ paddingBottom: 0 }}>
      <div className="section-head" style={{ marginBottom: 18 }}>
        <div>
          <div className="rule-title">
            <span className="eyebrow">Quick check</span>
          </div>
          <h2 className="display-3">即時自測</h2>
        </div>
        <p className="small" style={{ maxWidth: 360 }}>
          兩條選擇題，測試你是否真的掌握剛才的推理，而不是死記結論。
        </p>
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        {quizzes.map((q, i) => (
          <Question key={q.id} quiz={q} index={i} />
        ))}
      </div>
    </section>
  );
}
