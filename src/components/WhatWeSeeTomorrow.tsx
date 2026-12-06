import { Icon } from "./Icon";
import { FutureDashboard } from "./FutureDashboard";

/* ============================================================================
 * "What we see tomorrow" — the Proposed-plane twin of RealityCheck. The same
 * four lenses (cockpit · data · automation · pipelines), flipped from problem to
 * solved, in the green "solution" voice. Renders on the AFTER (Proposed) plane
 * only (gated by the caller); reuses id="reality" so the bg-stage/scroll logic
 * carries over (only one of the two ever mounts per plane).
 *
 * Composed from what's already in the build (nav subAfter lines, the proposed
 * fields, WF-01→07) — no new facts. Starting scaffold; data iterated later.
 * ========================================================================== */
export function WhatWeSeeTomorrow() {
  return (
    <section id="reality" className="reality reality--tomorrow page">
      <header className="page-head wrap">
        <div className="eyebrow">Proposed State · what we see</div>
        <h2 className="page-title">
          What we see <span className="accent">tomorrow</span>
        </h2>
        <p className="page-sub">Rebuilt on a model you own.</p>
      </header>

      {/* The same dashboard, alive — the visual promise of the solved system. */}
      <div className="wrap">
        <FutureDashboard />
      </div>

      <div className="reality-grid wrap">
        {/* 1 — a live cockpit */}
        <article className="rc-card">
          <div className="rc-head">
            <Icon name="grid" size={16} /> The cockpit
          </div>
          <h3 className="rc-title">A live command centre</h3>
          <div className="rc-tiles">
            <div className="rc-tile">
              <span className="rc-n tnum">Live</span>
              <span className="rc-k">Conversion</span>
            </div>
            <div className="rc-tile">
              <span className="rc-n tnum">Tracked</span>
              <span className="rc-k">Opp. value</span>
            </div>
            <div className="rc-tile">
              <span className="rc-n tnum">Reported</span>
              <span className="rc-k">Won revenue</span>
            </div>
          </div>
          <p className="rc-sub">
            Every widget reads from real pipeline and deal activity — one live signal the owner can
            actually run the business on.
          </p>
        </article>

        {/* 2 — governed data */}
        <article className="rc-card">
          <div className="rc-head">
            <Icon name="layers" size={16} /> Data health
          </div>
          <h3 className="rc-title">A governed data model</h3>
          <ul className="rc-stats">
            <li>
              GoHighLevel is your <b>source of truth</b> <span className="rc-dim">— applications lodged through Ambition</span>
            </li>
            <li>
              One governed <b>contact model</b>{" "}
              <span className="rc-dim">
                — Contact, Relationships, Customer Profile, Financial Overview, Engagement, Reviews &amp; Feedback,
                Preferences &amp; Consent, Source &amp; System
              </span>
            </li>
            <li>
              Client history in <b>structured fields</b> <span className="rc-dim">— not typed into Notes</span>
            </li>
            <li>
              <b>Custom values</b> populated, owned &amp; governed <span className="rc-dim">— no blank trigger links</span>
            </li>
          </ul>
        </article>

        {/* 3 — orchestrated automation */}
        <article className="rc-card">
          <div className="rc-head">
            <Icon name="workflow" size={16} /> Automation
          </div>
          <h3 className="rc-title">Orchestrated on one spine</h3>
          <ul className="rc-stats">
            <li>
              Automation folders mirror your <b>seven pipelines</b> <span className="rc-dim">— one shared structure</span>
            </li>
            <li>
              They fire on <b>structure, not spelling</b> <span className="rc-dim">— a typo can't break the journey</span>
            </li>
            <li>
              Shared functions in one <b>99 · Other</b> folder <span className="rc-dim">— sync, unsubscribes</span>
            </li>
            <li>
              A governed <b>tag taxonomy</b> <span className="rc-dim">— onboarding, source, asset-type, follow-up</span>
            </li>
          </ul>
        </article>

        {/* 4 — purpose-built pipelines (the seven-part spine) */}
        <article className="rc-card">
          <div className="rc-head">
            <Icon name="pipeline" size={16} /> Pipelines
          </div>
          <h3 className="rc-title">Seven purpose-built pipelines</h3>
          <div className="rc-bar" role="img" aria-label="Seven purpose-built pipelines carry the whole journey">
            {Array.from({ length: 7 }).map((_, i) => (
              <span
                key={i}
                className="rc-seg"
                style={{ width: "14.2857%", background: i % 2 ? "var(--accent-200)" : "var(--accent)" }}
              />
            ))}
          </div>
          <p className="rc-sub">
            <b>0</b> Lead Gen &amp; Qualify · <b>1</b> Referrals · <b>2</b> Sales · <b>3</b> Application ·{" "}
            <b>4</b> Settlements · <b>5</b> Client Care &amp; Advocacy · <b>6</b> Reactivation. Automation folders
            mirror the same seven, plus a shared <b>99 · Other</b>.
          </p>
        </article>
      </div>
    </section>
  );
}
