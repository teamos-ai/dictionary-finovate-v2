import { useEffect, useRef, useState } from "react";
import type { Library } from "../../types";
import { type Plane } from "../../ecosystem";
import { Icon } from "../Icon";

/* ============================================================================
 * LinesPreview — a GoHighLevel deal-pipeline KANBAN, matched to the real GHL UI.
 *   • Coloured stage headers (stage colour + emoji + "N opportunities · AU$total")
 *   • Deal cards: name · owner photo · Business name / Source / Loan type / Value
 *     + the GHL action-icon row.
 *   Names + businesses are RANDOM EXAMPLE data (never real); every card carries a
 *   random profile photo (no blanks). The board auto-scrolls left↔right so the
 *   whole pipeline is seen without grabbing a scrollbar, and fits with no vertical
 *   scroll. Data swaps later — the layout is locked across the audit.
 * ========================================================================== */

type Pipeline = NonNullable<Library["meta"]["pipelines"]>[number];

const BROKER = "pl-broker-onboarding-pipeline-proposed";
const ASSET = "pl-asset-finance-deal-pipeline-proposed";
const LEAD_GEN = "pl-1-lead-generation-pipeline";

const cleanName = (s: string) => s.replace(/\s*\(proposed\)\s*/i, "").trim();
const stageLabel = (s: string) => s.replace(/\s+/g, " ").trim(); // keep the emoji — part of the GHL look
const FMT = (v: number) => "AU$" + v.toLocaleString("en-AU") + ".00";

/* ---- RANDOM EXAMPLE deals (never real data; swapped later) ---- */
interface Deal {
  name: string;
  business: string;
  source: string;
  loan: string;
  value: number;
}
const POOL: Deal[] = [
  { name: "Jordan Avery", business: "Avery Holdings", source: "Website", loan: "Car loan", value: 54000 },
  { name: "Morgan Blake", business: "Blake & Co", source: "Client referral", loan: "Caravan finance", value: 72000 },
  { name: "Riverstone Trust", business: "Riverstone Pty Ltd", source: "Networking", loan: "Commercial loan", value: 210000 },
  { name: "Casey Fontaine", business: "Fontaine Trades", source: "Broker referral", loan: "Equipment finance", value: 138000 },
  { name: "Harper Lane", business: "Lane Family Trust", source: "Existing client", loan: "Boat loan", value: 320000 },
  { name: "Quinn Delgado", business: "Delgado Logistics", source: "Website", loan: "Dirt-bike finance", value: 48000 },
  { name: "Sawyer Reid", business: "Reid Holdings", source: "Client referral", loan: "Camper trailer", value: 61000 },
  { name: "Emerson Clarke", business: "Clarke Group", source: "Networking", loan: "Personal loan", value: 29000 },
  { name: "Rowan Mercer", business: "Mercer Marine", source: "Existing client", loan: "Boat loan", value: 415000 },
  { name: "Finley Dawson", business: "Dawson Earthworks", source: "Broker referral", loan: "Commercial loan", value: 184000 },
  { name: "Alex Monroe", business: "Monroe Transport", source: "Website", loan: "Car loan", value: 67000 },
  { name: "Reese Calloway", business: "Calloway Co", source: "Client referral", loan: "Equipment finance", value: 95000 },
];

const AVATARS = 9;
const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};
const photoOf = (name: string) => (hash(name) % AVATARS) + 1;

/* varying card counts per stage — capped low so the board never needs vertical scroll */
const COUNTS = [2, 3, 1, 2, 0, 1, 2, 1, 1];
function dealsFor(stageIdx: number, pipelineId: string): Deal[] {
  const n = COUNTS[stageIdx % COUNTS.length];
  const base = (stageIdx * 3 + pipelineId.length) % POOL.length;
  const out: Deal[] = [];
  for (let k = 0; k < n; k++) out.push(POOL[(base + k) % POOL.length]);
  return out;
}
const badge = (seed: string, salt: number) => {
  let h = salt;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return (h % 3) + 1;
};

const tabRank = (p: Pipeline) => {
  if (p.id === BROKER) return 0;
  if (p.id === ASSET) return 1;
  if (p.status === "proposed") return 2;
  return 3;
};

const BASE = import.meta.env.BASE_URL;

function DealCard({ d }: { d: Deal }) {
  const tags = badge(d.name, 7);
  const notes = badge(d.business, 13);
  return (
    <article className="lpv-card">
      <div className="lpv-card-top">
        <span className="lpv-dname">{d.name}</span>
        <span className="lpv-owner" aria-hidden="true">
          <img src={`${BASE}img/avatars/avatar-${photoOf(d.name)}.jpg`} alt="" loading="lazy" draggable={false} />
        </span>
      </div>
      <dl className="lpv-meta">
        <div className="lpv-mrow">
          <dt>Business name</dt>
          <dd>{d.business}</dd>
        </div>
        <div className="lpv-mrow">
          <dt>Source</dt>
          <dd>{d.source}</dd>
        </div>
        <div className="lpv-mrow">
          <dt>Loan type</dt>
          <dd className="lpv-loan">{d.loan}</dd>
        </div>
        <div className="lpv-mrow">
          <dt>Value</dt>
          <dd className="lpv-val tnum">{FMT(d.value)}</dd>
        </div>
      </dl>
      <div className="lpv-actions" aria-hidden="true">
        <span className="lpv-act"><Icon name="phone" size={13} /></span>
        <span className="lpv-act"><Icon name="chat" size={13} /></span>
        <span className="lpv-act"><Icon name="tag" size={13} /><i className="lpv-badge tnum">{tags}</i></span>
        <span className="lpv-act"><Icon name="book" size={13} /><i className="lpv-badge tnum">{notes}</i></span>
        <span className="lpv-act"><Icon name="task" size={13} /></span>
        <span className="lpv-act"><Icon name="calendar" size={13} /></span>
      </div>
    </article>
  );
}

export function LinesPreview({ lib, plane }: { lib: Library; plane: Plane }) {
  const pipelines: Pipeline[] = lib.meta.pipelines ?? [];
  const shown =
    plane === "before"
      ? pipelines.filter((p) => p.status === "live")
      : [...pipelines].sort((a, b) => tabRank(a) - tabRank(b));

  const defaultId = plane === "before" ? LEAD_GEN : BROKER;
  const [picked, setPicked] = useState<string | null>(null);
  const activeId = picked && shown.some((p) => p.id === picked) ? picked : defaultId;
  const active = shown.find((p) => p.id === activeId) ?? shown[0];

  // auto-scroll the board left↔right (slow ping-pong), paused on hover/touch
  const boardRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = boardRef.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let dir = 1;
    let paused = false;
    let last = 0;
    const SPEED = 30; // px / second — gentle
    const tick = (t: number) => {
      if (!last) last = t;
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const max = el.scrollWidth - el.clientWidth;
      if (max > 6 && !paused) {
        let next = el.scrollLeft + dir * SPEED * dt;
        if (next >= max) {
          next = max;
          dir = -1;
        } else if (next <= 0) {
          next = 0;
          dir = 1;
        }
        el.scrollLeft = next;
      }
      raf = requestAnimationFrame(tick);
    };
    const pause = () => (paused = true);
    const resume = () => (paused = false);
    el.addEventListener("pointerenter", pause);
    el.addEventListener("pointerleave", resume);
    el.addEventListener("pointerdown", pause);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", pause);
      el.removeEventListener("pointerleave", resume);
      el.removeEventListener("pointerdown", pause);
    };
  }, [activeId, plane]);

  if (!active) return null;

  const baseName = cleanName(active.name).toLowerCase();
  const stages = [...active.stages]
    .sort((a, b) => a.position - b.position)
    .map((s) => ({ ...s, label: stageLabel(s.name) }))
    .filter((s) => s.label && s.label.toLowerCase().replace(/[^a-z ]/g, "").trim() !== baseName);

  return (
    <div className="lpv">
      <div className="lpv-tabs" role="tablist" aria-label="Pipelines">
        {shown.map((p) => {
          const on = p.id === activeId;
          const isNew = p.status === "proposed";
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={on}
              className={"lpv-tab" + (on ? " is-on" : "") + (isNew ? " is-new" : "")}
              onClick={() => setPicked(p.id)}
            >
              <span>{cleanName(p.name)}</span>
              {isNew && (
                <span className="lpv-newpill">
                  <Icon name="sparkle" size={11} /> New
                </span>
              )}
            </button>
          );
        })}
      </div>

      {plane === "before" && (
        <div className="lpv-note">
          <Icon name="warn" size={15} />
          <span>
            No asset-finance deal pipeline and no broker-onboarding pipeline — deals live in the
            Ambition mirror, not a board you control.
          </span>
        </div>
      )}

      {/* the kanban — auto-scrolls horizontally; no vertical scroll */}
      <div className="lpv-board" ref={boardRef}>
        <div className="lpv-cols">
          {stages.map((s, i) => {
            const deals = dealsFor(i, active.id);
            const total = deals.reduce((n, d) => n + d.value, 0);
            return (
              <div className="lpv-col" key={s.id}>
                <div
                  className={"lpv-colhead" + (plane === "after" ? " is-colour" : "")}
                  style={plane === "after" ? ({ ["--stage" as string]: s.color }) : undefined}
                >
                  <div className="lpv-colhead-row">
                    <span className="lpv-stage">{s.label}</span>
                    <Icon name="chevron" size={13} className="lpv-collapse" />
                  </div>
                  <div className="lpv-colmeta tnum">
                    {deals.length} {deals.length === 1 ? "opportunity" : "opportunities"} · {FMT(total)}
                  </div>
                </div>

                <div className="lpv-cards">
                  {deals.length === 0 ? (
                    <div className="lpv-empty">No deals</div>
                  ) : (
                    deals.map((d, k) => <DealCard d={d} key={k} />)
                  )}
                  <div className="lpv-add" aria-hidden="true">
                    <Icon name="plus" size={12} /> Add
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="lpv-foot">
        <Icon name="dot" size={14} />
        <span>
          <b>{stages.length}</b> stages
          {active.status === "proposed" ? " · proposed pipeline" : " · live pipeline"} · example cards, auto-scrolling
        </span>
      </div>
    </div>
  );
}
