import { useMemo, useState } from "react";
import { Check, Copy, Search } from "lucide-react";
import { REASON_COUNT, REASON_GROUPS } from "@/lib/reasons";

export default function ReasonBank() {
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return REASON_GROUPS;
    return REASON_GROUPS.map((g) => ({
      ...g,
      items: g.items.filter((it) =>
        `${it.code} ${it.zh} ${it.en}`.toLowerCase().includes(needle),
      ),
    })).filter((g) => g.items.length > 0);
  }, [q]);

  const hits = groups.reduce((n, g) => n + g.items.length, 0);

  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };

  return (
    <>
      <section className="topic-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="麵包屑">
            <a href="#/">首頁</a>
            <span>/</span>
            <span style={{ color: "var(--ink)" }}>理由銀行</span>
          </nav>
          <div className="topic-index">REFERENCE · {REASON_COUNT} REASONS</div>
          <h1 className="topic-title-en">Reason Bank</h1>
          <div className="topic-title-zh">DSE 理由銀行</div>
          <p className="topic-tagline">
            幾何證明的分數，一半在理由。這裡收錄 DSE 卷一同卷二常用的理由寫法：
            左邊是試卷上的標準縮寫，右邊是中文解釋。搜尋英文或中文都可以。
          </p>

          <div style={{ marginTop: 22 }}>
            <label className="search">
              <Search size={16} style={{ color: "var(--ink-3)", flex: "none" }} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="搜尋理由，例如 alt、內錯角、SAS…"
                aria-label="搜尋理由"
              />
              {q ? (
                <button className="mono" style={{ color: "var(--ink-3)", fontSize: 11 }} onClick={() => setQ("")}>
                  清除
                </button>
              ) : null}
            </label>
          </div>
          <p className="small" style={{ marginTop: 10 }}>
            {q ? `找到 ${hits} 條理由` : `共 ${REASON_COUNT} 條，分為 ${REASON_GROUPS.length} 組`}
          </p>
        </div>
      </section>

      <div className="wrap" style={{ paddingBottom: 20 }}>
        {groups.length === 0 ? (
          <div className="card card-pad" style={{ marginTop: 10 }}>
            <p style={{ fontSize: 14 }}>
              找不到「{q}」。試試 <b>alt</b>、<b>parallel</b>、<b>圓</b> 或 <b>mid-pt</b>。
            </p>
          </div>
        ) : null}

        {groups.map((g) => (
          <section key={g.id} style={{ marginTop: 26 }}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 10,
                marginBottom: 6,
                flexWrap: "wrap",
              }}
            >
              <h2 className="display-3" style={{ fontSize: 22 }}>
                {g.title}
              </h2>
              <span className="small">{g.zh}</span>
              <span className="chip" style={{ marginLeft: 4 }}>
                {g.items.length} 條
              </span>
            </div>
            <div className="bank-group">
              {g.items.map((it) => (
                <div className="bank-row" key={it.code + it.zh}>
                  <code>{it.code}</code>
                  <div>
                    <div className="zh">{it.zh}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", marginTop: 3 }}>
                      {it.en}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {it.extra ? <span className="chip chip-extra">額外</span> : null}
                    <button
                      className="btn btn-sm"
                      style={{ height: 28, padding: "0 9px" }}
                      onClick={() => copy(it.code)}
                      aria-label={`複製 ${it.code}`}
                    >
                      {copied === it.code ? <Check size={11} /> : <Copy size={11} />}
                      <span style={{ fontSize: 10.5 }}>{copied === it.code ? "已複製" : "複製"}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="note-box" style={{ marginTop: 28 }}>
          <b>寫法提示：</b>理由通常寫在括號內，緊接結論之後，例如
          <span className="mono"> ∠ABC = ∠DEF （corr. ∠s, AB // DE）</span>。
          若題目未給平行條件，就要先證平行，再引用同位角。
        </div>
      </div>
    </>
  );
}
