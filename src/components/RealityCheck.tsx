import { Icon } from "./Icon";
import { EmptyDashboard } from "./EmptyDashboard";

/* ============================================================================
 * Current-State reality check — the four hard truths from the 2026-11-05 live,
 * read-only GoHighLevel verification. Renders on the BEFORE (Current) plane only
 * (gated by the caller), so it never appears on the Proposed State.
 * Every number traces to the frozen source of truth:
 *   Documents/ChatGPT/Finovate/verification-2026-11-05/  (read-only dossier)
 * ========================================================================== */
export function RealityCheck() {
  return (
    <section id="reality" className="reality page">
      <header className="page-head wrap">
        <div className="eyebrow">Current State · what we see</div>
        <h2 className="page-title">
          What we see <span className="accent">today</span>
        </h2>
        <p className="page-sub">
          Four things stood out when we went through your live GoHighLevel, read-only. None of this
          is a guess — it's what the account actually shows right now.
        </p>
      </header>

      {/* Their live dashboard, reading all zeros — the "no data to decide on" proof. */}
      <div className="wrap">
        <EmptyDashboard />
      </div>

      <div className="reality-grid wrap">
        {/* 1 — the empty cockpit */}
        <article className="rc-card">
          <div className="rc-head">
            <Icon name="grid" size={16} /> The cockpit
          </div>
          <h3 className="rc-title">Nothing to decide on</h3>
          <div className="rc-tiles">
            <div className="rc-tile">
              <span className="rc-n tnum">0%</span>
              <span className="rc-k">Conversion</span>
            </div>
            <div className="rc-tile">
              <span className="rc-n tnum">AU$0</span>
              <span className="rc-k">Opp. value</span>
            </div>
            <div className="rc-tile">
              <span className="rc-n tnum">AU$0</span>
              <span className="rc-k">Won revenue</span>
            </div>
          </div>
          <p className="rc-sub">
            Every dashboard widget reads zero for the last 30 days. There's no live signal for the
            owner to run the business on.
          </p>
        </article>

        {/* 2 — data health */}
        <article className="rc-card">
          <div className="rc-head">
            <Icon name="layers" size={16} /> Data health
          </div>
          <h3 className="rc-title">A CRM run like a spreadsheet</h3>
          <ul className="rc-stats">
            <li>
              <b className="tnum">74%</b> of custom values empty <span className="rc-dim">(60 / 81)</span>
            </li>
            <li>
              <b className="tnum">2</b> trigger links broken{" "}
              <span className="rc-dim">— point at a blank or missing value</span>
            </li>
            <li>
              <b className="tnum">27</b> duplicate field keys <span className="rc-dim">on the Application object</span>
            </li>
            <li>
              Key entities modelled <b>twice</b>{" "}
              <span className="rc-dim">— as contact fields AND custom objects</span>
            </li>
          </ul>
        </article>

        {/* 3 — automation chaos */}
        <article className="rc-card">
          <div className="rc-head">
            <Icon name="workflow" size={16} /> Automation
          </div>
          <h3 className="rc-title">Scattered, not orchestrated</h3>
          <ul className="rc-stats">
            <li>
              <b className="tnum">62</b> workflows across <b className="tnum">15</b> folders{" "}
              <span className="rc-dim">(3 the team didn't know existed)</span>
            </li>
            <li>
              Ambition Cloud logic split across <b className="tnum">3</b> folders
            </li>
            <li>
              One router — <b className="tnum">15,726</b> enrolled{" "}
              <span className="rc-dim">— sorts every record Settled / Not-Settled</span>
            </li>
            <li>
              Many fire on <b>tag spelling</b> <span className="rc-dim">— a typo quietly stops the journey</span>
            </li>
          </ul>
        </article>

        {/* 4 — pipeline usage */}
        <article className="rc-card">
          <div className="rc-head">
            <Icon name="pipeline" size={16} /> Pipelines
          </div>
          <h3 className="rc-title">97% of deals in 2 of 6</h3>
          <div className="rc-bar" role="img" aria-label="96.7% of 8,696 deals sit in just two pipelines">
            <span className="rc-seg rc-k1" style={{ width: "78.4%" }} />
            <span className="rc-seg rc-k2" style={{ width: "18.3%" }} />
            <span className="rc-seg rc-k3" style={{ width: "3.3%" }} />
          </div>
          <ul className="rc-legend">
            <li>
              <i className="rc-k1" /> AmbitionCloud <b className="tnum">78%</b>{" "}
              <span className="rc-dim">· 2 stages</span>
            </li>
            <li>
              <i className="rc-k2" /> Reactivation <b className="tnum">18%</b>
            </li>
            <li>
              <i className="rc-k3" /> Review · Lead Gen · GMR · Referral <b className="tnum">3%</b>
            </li>
          </ul>
          <p className="rc-sub">
            The detailed journey pipelines are nearly empty — the real deal flow can't be tracked
            end-to-end.
          </p>
        </article>
      </div>
    </section>
  );
}
