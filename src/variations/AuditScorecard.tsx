import { useMemo } from "react";
import type { Library } from "../types";
import {
  byObject,
  FINDINGS,
  isProposed,
  itemsOnPlane,
  OBJECT_NAV,
  scorecard,
  totals,
  type ObjKey,
  type Plane,
} from "../ecosystem";
import { Dictionary } from "../components/Dictionary";
import { Icon } from "../components/Icon";

export function AuditScorecard({
  lib,
  plane,
  activeObject,
  setActiveObject,
}: {
  lib: Library;
  plane: Plane;
  activeObject: ObjKey;
  setActiveObject: (k: ObjKey) => void;
}) {
  const rows = useMemo(() => scorecard(lib.items), [lib]);
  const tot = useMemo(() => totals(lib.items), [lib]);
  const highs = rows.filter((r) => r.severity === "high").length;

  const label = OBJECT_NAV.find((o) => o.key === activeObject)!.label;
  const all = useMemo(() => byObject(lib.items, activeObject), [lib, activeObject]);
  const onPlane = itemsOnPlane(all, plane);
  const newCount = all.filter(isProposed).length;

  function openEvidence(k: ObjKey) {
    setActiveObject(k);
    requestAnimationFrame(() =>
      document.getElementById("evidence")?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  }

  return (
    <div className="wrap">
      <section className="hero">
        <div className="hero-eyebrow">Asset financiers for Australia</div>
        <h1>
          The gap, <span className="accent">quantified</span>
        </h1>
        <p className="hero-sub">
          A read-only audit of Finovate's GoHighLevel, area by area — what's running today, and exactly
          what the Finance OS build adds. Click any area for the evidence behind it.
        </p>
      </section>

      <section className="score-summary">
        <div className="stat card">
          <div className="stat-k">Live today</div>
          <div className="stat-v tnum">{tot.before}</div>
          <div className="stat-s">fields, tags, values, stages & workflows</div>
        </div>
        <div className="stat card stat-accent">
          <div className="stat-k">Proposed</div>
          <div className="stat-v tnum">+{tot.delta}</div>
          <div className="stat-s">additions in the Finance OS build</div>
        </div>
        <div className="stat card">
          <div className="stat-k">Priority areas</div>
          <div className="stat-v tnum">
            {highs}
            <span className="stat-of"> / {rows.length}</span>
          </div>
          <div className="stat-s">need structural work</div>
        </div>
      </section>

      <section className="findings">
        {FINDINGS.map((f) => (
          <div className="finding card" key={f.title}>
            <div className="finding-h">
              <span className={"sev-dot sev-" + f.sev} />
              <span className="finding-title">{f.title}</span>
            </div>
            <p className="finding-detail">{f.detail}</p>
          </div>
        ))}
      </section>

      <section className="score-grid">
        {rows.map((r) => (
          <button
            key={r.key}
            className={"score-card card emph-" + plane + (activeObject === r.key ? " selected" : "")}
            onClick={() => openEvidence(r.key)}
          >
            <div className="score-top">
              <span className="score-ic">
                <Icon name={r.icon} size={17} />
              </span>
              <span className="score-label">{r.label}</span>
              <span className={"sev-dot sev-" + r.severity} title={r.severity + " priority"} />
            </div>

            <div className="score-cols">
              <div className="sc-col sc-before">
                <div className="sc-tag">Today</div>
                <div className="sc-num tnum">{r.before}</div>
                <p className="sc-state">{r.beforeState}</p>
              </div>
              <div className="sc-arrow">
                <Icon name="arrow" size={16} />
              </div>
              <div className="sc-col sc-after">
                <div className="sc-tag">
                  Finance OS
                  {r.mode === "add" && r.delta > 0 ? (
                    <span className="delta">+{r.delta}</span>
                  ) : (
                    <span className="sc-rebuild">Re-own</span>
                  )}
                </div>
                <div className="sc-num tnum">{r.after}</div>
                <p className="sc-state">{r.afterState}</p>
              </div>
            </div>
            <div className="score-foot">
              View {r.label.toLowerCase()} evidence <Icon name="chevron" size={14} />
            </div>
          </button>
        ))}
      </section>

      <section id="evidence" className="evidence">
        <div className="evidence-h">
          <span className="pane-tab">
            <Icon name={activeObject} size={15} /> Evidence · {label}
          </span>
          <span className="evidence-sub">
            {plane === "before" ? "What exists in the account today" : "Today's fields plus the proposed layer"}
          </span>
        </div>
        <div className="card evidence-card">
          <Dictionary items={onPlane} label={label} newCount={plane === "after" ? newCount : 0} />
        </div>
      </section>
    </div>
  );
}
