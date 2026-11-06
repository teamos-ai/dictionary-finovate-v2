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
        <p className="page-sub">
          The same cockpit — rebuilt on a model you own. Live signal to run on, a governed data
          model, automation on one spine, and deal flow you can track end-to-end.
        </p>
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
              One <b>two-track model</b> <span className="rc-dim">— who a contact IS, kept separate from onboarding</span>
            </li>
            <li>
              <b className="tnum">28</b> governed fields added <span className="rc-dim">— Relationship Type is the spine</span>
            </li>
            <li>
              <b>Zero</b> duplicate field keys <span className="rc-dim">— each entity modelled once</span>
            </li>
            <li>
              Custom values <b>populated &amp; owned</b> <span className="rc-dim">— no blank trigger links</span>
            </li>
          </ul>
        </article>

        {/* 3 — orchestrated automation */}
        <article className="rc-card">
          <div className="rc-head">
            <Icon name="workflow" size={16} /> Automation
          </div>
          <h3 className="rc-title">Orchestrated on one model</h3>
          <ul className="rc-stats">
            <li>
              <b className="tnum">7</b> workflows <span className="rc-dim">(WF-01 → 07) on one governed spine</span>
            </li>
            <li>
              They fire on <b>structure, not spelling</b> <span className="rc-dim">— a typo can't break the journey</span>
            </li>
            <li>
              One onboarding journey, one deal flow <span className="rc-dim">— no scattered folders</span>
            </li>
            <li>
              A governed <b>tag taxonomy</b> <span className="rc-dim">— onboarding, source, asset-type, product, deal</span>
            </li>
          </ul>
        </article>

        {/* 4 — purpose-built pipelines */}
        <article className="rc-card">
          <div className="rc-head">
            <Icon name="pipeline" size={16} /> Pipelines
          </div>
          <h3 className="rc-title">Two purpose-built flows</h3>
          <div className="rc-bar" role="img" aria-label="Two purpose-built pipelines carry the whole deal flow">
            <span className="rc-seg rc-k1" style={{ width: "50%" }} />
            <span className="rc-seg rc-k2" style={{ width: "50%" }} />
          </div>
          <ul className="rc-legend">
            <li>
              <i className="rc-k1" /> Asset Finance <b className="tnum">8</b> <span className="rc-dim">stages · the product you sell</span>
            </li>
            <li>
              <i className="rc-k2" /> Broker Onboarding <b className="tnum">8</b> <span className="rc-dim">stages · the partner journey</span>
            </li>
          </ul>
          <p className="rc-sub">
            Every deal sits in a stage that means something — the real flow is tracked end-to-end,
            not crammed into two of six.
          </p>
        </article>
      </div>
    </section>
  );
}
