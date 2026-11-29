import { useEffect } from "react";
import { Route, Router, Switch, useLocation } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import ErrorBoundary from "./components/ErrorBoundary";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";
import Home from "./pages/Home";
import Topic from "./pages/Topic";
import ReasonBank from "./pages/ReasonBank";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import { TOPICS, topicBySlug } from "./lib/topics";

function titleFor(path: string) {
  if (path === "/" || path === "") return "GeoProof 動幾何 — DSE 演繹幾何動畫";
  if (path === "/reasons") return "理由銀行 — GeoProof 動幾何";
  if (path === "/about") return "課程範圍與額外知識 — GeoProof 動幾何";
  if (path.startsWith("/topic/")) {
    const t = topicBySlug(path.replace("/topic/", "").split("/")[0]);
    if (t) return `${t.en} ${t.zh} — GeoProof 動幾何`;
  }
  return "找不到頁面 — GeoProof 動幾何";
}

function RouteEffects() {
  const [path] = useLocation();
  useEffect(() => {
    document.title = titleFor(path);
    window.scrollTo(0, 0);
    const id = window.requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => window.cancelAnimationFrame(id);
  }, [path]);
  return null;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        跳至內容
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Router hook={useHashLocation}>
        <RouteEffects />
        <Shell>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/topic/:slug">
              {(params) => <Topic key={params.slug} slug={params.slug ?? TOPICS[0].slug} />}
            </Route>
            <Route path="/reasons" component={ReasonBank} />
            <Route path="/about" component={About} />
            <Route path="/404" component={NotFound} />
            <Route component={NotFound} />
          </Switch>
        </Shell>
      </Router>
    </ErrorBoundary>
  );
}
