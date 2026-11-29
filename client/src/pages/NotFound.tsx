export function NotFoundBody({ message }: { message?: string }) {
  return (
    <div style={{ paddingBlock: "clamp(30px, 6vw, 70px)", maxWidth: 720 }}>
      <p className="eyebrow">Error 404 · 找不到頁面</p>
      <h1 className="display-1" style={{ marginTop: 14 }}>
        這兩條線
        <br />
        <em style={{ fontStyle: "italic", color: "var(--blue)" }}>永不相交。</em>
      </h1>
      <p className="lead" style={{ marginTop: 18, maxWidth: 520 }}>
        {message ?? "你輸入的網址沒有對應的課題。"} 不如回到其中一條平行線，重新出發。
      </p>

      <svg
        viewBox="0 0 640 220"
        className="geo-svg"
        style={{ maxWidth: 560, marginTop: 22 }}
        role="img"
        aria-label="兩條平行線與一條截線"
      >
        <line x1="40" y1="70" x2="600" y2="70" stroke="var(--ink)" strokeWidth="2" />
        <line x1="40" y1="160" x2="600" y2="160" stroke="var(--ink)" strokeWidth="2" />
        <line x1="210" y1="20" x2="430" y2="210" stroke="var(--coral)" strokeWidth="3" strokeDasharray="10 7" strokeLinecap="round" />
        <path d="M 300 70 l 13 0 M 300 70 l 0 13" stroke="var(--blue)" strokeWidth="1.4" fill="none" />
        <text x="316" y="60" className="cap-label" style={{ fill: "var(--blue)" }}>
          alt. ∠s
        </text>
        <text x="40" y="196" className="cap-label">
          AB // CD — 但呢一頁唔存在
        </text>
      </svg>

      <div style={{ display: "flex", gap: 10, marginTop: 24, flexWrap: "wrap" }}>
        <a className="btn btn-solid" href="#/">
          返回首頁
        </a>
        <a className="btn" href="#/reasons">
          理由銀行
        </a>
      </div>
    </div>
  );
}

export default function NotFound() {
  return (
    <div className="wrap">
      <NotFoundBody />
    </div>
  );
}
