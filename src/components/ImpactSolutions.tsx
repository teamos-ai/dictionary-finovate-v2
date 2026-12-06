import { useState } from "react";
import { Icon } from "./Icon";

/* ============================================================================
 * "Our impact solutions" — the Proposed-plane twin of BiggestConcerns. Every red
 * flag, answered: a green check-list in the "solution / tomorrow" voice. Renders
 * on the AFTER (Proposed) plane only (gated by the caller); reuses id="concerns".
 *
 * Content is the approved 11-row table (Tumai, 6 Nov 2026 — see the Finovate
 * workspace IMPACT-SOLUTIONS-UPDATE handoff): one shared pipeline/automation row,
 * two forms feeding one opportunity, the governed contact model, and a few rows
 * carry a collapsed chevron with the supporting spine. No new facts.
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

type Solution = { pre?: string; chip: string; post?: string; detail?: string };

/* The approved solution set — each answers a current-state concern. */
const SOLUTIONS: Solution[] = [
  {
    pre: "GoHighLevel is your",
    chip: "source of truth",
    post: ", with applications lodged through Ambition.",
  },
  {
    chip: "Every deal tracked",
    post: " across seven purpose-built pipelines, with automation folders following the same structure.",
    detail:
      "0 Lead Gen & Qualify · 1 Referrals · 2 Sales · 3 Application · 4 Settlements · 5 Client Care & Advocacy · 6 Reactivation — automation folders mirror these seven, plus 99 Other for shared functions.",
  },
  {
    chip: "Finance Enquiry and Finance Application",
    post: " are built in GoHighLevel and add to the same opportunity.",
  },
  {
    pre: "Manage your",
    chip: "referral partner journey end to end",
    post: ", from enquiry and approval to referrals and ongoing support.",
    detail:
      "Leah's eight onboarding stages — New Enquiry → Contacted → Application Received → Documents Outstanding → Under Review → Approved/Activation → Active Referrer → On Hold/Declined — run on WF-01→07: enquiry capture, application + 8-item checklist, document chase, human review (Leah or Jamie), welcome, activation and first-referral nurture.",
  },
  {
    pre: "See the",
    chip: "application at a glance",
    post: " in each opportunity.",
    detail: "Purpose · Asset Purchase · Applicants · Employment & Income · Expenses · Assets · Liabilities · Deal & Status.",
  },
  {
    pre: "A governed",
    chip: "tag taxonomy",
    post: " for onboarding, lead source, asset type and application follow-up.",
  },
  { chip: "Custom values", post: " populated, owned and governed." },
  { pre: "Client history captured in", chip: "structured fields", post: " — not typed into Notes." },
  { chip: "Contacts segmented", post: " by the governed model, not ad-hoc lists." },
  {
    pre: "See the",
    chip: "relationship at a glance",
    post: " in each contact record.",
    detail:
      "Contact · Relationships · Customer Profile · Financial Overview · Engagement · Reviews & Feedback · Preferences & Consent · Source & System.",
  },
  { pre: "The webinar funnel", chip: "actually built to run", post: " — not just tagged." },
  { pre: "A live cockpit with", chip: "real signal to decide on" },
];

export function ImpactSolutions() {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const toggle = (i: number) => setOpen((o) => ({ ...o, [i]: !o[i] }));

  return (
    <section id="concerns" className="concerns concerns--solutions page">
      <header className="page-head wrap">
        <div className="eyebrow">Proposed State · the solution set</div>
        <h2 className="page-title">
          Our impact <span className="accent">solutions</span>
        </h2>
        <p className="page-sub">Every concern, answered.</p>
      </header>

      <div className="wrap">
        <div className="bc-card card">
          <div className="bc-head">
            <span className="bc-check" aria-hidden="true" />
            <span className="bc-head-label">Finance OS · GoHighLevel, tomorrow</span>
            <span className="bc-count mono tnum">{SOLUTIONS.length} solutions</span>
          </div>
          <ul className="bc-list">
            {SOLUTIONS.map((s, i) => {
              const isOpen = !!open[i];
              return (
                <li className={"bc-row" + (s.detail ? " bc-row--has-detail" : "")} key={i}>
                  <div className="bc-row-main">
                    <span className="bc-ic">
                      <CheckCircle />
                    </span>
                    <span className="bc-text">
                      {s.pre ? <>{s.pre} </> : null}
                      <mark className="bc-chip">{s.chip}</mark>
                      {s.post ? <>{s.post}</> : null}
                    </span>
                    {s.detail && (
                      <button
                        type="button"
                        className={"bc-toggle" + (isOpen ? " is-open" : "")}
                        aria-expanded={isOpen}
                        aria-label={isOpen ? "Hide detail" : "Show detail"}
                        onClick={() => toggle(i)}
                      >
                        <Icon name="chevdown" size={16} />
                      </button>
                    )}
                  </div>
                  {s.detail && isOpen && <div className="bc-detail mono">{s.detail}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
