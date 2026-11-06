import { Icon } from "./Icon";

/* ============================================================================
 * "Our impact solutions" — the Proposed-plane twin of BiggestConcerns. Every red
 * flag, answered: a green check-list in the "solution / tomorrow" voice. Renders
 * on the AFTER (Proposed) plane only (gated by the caller); reuses id="concerns"
 * so the bg-stage/scroll logic carries over.
 *
 * Each solution is the 1:1 answer to a current-state concern, composed from
 * what's already in the build (nav subAfter lines, proposed fields, WF-01→07).
 * No new facts — the ordering mirrors BiggestConcerns so the two planes line up.
 * ========================================================================== */

/** A green circle-check — the solution counterpart of the concerns' circle-X. */
function CheckCircle() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className="is-check">
      <circle cx="11" cy="11" r="8.4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7.4 11.2l2.5 2.5 4.7-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type Solution = { pre?: string; chip: string; post?: string };

/* Each entry answers the concern at the same index in BiggestConcerns. */
const SOLUTIONS: Solution[] = [
  { pre: "A GoHighLevel system", chip: "you own end-to-end", post: "— not a one-way mirror" },
  { pre: "A purpose-built", chip: "Asset Finance pipeline", post: "for the product you sell" },
  { pre: "Applications captured", chip: "natively in GoHighLevel", post: "— no WordPress hand-off" },
  { chip: "Every deal tracked", post: "across two purpose-built pipelines" },
  { pre: "A governed", chip: "tag taxonomy", post: "— onboarding, source, asset, product, deal" },
  { chip: "Custom values", post: "populated, owned and governed" },
  { pre: "One", chip: "two-track model", post: "— each entity modelled once" },
  { pre: "Client history captured in", chip: "structured fields", post: "— not typed into Notes" },
  { chip: "Contacts segmented", post: "by the governed model, not ad-hoc lists" },
  { pre: "The webinar funnel", chip: "actually built to run", post: "— not just tagged" },
  { pre: "A live cockpit with", chip: "real signal to decide on" },
  { chip: "Seven governed workflows", post: "(WF-01 → 07) on one spine" },
];

export function ImpactSolutions() {
  return (
    <section id="concerns" className="concerns concerns--solutions page">
      <header className="page-head wrap">
        <div className="eyebrow">Proposed State · the solution set</div>
        <h2 className="page-title">
          Our impact <span className="accent">solutions</span>
        </h2>
        <p className="page-sub">
          Every concern, answered — the system we build turns each red flag into a governed,
          owned part of your Finance OS.
        </p>
      </header>

      <div className="wrap">
        <div className="bc-card card">
          <div className="bc-head">
            <span className="bc-check" aria-hidden="true" />
            <span className="bc-head-label">Finance OS · GoHighLevel, tomorrow</span>
            <span className="bc-count mono tnum">{SOLUTIONS.length} solutions</span>
          </div>
          <ul className="bc-list">
            {SOLUTIONS.map((s, i) => (
              <li className="bc-row" key={i}>
                <span className="bc-ic">
                  <CheckCircle />
                </span>
                <span className="bc-text">
                  {s.pre ? <>{s.pre} </> : null}
                  <mark className="bc-chip">{s.chip}</mark>
                  {s.post ? <> {s.post}</> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
