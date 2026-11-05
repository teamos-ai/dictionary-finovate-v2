import { useState } from "react";
import type { Library } from "../../types";
import { type Plane } from "../../ecosystem";
import { Icon } from "../Icon";

/* ============================================================================
 * LinesPreview — a GoHighLevel deal-pipeline KANBAN, matched to the real GHL UI.
 *   • Coloured stage headers (stage colour + emoji + "N opportunities · AU$total")
 *   • Deal cards: name · owner avatar · Business name / Source / Loan type / Value
 *     + the GHL action-icon row (call · SMS · tags · notes · tasks · appts).
 *   BEFORE shows the live pipelines (greyed); AFTER leads with the two proposed
 *   Finance OS pipelines. Card data is illustrative PLACEHOLDER (swapped later) —
 *   the point is the layout matches GHL exactly and is locked across the audit.
 * ========================================================================== */

type Pipeline = NonNullable<Library["meta"]["pipelines"]>[number];

const BROKER = "pl-broker-onboarding-pipeline-proposed";
const ASSET = "pl-asset-finance-deal-pipeline-proposed";
const LEAD_GEN = "pl-1-lead-generation-pipeline";

const cleanName = (s: string) => s.replace(/\s*\(proposed\)\s*/i, "").trim();
const stageLabel = (s: string) => s.replace(/\s+/g, " ").trim(); // keep the emoji — it's part of the GHL look
const FMT = (v: number) => "AU$" + v.toLocaleString("en-AU") + ".00";

/* ---- illustrative placeholder deals (design is the deliverable; data swaps later) ---- */
interface Deal {
  name: string;
  business: string;
  source: string;
  loan: string;
  value: number;
  owner: string;
}
const POOL: Deal[] = [
  { name: "Regan Constructions Pty Ltd", business: "Regan Constructions Pty Ltd", source: "Existing client", loan: "Commercial loan", value: 57113, owner: "Karlie Scharfenberg" },
  { name: "Emma & Kyle Trebel", business: "Trebel Family Trust", source: "Client referral", loan: "Car loan", value: 639994, owner: "Leah Mardon" },
  { name: "Sean McBride — Increase", business: "McBride Holdings", source: "Client referral", loan: "Caravan finance", value: 678000, owner: "Sam Cole" },
  { name: "Tracy Regan — Ocean", business: "Ocean & Dening", source: "Existing client", loan: "Boat loan", value: 241456, owner: "Karlie Scharfenberg" },
  { name: "Esteem Property Trust", business: "Esteem Property Trust", source: "Networking", loan: "Commercial loan", value: 200000, owner: "Jordan Ellison" },
  { name: "Daizie & Tom Myers", business: "Myers Family Trust", source: "Website", loan: "Car loan", value: 144000, owner: "Leah Mardon" },
  { name: "Joshua Garland — INV", business: "PAYG", source: "Broker referral", loan: "Dirt-bike finance", value: 82000, owner: "Sam Cole" },
  { name: "Nautic Transport Pty Ltd", business: "Nautic Transport", source: "Existing client", loan: "Equipment finance", value: 126000, owner: "Karlie Scharfenberg" },
  { name: "The Holland Family Trust", business: "Holland Family Trust", source: "Client referral", loan: "Camper trailer", value: 50000, owner: "Jordan Ellison" },
  { name: "Renee Hay", business: "PAYG", source: "Website", loan: "Personal loan", value: 61000, owner: "Leah Mardon" },
  { name: "Sally & Scott McMurray", business: "Altura Funds", source: "Networking", loan: "Boat loan", value: 320000, owner: "Sam Cole" },
  { name: "Chris Commerford", business: "The Loans Suite Group", source: "Networking", loan: "Car loan", value: 48000, owner: "Jordan Ellison" },
];

const AV_HUES = [214, 32, 268, 158, 338, 46];
const initials = (name: string) =>
  name
    .replace(/[^A-Za-z &]/g, "")
    .split(/\s+/)
    .filter((p) => p && p !== "&")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
const hueOf = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return AV_HUES[h % AV_HUES.length];
};

/* varying card counts per stage, so the board reads like a real one */
const COUNTS = [2, 3, 1, 1, 0, 1, 2, 1, 1];
function dealsFor(stageIdx: number, pipelineId: string): Deal[] {
  const n = COUNTS[stageIdx % COUNTS.length];
  const base = (stageIdx * 3 + pipelineId.length) % POOL.length;
  const out: Deal[] = [];
  for (let k = 0; k < n; k++) out.push(POOL[(base + k) % POOL.length]);
  return out;
}
/* deterministic little activity badges (notes / tags), like the GHL card chips */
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

function DealCard({ d }: { d: Deal }) {
  const tags = badge(d.name, 7);
  const notes = badge(d.business, 13);
  return (
    <article className="lpv-card">
      <div className="lpv-card-top">
        <span className="lpv-dname">{d.name}</span>
        <span className="lpv-owner" style={{ ["--h" as string]: hueOf(d.owner) }} title={d.owner} aria-hidden="true">
          {initials(d.owner)}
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
  if (!active) return null;

  const baseName = cleanName(active.name).toLowerCase();
  const stages = [...active.stages]
    .sort((a, b) => a.position - b.position)
    .map((s) => ({ ...s, label: stageLabel(s.name) }))
    .filter((s) => s.label && s.label.toLowerCase().replace(/[^a-z ]/g, "").trim() !== baseName);

  return (
    <div className="lpv">
      {/* pipeline selector */}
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

      {/* the kanban */}
      <div className="lpv-board">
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
          {active.status === "proposed" ? " · proposed pipeline" : " · live pipeline"} · placeholder deal cards
        </span>
      </div>
    </div>
  );
}
