import { useMemo, useState } from "react";
import { P, pointsAttr, regularPolygon } from "@/lib/geo";
import { AngleArc, Point } from "@/components/geo/primitives";

const PRESETS = [3, 4, 5, 6, 8, 10, 12];

export function PolygonLab() {
  const [n, setN] = useState(6);
  const pts = useMemo(() => regularPolygon(n, 300, 210, 148), [n]);

  const interior = ((n - 2) * 180) / n;
  const exterior = 360 / n;
  const sum = (n - 2) * 180;

  const v = pts[0];
  const a = pts[1];
  const b = pts[n - 1];

  // extend side a→v beyond v, to expose the exterior angle
  const dx = v[0] - a[0];
  const dy = v[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ext = P(v[0] + (dx / len) * 88, v[1] + (dy / len) * 88);

  return (
    <section className="section" style={{ paddingBottom: 0 }}>
      <div className="section-head" style={{ marginBottom: 18 }}>
        <div>
          <div className="rule-title">
            <span className="eyebrow">Interactive lab</span>
          </div>
          <h2 className="display-3">多邊形角度實驗室</h2>
        </div>
        <p className="small" style={{ maxWidth: 380 }}>
          拖動滑桿改變邊數，即時觀察內角和與外角和的行為——外角和永遠是 360°。
        </p>
      </div>

      <div className="card" style={{ overflow: "hidden" }}>
        <div className="split-2" style={{ gap: 0 }}>
          <div style={{ padding: "clamp(18px, 2.6vw, 30px)" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span className="mono" style={{ color: "var(--ink-3)" }}>
                n =
              </span>
              <span
                className="serif"
                style={{ fontSize: 54, lineHeight: 1, letterSpacing: "-0.03em" }}
              >
                {n}
              </span>
              <span className="small">邊</span>
            </div>

            <input
              type="range"
              className="lab-range"
              min={3}
              max={12}
              step={1}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              aria-label="多邊形邊數"
              style={{ width: "100%", marginTop: 16, accentColor: "var(--blue)" }}
            />

            <div className="pill-row" style={{ marginTop: 12 }}>
              {PRESETS.map((p) => (
                <button
                  key={p}
                  className={`scene-tab ${p === n ? "is-on" : ""}`}
                  style={{ height: 30, padding: "0 11px" }}
                  onClick={() => setN(p)}
                >
                  {p}
                </button>
              ))}
            </div>

            <dl className="kv" style={{ marginTop: 22, fontSize: 13.5 }}>
              <dt>內角和</dt>
              <dd>
                (n − 2) × 180° = <b>{sum}°</b>
              </dd>
              <dt>每個內角</dt>
              <dd>
                {sum}° ÷ {n} = <b>{interior.toFixed(2)}°</b>
                {Number.isInteger(interior) ? "" : "（僅正多邊形）"}
              </dd>
              <dt>每個外角</dt>
              <dd>
                360° ÷ {n} = <b>{exterior.toFixed(2)}°</b>
              </dd>
              <dt>對角線</dt>
              <dd>
                n(n − 3) ÷ 2 = <b>{(n * (n - 3)) / 2}</b> 條
              </dd>
            </dl>

            <div className="note-box" style={{ marginTop: 16 }}>
              內角 + 外角 = 180°（直線上的鄰角）。所以 n 個內角加上 n 個外角是 180n°，
              而內角和是 (n − 2)180°，相減即得外角和 360°。
            </div>
          </div>

          <div
            style={{
              background: "#fffdf8",
              backgroundImage:
                "linear-gradient(to right, rgba(16,24,40,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,24,40,0.045) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
              borderLeft: "1px solid var(--line-soft)",
              display: "grid",
              placeItems: "center",
              minHeight: 360,
            }}
          >
            <svg
              viewBox="0 0 600 430"
              style={{ width: "100%", height: "auto", maxHeight: 430 }}
              role="img"
              aria-label={`正 ${n} 邊形，內角 ${interior.toFixed(1)} 度`}
            >
              <polygon
                points={pointsAttr(pts)}
                fill="rgba(47,75,240,0.055)"
                stroke="var(--ink)"
                strokeWidth={2.1}
                strokeLinejoin="round"
              />
              <line
                x1={v[0]}
                y1={v[1]}
                x2={ext[0]}
                y2={ext[1]}
                stroke="var(--coral)"
                strokeWidth={3}
                strokeDasharray="9 7"
                strokeLinecap="round"
              />
              <AngleArc v={v} a={a} b={b} r={38} tone="blue" label={`${interior.toFixed(0)}°`} labelR={62} />
              <AngleArc v={v} a={ext} b={b} r={26} tone="coral" label={`${exterior.toFixed(0)}°`} labelR={48} />
              <Point p={v} label="P" dx={-14} dy={-12} />
              <Point p={a} label="A" dx={6} dy={10} />
              <Point p={b} label="B" dx={-6} dy={-10} anchor="end" />
              <text
                x={300}
                y={410}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize={10.5}
                letterSpacing="0.14em"
                fill="var(--ink-3)"
              >
                EXTERIOR ANGLE = 360° / {n} = {exterior.toFixed(1)}°
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
