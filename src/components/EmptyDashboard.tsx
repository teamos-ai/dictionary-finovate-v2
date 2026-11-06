import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/* ============================================================================
 * EmptyDashboard — the client's live GoHighLevel dashboard, reading all zeros.
 * A faithful static port of Tumai's Figma Make design (scoped under .edash in
 * empty-dashboard.css), framed as a browser "screenshot" and scaled to fit, with
 * a hand-drawn "no data available" arrow. Shown only inside RealityCheck
 * (Current plane). It demonstrates that there's no live signal to decide on.
 * ========================================================================== */

const DESIGN_W = 1180;

type IconName =
  | "grid" | "chart" | "users" | "activity" | "settings" | "help" | "search"
  | "bell" | "chevron" | "calendar" | "arrow" | "plus" | "inbox" | "trend" | "more";

const iconPaths: Record<IconName, ReactNode> = {
  grid: (<><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>),
  chart: (<><path d="M4 19V9" /><path d="M10 19V5" /><path d="M16 19v-7" /><path d="M22 19H2" /></>),
  users: (<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>),
  activity: <path d="M3 12h4l2.5-7 5 14 2.5-7h4" />,
  settings: (<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21H10v-.08A1.7 1.7 0 0 0 8.95 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3v-4h.08A1.7 1.7 0 0 0 4.6 8.95a1.7 1.7 0 0 0-.34-1.88L4.2 7l2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3.05V3h4v.08a1.7 1.7 0 0 0 1.05 1.52 1.7 1.7 0 0 0 1.88-.34l.06-.06L19.82 7l-.06.06A1.7 1.7 0 0 0 19.4 9c.16.6.78 1 1.55 1H21v4h-.08a1.7 1.7 0 0 0-1.52 1Z" /></>),
  help: (<><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.6 2.6 0 1 1 4.13 2.1c-1 .73-1.63 1.18-1.63 2.4" /><path d="M12 17h.01" /></>),
  search: (<><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>),
  bell: (<><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>),
  chevron: <path d="m8 10 4 4 4-4" />,
  calendar: (<><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4M16 3v4M3 10h18" /></>),
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  inbox: (<><path d="M4 5h16v13H4z" /><path d="M4 14h5l2 2h2l2-2h5" /></>),
  trend: (<><path d="m4 15 5-5 4 4 7-8" /><path d="M15 6h5v5" /></>),
  more: (<><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>),
};

function DIcon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  );
}

const navItems: { label: string; icon: IconName }[] = [
  { label: "Launchpad", icon: "activity" }, { label: "Dashboard", icon: "grid" },
  { label: "Conversations", icon: "help" }, { label: "Calendars", icon: "calendar" },
  { label: "Contacts", icon: "users" }, { label: "Opportunities", icon: "chart" },
  { label: "Applicants", icon: "inbox" }, { label: "Applications", icon: "inbox" },
  { label: "Sellers", icon: "inbox" }, { label: "Referrers", icon: "inbox" },
  { label: "Brokers", icon: "inbox" }, { label: "Payments", icon: "activity" },
];
const toolsItems: { label: string; icon: IconName }[] = [
  { label: "AI Agents", icon: "trend" }, { label: "Marketing", icon: "arrow" },
  { label: "Automation", icon: "activity" }, { label: "Sites", icon: "grid" },
  { label: "Memberships", icon: "users" }, { label: "Media Storage", icon: "inbox" },
];

function EmptyState({ title, description, compact = false }: { title: string; description: string; compact?: boolean }) {
  return (
    <div className={`empty-state ${compact ? "empty-state--compact" : ""}`}>
      <div className="empty-state__icon"><DIcon name="inbox" size={22} /></div>
      <strong>{title}</strong>
      <span>{description}</span>
    </div>
  );
}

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

/** The dashboard board itself (static). */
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
            <div className="topbar__avatar">AS</div>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">Analytics overview</p>
              <h1>Good morning, Alex</h1>
              <p className="page-heading__subtitle">Your workspace is ready. Reporting will appear here as activity comes in.</p>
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
            {[
              { label: "Total revenue", icon: "trend" as IconName, value: "$0.00" },
              { label: "New customers", icon: "users" as IconName, value: "0" },
              { label: "Conversion rate", icon: "activity" as IconName, value: "0.0%" },
              { label: "Active opportunities", icon: "chart" as IconName, value: "0" },
            ].map((m) => (
              <article className="metric-card" key={m.label}>
                <div className="metric-card__top">
                  <span>{m.label}</span>
                  <div className="metric-icon"><DIcon name={m.icon} size={18} /></div>
                </div>
                <strong>{m.value}</strong>
                <p><span>—</span> No change for this period</p>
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
                  <div className="chart-empty">
                    <EmptyState compact title="No revenue data yet" description="Revenue will be plotted once transactions are recorded." />
                  </div>
                  <div className="x-labels"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div>
                </div>
              </div>
            </Card>

            <Card title="Pipeline status" subtitle="All opportunities" className="card--pipeline">
              <div className="donut-wrap">
                <div className="donut"><div><strong>0</strong><span>Opportunities</span></div></div>
                <div className="pipeline-legend">
                  <div><span className="dot dot--blue" /> Open <strong>0</strong></div>
                  <div><span className="dot dot--pale" /> Won <strong>0</strong></div>
                  <div><span className="dot dot--grey" /> Lost <strong>0</strong></div>
                </div>
              </div>
            </Card>

            <Card title="Recent activity" subtitle="Latest updates" className="card--activity">
              <EmptyState title="No activity to show" description="Customer and team activity will appear here." />
              <span className="text-button">View all activity <DIcon name="arrow" size={15} /></span>
            </Card>

            <Card title="Top sources" subtitle="Customer acquisition" className="card--sources">
              <EmptyState title="No sources recorded" description="Connect a source to understand where customers find you." />
              <span className="secondary-button"><DIcon name="plus" size={16} />Connect source</span>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

export function EmptyDashboard() {
  const stageRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [boardH, setBoardH] = useState<number | undefined>(undefined);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const inner = innerRef.current;
    if (!stage || !inner) return;
    const recompute = () => {
      const w = stage.clientWidth;
      const s = Math.min(1, w / DESIGN_W);
      const natH = inner.offsetHeight; // unaffected by the transform
      setScale(s);
      setBoardH(natH * s);
    };
    recompute();
    const ro = new ResizeObserver(recompute);
    ro.observe(stage);
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="rc-board-stage" ref={stageRef}>
      <div className="rc-chrome">
        <div className="rc-chrome-bar">
          <div className="rc-chrome-dots"><i /><i /><i /></div>
          <span className="rc-chrome-url">app.innovaladvisory.com.au · Dashboard</span>
        </div>
        <div className="rc-board" style={{ height: boardH }}>
          <div
            className="rc-board-inner edash"
            ref={innerRef}
            style={{ width: DESIGN_W, transform: `scale(${scale})` }}
          >
            <Board />
          </div>
        </div>
      </div>

      <div className="rc-nodata" aria-hidden="true">
        <span className="rc-nodata-text">no data available</span>
        <svg className="rc-nodata-arrow" viewBox="0 0 130 104" fill="none" stroke="currentColor"
          strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M120 8 C 104 30, 108 44, 78 58 C 54 69, 40 74, 20 90" />
          <path d="M20 90 l 20 -2" />
          <path d="M20 90 l 9 -18" />
        </svg>
      </div>
    </div>
  );
}
