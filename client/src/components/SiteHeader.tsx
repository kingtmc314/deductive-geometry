import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { ChevronDown, Menu, X } from "lucide-react";
import { TOPICS } from "@/lib/topics";

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className="brand">
      <span className="brand-mark" style={small ? { width: 30, height: 30 } : undefined}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M5 20 L19 6" stroke="#FAF7F1" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M5 20 L5 5" stroke="#FAF7F1" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M5 12 A8 8 0 0 1 13 20" stroke="#F4553D" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-text">
        <span className="brand-name">GeoProof</span>
        <span className="brand-sub">動幾何 · DSE</span>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [path] = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const activeTopic = path.startsWith("/topic/") ? path.replace("/topic/", "") : null;

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a href="#/" aria-label="GeoProof 首頁">
          <Logo />
        </a>

        <nav className="nav" aria-label="主導航">
          <div className="dd">
            <details>
              <summary className={`nav-link ${activeTopic ? "is-active" : ""}`}>
                課題 Topics
                <ChevronDown size={13} strokeWidth={2.4} />
              </summary>
              <div className="dd-panel">
                {TOPICS.map((t) => (
                  <a key={t.slug} className="dd-item" href={`#/topic/${t.slug}`}>
                    <b>{t.num}</b>
                    <span>
                      {t.nav}
                      <em>{t.zh}</em>
                    </span>
                  </a>
                ))}
              </div>
            </details>
          </div>
          <a className={`nav-link ${path === "/reasons" ? "is-active" : ""}`} href="#/reasons">
            理由銀行
          </a>
          <a className={`nav-link ${path === "/about" ? "is-active" : ""}`} href="#/about">
            關於課程
          </a>
          <span className="nav-sep" />
          <a className="nav-link" href="#/topic/angles">
            開始 <span aria-hidden>→</span>
          </a>
        </nav>

        <button
          className="menu-btn"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "關閉選單" : "開啟選單"}
          aria-expanded={open}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div className="mobile-sheet">
          <p className="eyebrow" style={{ marginBottom: 10 }}>
            九個課題 · Nine topics
          </p>
          {TOPICS.map((t) => (
            <a key={t.slug} className="mobile-link" href={`#/topic/${t.slug}`}>
              <b>{t.num}</b>
              <span>
                {t.nav}
                <small>{t.zh}</small>
              </span>
            </a>
          ))}
          <div style={{ display: "flex", gap: 10, marginTop: 22, flexWrap: "wrap" }}>
            <a className="btn btn-sm" href="#/reasons">
              理由銀行
            </a>
            <a className="btn btn-sm" href="#/about">
              關於課程
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
