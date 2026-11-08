import { Fragment, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Library } from "./types";
import { loadLibrary } from "./data";
import { totals, type Plane } from "./ecosystem";
import { AREAS } from "./nav";
import { PlaneToggle } from "./components/PlaneToggle";
import { Hero } from "./components/Hero";
import { Overview } from "./components/Overview";
import { RealityCheck } from "./components/RealityCheck";
import { BiggestConcerns } from "./components/BiggestConcerns";
import { WhatWeSeeTomorrow } from "./components/WhatWeSeeTomorrow";
import { ImpactSolutions } from "./components/ImpactSolutions";
import { NewSpine } from "./components/NewSpine";
import { YourForms } from "./components/YourForms";
import { AreaPage } from "./pages/AreaPage";
import { CTA } from "./components/CTA";
import { Icon } from "./components/Icon";
import { CustomerMarquee } from "./components/CustomerMarquee";
import { scrollToSection } from "./scrollTo";

const NAV_H = 60;

/** Which background treatment each section drives as it crosses the viewport centre. */
const BG_MAP: [string, string][] = [
  [".hero", "hero"],
  [".overview", "plain"], // folder section sits on the plain fold backdrop (paper / white)
  ["#reality", "plain"], // Current-only "what we see" section sits on the plain fold too
  ["#concerns", "plain"], // Current-only "our biggest concerns" red-flag chart, plain fold
  ["#spine", "plain"], // "Your New Spine" — sits under Our impact solutions (Proposed only)
  ["#contacts", "plain"], // …and stays plain all the way through Contact Fields
  ["#values", "grid"], // the grid background begins here
  ["#tags", "grid"],
  ["#lines", "grid"],
  ["#workflows", "plain"],
  ["#forms", "grid"], // "Your Forms" catalogue (Proposed plane only)
  [".cta", "warm"],
];

/** Cross-fade the fixed background stage as each section crosses the viewport centre. */
function useBgStage(ready: boolean) {
  useEffect(() => {
    if (!ready) return;
    const pairs = BG_MAP.map(([sel, bg]) => [document.querySelector(sel), bg] as const).filter(
      ([el]) => el
    ) as [Element, string][];
    if (!pairs.length) return;
    document.documentElement.dataset.bg = "hero";
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        // Pick the TOP-MOST section (DOM order) currently in the centre band, so the
        // hero + fold stay grid-free regardless of scroll direction. This fixes the
        // stale grid that latched when scrolling up or jumping back to the top.
        const top = pairs.find(([el]) => visible.has(el));
        if (top) document.documentElement.dataset.bg = top[1];
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    pairs.forEach(([el]) => io.observe(el));
    return () => io.disconnect();
  }, [ready]);
}

/** Highlight the nav item for whichever section is currently under the nav. */
function useScrollSpy(ids: string[]): string {
  const [active, setActive] = useState<string>("");
  const keyed = ids.join("|");
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive((e.target as HTMLElement).id);
        });
      },
      { rootMargin: `-${NAV_H + 8}px 0px -64% 0px`, threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyed]);
  return active;
}

export default function App() {
  const [lib, setLib] = useState<Library | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [plane, setPlane] = useState<Plane>("before");
  const [sweep, setSweep] = useState(0);

  useEffect(() => {
    loadLibrary().then(setLib).catch((e) => setErr(String(e)));
  }, []);
  useEffect(() => {
    document.documentElement.dataset.plane = plane;
  }, [plane]);
  // Deep-link: once the data (and the heavy panels) are in, honour #section on load.
  useEffect(() => {
    if (!lib) return;
    const id = window.location.hash.replace(/^#\/?/, "");
    if (!id) return;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
      })
    );
  }, [lib]);

  function setPlaneTo(p: Plane) {
    if (p === plane) return;
    if (p === "after") setSweep((s) => s + 1);
    setPlane(p);
  }

  const tot = useMemo(() => (lib ? totals(lib.items) : { before: 0, after: 0, delta: 0 }), [lib]);
  // Nav shows the five audit layers only. The Reality / Concerns sections stay in
  // the scroll but are no longer nav entries — keeps the menu minimal and balanced.
  const navAreas = useMemo<{ key: string; label: string; icon: string }[]>(() => {
    return AREAS.map((a) => ({ key: a.key, label: a.label, icon: a.icon }));
  }, []);
  const activeId = useScrollSpy(navAreas.map((a) => a.key));
  useBgStage(!!lib);

  if (err)
    return (
      <div className="boot">
        <p>Couldn't load the dictionary data.</p>
        <code>{err}</code>
      </div>
    );
  if (!lib)
    return (
      <div className="boot">
        <div className="boot-spin" />
        <p>Loading the ecosystem…</p>
      </div>
    );

  return (
    <div className="app">
      <div className="bg-stage" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />
      <header className="nav">
        <div className="nav-in">
          <a className="nav-context" href="#top" onClick={(e) => scrollToSection(e, "top")}>
            <span className="nav-context-k mono">FINOVATE</span>
            <span className="nav-context-v mono">
              GoHighLevel audit · <span className="tnum">{tot.before}</span>→<span className="tnum">{tot.after}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Audit sections">
            {navAreas.map((a) => (
              <a key={a.key} href={`#${a.key}`} onClick={(e) => scrollToSection(e, a.key)} className={"nav-link" + (activeId === a.key ? " active" : "")}>
                <Icon name={a.icon} size={16} />
                <span>{a.label}</span>
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <PlaneToggle plane={plane} setPlane={setPlaneTo} />
            <a className="nav-logo" href="#top" onClick={(e) => scrollToSection(e, "top")} aria-label="Finance OS — back to top">
              <img src={`${import.meta.env.BASE_URL}os-logo-square.png`} alt="Finance OS" />
            </a>
          </div>
        </div>
      </header>

      <main className="main">
        <span id="top" className="anchor-top" aria-hidden="true" />
        <Hero plane={plane} setPlane={setPlaneTo} />
        <Overview lib={lib} plane={plane} />
        {plane === "before" && <RealityCheck />}
        {plane === "after" && <WhatWeSeeTomorrow />}
        {plane === "before" && <BiggestConcerns />}
        {plane === "after" && <ImpactSolutions />}
        {plane === "after" && <NewSpine />}
        {AREAS.map((a, i) => (
          <Fragment key={a.key}>
            <AreaPage lib={lib} plane={plane} area={a} />
            {i < AREAS.length - 1 && <CustomerMarquee delay={-i * 18} />}
          </Fragment>
        ))}
        {plane === "after" && <YourForms />}
        <CTA />
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <a className="foot-logo" href="#top" onClick={(e) => scrollToSection(e, "top")} aria-label="Finance OS">
            <img src={`${import.meta.env.BASE_URL}os-logo-square.png`} alt="Finance OS" />
          </a>
          <span className="mono">
            Finovate · GoHighLevel ecosystem audit — every field, tag, value, line &amp; flow, curated read-only. No data is written back.
          </span>
        </div>
      </footer>

      <AnimatePresence>
        {sweep > 0 && (
          <motion.div
            key={sweep}
            className="sweep"
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            animate={{ opacity: [0, 0.4, 0], clipPath: "inset(0 0 0 0)" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            onAnimationComplete={() => setSweep(0)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
