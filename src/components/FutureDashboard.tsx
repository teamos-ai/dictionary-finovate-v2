import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { DESIGN_W, DIcon, navItems, toolsItems, type IconName } from "./EmptyDashboard";

/* ============================================================================
 * FutureDashboard — the Proposed-plane twin of EmptyDashboard: the SAME GHL
 * dashboard shell, but ALIVE. Metrics populated, revenue plotted, pipeline
 * filled — the visual promise of the solved system. Green ("solution") accents
 * via the .edash--future modifier (future-dashboard.css); the base .edash layout
 * + the .rc-board browser frame are shared with EmptyDashboard.
 *
 * STARTING SCAFFOLD (Tumai, 2026-11-06): the figures here are illustrative of a
 * live cockpit, not audit facts — the real proposed dashboard is iterated later.
 * ========================================================================== */

function Card({ title, subtitle, children, className = "" }: { title: string; subtitle?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      <div className="card__header">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <span className="icon-button icon-button--small" aria-hidden="true"><DIcon name="more" size={18} /></span>
      </div>
      {children}
    </section>
  );
}

const METRICS: { label: string; icon: IconName; value: string; delta: string }[] = [
  { label: "Total revenue", icon: "trend", value: "$128k", delta: "+18.2%" },
  { label: "New customers", icon: "users", value: "214", delta: "+24" },
  { label: "Conversion rate", icon: "activity", value: "32.4%", delta: "+6.1%" },
  { label: "Active opportunities", icon: "chart", value: "96", delta: "+12" },
];

/* illustrative weekly revenue — a rising line (0..1 of the plot height) */
const LINE = [0.22, 0.34, 0.3, 0.48, 0.56, 0.72, 0.88];
const linePoints = (w: number, h: number) =>
  LINE.map((v, i) => `${(i / (LINE.length - 1)) * w},${h - v * h}`).join(" ");

const ACTIVITY: { who: string; what: string; icon: IconName }[] = [
  { who: "Jordan Ellison", what: "Application received", icon: "inbox" },
  { who: "Priya Nandra", what: "Documents verified", icon: "activity" },
  { who: "Marcus Lee", what: "Partner approved", icon: "users" },
];
const SOURCES: { label: string; pct: number }[] = [
  { label: "Referral partners", pct: 48 },
  { label: "Webinar funnel", pct: 31 },
  { label: "Website", pct: 21 },
];

function Board() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand__legacy">NORTH.</div>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-switcher__icon"><DIcon name="users" size={14} /></div>
          <div>
            <strong>Finovate</strong>
            <span>Helensvale, QLD</span>
          </div>
          <DIcon name="chevron" size={14} />
        </div>
        <label className="sidebar-search">
          <DIcon name="search" size={14} />
          <input aria-label="Search navigation" placeholder="Search" readOnly tabIndex={-1} />
          <kbd>⌘K</kbd>
        </label>
        <nav className="nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <span key={item.label} className={item.label === "Dashboard" ? "nav__item nav__item--active" : "nav__item"}>
              <DIcon name={item.icon} size={16} />
              <span>{item.label}</span>
            </span>
          ))}
          <div className="nav__divider" />
          {toolsItems.map((item) => (
            <span key={item.label} className="nav__item">
              <DIcon name={item.icon} size={16} />
              <span>{item.label}</span>
            </span>
          ))}
        </nav>
        <div className="sidebar__bottom">
          <span className="nav__item"><DIcon name="settings" size={16} /><span>Settings</span></span>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="search">
            <DIcon name="search" size={18} />
            <input aria-label="Search" placeholder="Search anything..." readOnly tabIndex={-1} />
            <kbd>⌘ K</kbd>
          </div>
          <div className="topbar__actions">
            <span className="icon-button" aria-hidden="true">
              <DIcon name="bell" size={19} />
              <span className="notification-dot" />
            </span>
            <div className="topbar__avatar">LR</div>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">Analytics overview</p>
              <h1>Good morning, Leah</h1>
              <p className="page-heading__subtitle">Your command centre is live — here's the business at a glance.</p>
            </div>
            <div className="page-heading__actions">
              <label className="select-control">
                <DIcon name="calendar" size={17} />
                <select defaultValue="Last 30 days" aria-label="Date range" tabIndex={-1}>
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last quarter</option>
                </select>
                <DIcon name="chevron" size={15} />
              </label>
              <span className="primary-button"><DIcon name="plus" size={17} />Create report</span>
            </div>
          </div>

          <div className="metrics">
            {METRICS.map((m) => (
              <article className="metric-card" key={m.label}>
                <div className="metric-card__top">
                  <span>{m.label}</span>
                  <div className="metric-icon"><DIcon name={m.icon} size={18} /></div>
                </div>
                <strong>{m.value}</strong>
                <p className="metric-delta"><DIcon name="trend" size={13} /> {m.delta} this period</p>
              </article>
            ))}
          </div>

          <div className="dashboard-grid">
            <Card title="Revenue overview" subtitle="Last 30 days" className="card--revenue">
              <div className="chart-legend"><span /> Revenue</div>
              <div className="line-chart">
                <div className="y-labels"><span>$40k</span><span>$30k</span><span>$20k</span><span>$10k</span><span>$0</span></div>
                <div className="chart-field">
                  <i /><i /><i /><i /><i />
                  <svg className="fd-spark" viewBox="0 0 100 48" preserveAspectRatio="none" aria-hidden="true">
                    <polyline className="fd-spark-fill" points={`0,48 ${linePoints(100, 48)} 100,48`} />
                    <polyline className="fd-spark-line" points={linePoints(100, 48)} />
                  </svg>
                  <div className="x-labels"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div>
                </div>
              </div>
            </Card>

            <Card title="Pipeline status" subtitle="All opportunities" className="card--pipeline">
              <div className="donut-wrap">
                <div className="donut donut--live"><div><strong>96</strong><span>Opportunities</span></div></div>
                <div className="pipeline-legend">
                  <div><span className="dot dot--blue" /> Open <strong>58</strong></div>
                  <div><span className="dot dot--ok" /> Won <strong>31</strong></div>
                  <div><span className="dot dot--grey" /> Lost <strong>7</strong></div>
                </div>
              </div>
            </Card>

            <Card title="Recent activity" subtitle="Latest updates" className="card--activity">
              <ul className="fd-activity">
                {ACTIVITY.map((a) => (
                  <li key={a.who}>
                    <span className="fd-activity-ic"><DIcon name={a.icon} size={14} /></span>
                    <span className="fd-activity-txt"><strong>{a.what}</strong><span>{a.who}</span></span>
                  </li>
                ))}
              </ul>
              <span className="text-button">View all activity <DIcon name="arrow" size={15} /></span>
            </Card>

            <Card title="Top sources" subtitle="Customer acquisition" className="card--sources">
              <ul className="fd-sources">
                {SOURCES.map((s) => (
                  <li key={s.label}>
                    <span className="fd-source-row"><span>{s.label}</span><b className="tnum">{s.pct}%</b></span>
                    <span className="fd-source-track"><span className="fd-source-fill" style={{ width: `${s.pct}%` }} /></span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

export function FutureDashboard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.78);

  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const recompute = () => setScale(board.clientWidth / DESIGN_W);
    recompute();
    const ro = new ResizeObserver(recompute);
    ro.observe(board);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="rc-board-outer">
      <div className="rc-board-stage">
        <div className="rc-chrome">
          <div className="rc-chrome-bar">
            <div className="rc-chrome-dots"><i /><i /><i /></div>
            <span className="rc-chrome-url">app.financeos.au · Dashboard</span>
          </div>
          <div className="rc-board" ref={boardRef}>
            <div className="rc-board-inner edash edash--future" style={{ width: DESIGN_W, transform: `scale(${scale})` }}>
              <Board />
            </div>
          </div>
        </div>
      </div>

      <div className="rc-live" aria-hidden="true">
        <span className="rc-live-text">Live signal<br />to run the business&nbsp;on.</span>
        <svg className="rc-live-arrow" viewBox="0 0 180 120" fill="none" stroke="currentColor"
          strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          {/* one clean curved line — dips low, then points up at the board */}
          <path d="M160 14 C 156 70, 104 104, 30 90" />
          <path d="M30 90 l 14 11" />
          <path d="M30 90 l 18 -4" />
        </svg>
      </div>
    </div>
  );
}
