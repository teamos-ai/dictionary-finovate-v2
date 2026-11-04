import { useState } from "react";
import type { Library } from "../../types";
import { type Plane } from "../../ecosystem";
import { Icon } from "../Icon";

/* ============================================================================
 * Lines — a GoHighLevel pipeline kanban.
 *   BEFORE: only the 6 live pipelines are selectable (grey / tired), with the
 *           amber note about there being no deal or onboarding line to control.
 *   AFTER:  the two proposed Finance OS lines join, badged "New", in vivid
 *           Atlas Blue — Broker Onboarding (default) + Asset Finance.
 * Stage bars take their colour from the real pipeline data on the AFTER plane;
 * on BEFORE they fall back to a tired grey token so the board reads as "today".
 * Cards are illustrative sample data — no revenue is invented (every deal AU$0).
 * ========================================================================== */

type Pipeline = NonNullable<Library["meta"]["pipelines"]>[number];

const LEAD_GEN = "pl-1-lead-generation-pipeline";
const BROKER = "pl-broker-onboarding-pipeline-proposed";
const ASSET = "pl-asset-finance-deal-pipeline-proposed";

/* strip trailing emoji / symbols GHL stage names carry, then tidy whitespace */
const EMOJI =
  /[\u{1F000}-\u{1FAFF}\u{2190}-\u{21FF}\u{2300}-\u{23FF}\u{2460}-\u{24FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}\u{1F1E6}-\u{1F1FF}]/gu;
const cleanStage = (s: string) => s.replace(EMOJI, "").replace(/\s+/g, " ").trim();
const cleanName = (s: string) => s.replace(/\s*\(proposed\)\s*/i, "").trim();

/* broker-onboarding wiring: each stage → its linked tag + workflow (by stage no.) */
const BROKER_WIRING: Record<string, { tag?: string; wf?: string }> = {
  "01": { tag: "partner-prospect", wf: "WF-01" },
  "02": { wf: "WF-01" },
  "03": { wf: "WF-02" },
  "04": { tag: "partner-docs-outstanding", wf: "WF-03" },
  "05": { wf: "WF-04" },
  "06": { tag: "partner-approved", wf: "WF-05" },
  "07": { tag: "partner-engaged", wf: "WF-06/07" },
  "08": { tag: "partner-on-hold" },
};

/* illustrative sample cards, aligned to each pipeline's cleaned stage order */
type Deal = { name: string; asset?: string };
const DEALS: Record<string, Deal[][]> = {
  [LEAD_GEN]: [
    [{ name: "A. Nguyen" }, { name: "Riverside Pty Ltd" }],
    [{ name: "J. Patel" }],
    [{ name: "M. Rossi" }, { name: "K. Zhang" }],
    [{ name: "Coastline Co" }],
    [{ name: "D. Okafor" }],
    [{ name: "S. Brown" }],
    [],
  ],
  [BROKER]: [
    [{ name: "Horizon Brokers" }, { name: "P. Andersson" }],
    [{ name: "Delta Advisory" }],
    [{ name: "Summit Finance Co" }],
    [{ name: "R. Kaur" }],
    [{ name: "Meridian Group" }],
    [{ name: "Apex Partners" }],
    [{ name: "Northwind Brokers" }, { name: "L. Ferrari" }],
    [{ name: "Oldfield & Co" }],
  ],
  [ASSET]: [
    [
      { name: "Riverside Haulage", asset: "Motor vehicle" },
      { name: "Delta Logistics", asset: "Equipment" },
    ],
    [{ name: "Coastline Marine", asset: "Marine" }],
    [{ name: "Summit Earthworks", asset: "Yellow goods" }],
    [{ name: "Harbour Freight Co", asset: "Motor vehicle" }],
    [{ name: "Apex Plant Hire", asset: "Equipment" }],
    [{ name: "Blue Water Charters", asset: "Marine" }],
    [{ name: "Northwind Transport", asset: "Motor vehicle" }],
    [{ name: "Meridian Trades", asset: "Equipment" }],
  ],
};

/* deterministic filler for the secondary live pipelines */
const POOL: Deal[] = [
  { name: "A. Nguyen" },
  { name: "Riverside Pty Ltd" },
  { name: "J. Patel" },
  { name: "M. Rossi" },
  { name: "Coastline Co" },
  { name: "D. Okafor" },
  { name: "K. Zhang" },
  { name: "S. Brown" },
  { name: "R. Kaur" },
  { name: "T. Walker" },
];
const FILL_COUNTS = [2, 1, 1, 2, 1, 0, 1, 1, 2, 1];
function fillerDeals(i: number): Deal[] {
  const n = FILL_COUNTS[i % FILL_COUNTS.length];
  const out: Deal[] = [];
  for (let k = 0; k < n; k++) out.push(POOL[(i * 2 + k) % POOL.length]);
  return out;
}

function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .map((p) => p.replace(/[^A-Za-z0-9]/g, "")[0])
    .filter(Boolean);
  return ((letters[0] || "") + (letters[1] || "")).toUpperCase();
}

/* After-plane tab order: the two proposed lines lead (Broker first, then Asset),
 * so the active Broker-Onboarding tab is visible, not scrolled off behind the
 * six live pipelines. Array.sort is stable, so live lines keep their data order. */
const tabRank = (p: Pipeline) => {
  if (p.id === BROKER) return 0;
  if (p.id === ASSET) return 1;
  if (p.status === "proposed") return 2;
  return 3;
};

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

  const proposed = active.status === "proposed";
  const isBroker = active.id === BROKER;
  const baseName = cleanName(active.name).toLowerCase();

  // sort by position, clean labels, and drop the junk stage that duplicates the
  // pipeline name (the broker-onboarding feed carries one at position 0)
  const stages = [...active.stages]
    .sort((a, b) => a.position - b.position)
    .map((s) => ({ ...s, label: cleanStage(s.name) }))
    .filter((s) => s.label && s.label.toLowerCase() !== baseName);

  const cardsFor = (i: number): Deal[] => {
    const set = DEALS[active.id];
    return set ? set[i] ?? [] : fillerDeals(i);
  };

  return (
    <div className="lpv">
      {/* pipeline selector — horizontal, scrollable tabs */}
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
            No asset-finance deal pipeline and no broker-onboarding pipeline — deals live
            in the Ambition mirror, not a board you control.
          </span>
        </div>
      )}

      {/* the kanban — columns scroll horizontally */}
      <div className="lpv-board">
        <div className="lpv-cols">
          {stages.map((s, i) => {
            const deals = cardsFor(i);
            const num = s.label.match(/^(\d{2})\b/)?.[1];
            const wire = isBroker && num ? BROKER_WIRING[num] : undefined;
            return (
              <div className="lpv-col" key={s.id}>
                <div
                  className="lpv-bar"
                  style={plane === "after" ? { background: s.color } : undefined}
                />
                <div className="lpv-colhead">
                  <div className="lpv-colrow">
                    <span className="lpv-stage">{s.label}</span>
                    <span className="lpv-count tnum">{deals.length}</span>
                  </div>
                  <div className="lpv-colmeta tnum">AU$0</div>
                  {wire && (wire.tag || wire.wf) && (
                    <div className="lpv-wire">
                      {wire.tag && (
                        <span className="lpv-wire-tag">
                          <Icon name="tag" size={11} />
                          {wire.tag}
                        </span>
                      )}
                      {wire.wf && (
                        <span className="lpv-wire-wf">
                          <Icon name="workflow" size={11} />
                          {wire.wf}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="lpv-cards">
                  {deals.length === 0 ? (
                    <div className="lpv-empty">No deals</div>
                  ) : (
                    deals.map((d, k) => (
                      <article className="lpv-card" key={k}>
                        <div className="lpv-cardtop">
                          <span className="lpv-dname">{d.name}</span>
                          <span className="lpv-dots" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                          </span>
                        </div>
                        {d.asset && <span className="lpv-asset">{d.asset}</span>}
                        <div className="lpv-cardfoot">
                          <span className="lpv-avatar" aria-hidden="true">
                            {initials(d.name)}
                          </span>
                          <span className="lpv-val tnum">AU$0</span>
                        </div>
                      </article>
                    ))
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
          {proposed ? " · proposed pipeline" : " · live pipeline"}
          {isBroker ? " · each stage wired to a tag + workflow" : ""} · sample cards
        </span>
      </div>
    </div>
  );
}
