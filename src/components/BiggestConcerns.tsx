/* ============================================================================
 * "Our biggest concerns" — a GoHighLevel-style red-flag checklist of the biggest
 * current-state problems the rebuild has to fix. Current (before) plane only.
 * Every flag traces to the frozen 2026-11-05 read-only verification.
 * ========================================================================== */

/** A red circle-X, matching the reference chart. */
function XCircle() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className="bc-x">
      <circle cx="11" cy="11" r="8.4" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M8.3 8.3l5.4 5.4M13.7 8.3l-5.4 5.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

type Concern = { pre?: string; chip: string; post?: string };

/* The biggest obstacles, each with its key phrase highlighted. */
const CONCERNS: Concern[] = [
  { pre: "The business runs on a", chip: "one-way mirror", post: "it doesn't own" },
  { pre: "No pipeline for the", chip: "product you actually sell" },
  { pre: "Application forms run on", chip: "WordPress, not GoHighLevel" },
  { chip: "97% of deals", post: "crammed into 2 of 6 pipelines" },
  { chip: "44 ad-hoc tags", post: "with no tagging system" },
  { chip: "74% of settings", post: "sit empty" },
  { pre: "The same data", chip: "modelled twice" },
  { pre: "Client history", chip: "typed by hand", post: "into Notes" },
  { chip: "15,814 contacts", post: "sorted by smart lists that don't make sense" },
  { pre: "Tags point to a", chip: "webinar funnel", post: "— but no real build to run it" },
  { pre: "A cockpit with", chip: "nothing to decide on" },
  { chip: "62 workflows", post: "across 15 chaotic folders" },
];

export function BiggestConcerns() {
  return (
    <section id="concerns" className="concerns page">
      <header className="page-head wrap">
        <div className="eyebrow">Current State · the punch-list</div>
        <h2 className="page-title">
          Our biggest <span className="accent">concerns</span>
        </h2>
        <p className="page-sub">
          The problems the rebuild has to fix — every one found in your live GoHighLevel, not a guess.
        </p>
      </header>

      <div className="wrap">
        <div className="bc-card card">
          <div className="bc-head">
            <span className="bc-check" aria-hidden="true" />
            <span className="bc-head-label">Finovate · GoHighLevel, today</span>
            <span className="bc-count mono tnum">{CONCERNS.length} red flags</span>
          </div>
          <ul className="bc-list">
            {CONCERNS.map((c, i) => (
              <li className="bc-row" key={i}>
                <span className="bc-ic">
                  <XCircle />
                </span>
                <span className="bc-text">
                  {c.pre ? <>{c.pre} </> : null}
                  <mark className="bc-chip">{c.chip}</mark>
                  {c.post ? <> {c.post}</> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
