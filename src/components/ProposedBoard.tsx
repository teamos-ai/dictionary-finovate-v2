import { useState, type ReactNode } from "react";

/* ProposedBoard — the real proposed GoHighLevel "pipeline performance" dashboard
 * (live data), ported from Tumai's Figma Make export. Styling is scoped under
 * .pdash (proposed-dashboard.css); rendered inside FutureDashboard's browser
 * frame on the Proposed plane's "What we see tomorrow" section. */

type IconName =
  | "activity"
  | "academy"
  | "ads"
  | "arrow"
  | "automation"
  | "base"
  | "bell"
  | "calendar"
  | "chevron"
  | "contacts"
  | "forms"
  | "grid"
  | "help"
  | "message"
  | "payments"
  | "pipeline"
  | "products"
  | "search"
  | "settings"
  | "sliders"
  | "team";

const iconPaths: Record<IconName, ReactNode> = {
  activity: (
    <>
      <path d="M3 12h4l2-5 4 10 2-5h6" />
    </>
  ),
  academy: (
    <>
      <path d="M4 5h16v14H4z" />
      <path d="M8 5v14M12 5v14M16 5v14" />
    </>
  ),
  ads: (
    <>
      <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
    </>
  ),
  arrow: (
    <>
      <path d="m9 18 6-6-6-6" />
    </>
  ),
  automation: (
    <>
      <path d="m12 2 1.4 4.2L17 4l-1.2 4.3L20 9l-4 2 3 3-4.5-.6.5 4.6-3-3-3 3 .5-4.6L5 14l3-3-4-2 4.2-.7L7 4l3.6 2.2z" />
    </>
  ),
  base: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4M17 3v4M3 10h18" />
    </>
  ),
  chevron: (
    <>
      <path d="m8 10 4 4 4-4" />
    </>
  ),
  contacts: (
    <>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20c.7-4 3-6 7-6s6.3 2 7 6" />
    </>
  ),
  forms: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.8 9a2.3 2.3 0 1 1 3.3 2.1c-.8.4-1.1.9-1.1 1.9M12 17h.01" />
    </>
  ),
  message: (
    <>
      <path d="M4 5h16v12H8l-4 4z" />
      <path d="M8 9h8M8 13h5" />
    </>
  ),
  payments: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h3" />
    </>
  ),
  pipeline: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 15l3-4 3 2 4-5" />
    </>
  ),
  products: (
    <>
      <path d="m12 3 8 4v10l-8 4-8-4V7z" />
      <path d="m4 7 8 4 8-4M12 11v10" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path
        d="M19 13.5v-3l-2-.7-.8-1.9.9-1.9-2.1-2.1-1.9.9-1.9-.8-.7-2h-3l-.7 2-1.9.8-1.9-.9L.9 6 1.8 8l-.8 1.9-2 .7v3l2 .7.8 1.9-.9 1.9L3 20.1l1.9-.9 1.9.8.7 2h3l.7-2 1.9-.8 1.9.9 2.1-2.1-.9-1.9.8-1.9z"
        transform="scale(.82) translate(2.6 2.6)"
      />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </>
  ),
  team: (
    <>
      <circle cx="9" cy="9" r="3" />
      <circle cx="17" cy="10" r="2" />
      <path d="M3 20c.5-4 2.5-6 6-6s5.5 2 6 6M15 15c3 0 4.8 1.7 5 5" />
    </>
  ),
};

function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

const primaryNav: [string, IconName][] = [
  ["Messages", "message"],
  ["Calendars", "calendar"],
  ["Contacts", "contacts"],
  ["Forms", "forms"],
  ["Pipelines", "pipeline"],
  ["Products", "products"],
  ["Builders", "grid"],
  ["Posts", "forms"],
  ["Automations", "automation"],
];

const secondaryNav: [string, IconName][] = [
  ["Ads", "ads"],
  ["Payments", "payments"],
  ["Team", "team"],
  ["Base", "base"],
  ["Academy", "academy"],
];

function NavItem({
  label,
  icon,
  active,
  onClick,
}: {
  label: string;
  icon: IconName;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button className={`nav-item${active ? " active" : ""}`} onClick={onClick}>
      <span className="nav-icon">
        <Icon name={icon} size={14} />
      </span>
      <span>{label}</span>
      <span className="nav-arrow">
        <Icon name="arrow" size={15} />
      </span>
    </button>
  );
}

function Sidebar() {
  const [active, setActive] = useState("Team");
  return (
    <aside className="sidebar">
      <div className="brand-mark">
        <img src={`${import.meta.env.BASE_URL}assets/finance-os-icon.png`} alt="Finance OS" />
      </div>
      <button className="account-switch">
        <span className="account-avatar">360</span>
        <span className="account-copy">
          <strong>Finovate</strong>
          <small>Queensland</small>
        </span>
        <span className="switch-caret">
          ⌃<br />⌄
        </span>
      </button>
      <div className="search-row">
        <div className="search-box">
          <Icon name="search" size={14} />
          <span>Search</span>
          <kbd>⌘ K</kbd>
        </div>
        <button className="quick-button" aria-label="Quick actions">
          ⚡
        </button>
      </div>
      <nav className="sidebar-nav" aria-label="Primary">
        {primaryNav.map(([label, icon]) => (
          <NavItem
            key={label}
            label={label}
            icon={icon}
            active={active === label}
            onClick={() => setActive(label)}
          />
        ))}
        <div className="nav-divider" />
        {secondaryNav.map(([label, icon]) => (
          <NavItem
            key={label}
            label={label}
            icon={icon}
            active={active === label}
            onClick={() => setActive(label)}
          />
        ))}
      </nav>
      <button className="settings-link">
        <Icon name="settings" size={17} />
        <span>Settings</span>
      </button>
      <button className="collapse-button" aria-label="Collapse sidebar">
        ‹
      </button>
    </aside>
  );
}

function PipelineFilter({ compact = false, label }: { compact?: boolean; label?: string }) {
  return (
    <button className={`filter-button${compact ? " compact" : ""}`}>
      <span className="status-dot" />
      <span>{label ?? (compact ? "Client Fulfilment" : "6 · Client Fulfilment")}</span>
      <Icon name="chevron" size={14} />
    </button>
  );
}

function Card({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`card ${className}`}>
      <div className="card-head">
        <div>
          <div className="card-title">{title}</div>
          {subtitle && <div className="card-subtitle">{subtitle}</div>}
        </div>
        <button className="icon-button" aria-label={`Configure ${title}`}>
          <Icon name="sliders" size={16} />
        </button>
      </div>
      {children}
    </section>
  );
}

function Donut({
  type,
  center,
  label,
}: {
  type: "status" | "conversion" | "stages";
  center: string;
  label?: string;
}) {
  return (
    <div className="donut-wrap">
      <div className={`donut ${type}`}>
        <div className="donut-center">
          <strong>{center}</strong>
          {label && <small>{label}</small>}
        </div>
      </div>
    </div>
  );
}

const stages = [
  {
    name: "Lodgement",
    value: "A$62.44K",
    width: 100,
    color: "blue",
    cumulative: "100.00%",
    next: "100.00%",
  },
  {
    name: "Waiting for Dental Quote",
    value: "A$51.44K",
    width: 82.6,
    color: "cyan",
    cumulative: "82.61%",
    next: "82.61%",
  },
  {
    name: "Preparing Paperwork",
    value: "A$51.44K",
    width: 78.3,
    color: "indigo",
    cumulative: "78.26%",
    next: "94.74%",
  },
  {
    name: "READY · HOLD",
    value: "A$38.2K",
    width: 60.9,
    color: "violet",
    cumulative: "60.87%",
    next: "77.78%",
  },
  {
    name: "Ready to Submit",
    value: "A$38.2K",
    width: 60.9,
    color: "deepblue",
    cumulative: "60.87%",
    next: "100.00%",
  },
  {
    name: "Submitted",
    value: "A$38.2K",
    width: 60.9,
    color: "aqua",
    cumulative: "60.87%",
    next: "100.00%",
  },
  {
    name: "Follow Up",
    value: "A$30.8K",
    width: 47.8,
    color: "sky",
    cumulative: "47.83%",
    next: "78.57%",
  },
  {
    name: "Approved",
    value: "A$30.8K",
    width: 47.8,
    color: "lightblue",
    cumulative: "47.83%",
    next: "100.00%",
  },
  {
    name: "Declined",
    value: "A$30.8K",
    width: 47.8,
    color: "pale",
    cumulative: "47.83%",
    next: "100.00%",
  },
];

function Funnel() {
  return (
    <Card title="Funnel" subtitle="Status change" className="funnel-card">
      <div className="card-toolbar">
        <PipelineFilter label="Applications" />
      </div>
      <div className="funnel-content">
        <div className="funnel-bars">
          <div className="funnel-axis">
            <span>0</span>
            <span>5</span>
            <span>10</span>
            <span>15</span>
            <span>20</span>
            <span>25</span>
          </div>
          {stages.map((stage, index) => (
            <div className="funnel-row" key={stage.name}>
              <div className={`funnel-bar ${stage.color}`} style={{ width: `${stage.width}%` }}>
                <span className="stage-index">#{index + 1}</span>
                <span className="stage-name">{stage.name}</span>
                <strong>{stage.value}</strong>
              </div>
            </div>
          ))}
        </div>
        <div className="conversion-column">
          <div className="column-heading">Cumulative</div>
          {stages.map((stage) => (
            <span key={stage.name}>{stage.cumulative}</span>
          ))}
        </div>
        <div className="conversion-column">
          <div className="column-heading">
            Next step
            <br />
            conversion
          </div>
          {stages.map((stage) => (
            <span key={stage.name}>{stage.next}</span>
          ))}
        </div>
      </div>
    </Card>
  );
}

function OpportunityValue() {
  return (
    <Card title="Opportunity value" subtitle="All active pipelines" className="value-card">
      <div className="card-toolbar value-toolbar">
        <button className="select-button">
          All pipelines <Icon name="chevron" size={14} />
        </button>
        <div className="period-toggle">
          <button className="selected">30D</button>
          <button>90D</button>
          <button>12M</button>
        </div>
      </div>
      <div className="value-body">
        <div className="bar-chart">
          <div className="chart-grid">
            {[0, 1, 2, 3, 4, 5, 6].map((item) => (
              <i key={item} />
            ))}
          </div>
          <div className="hbar">
            <span>Lost</span>
            <b style={{ width: "11%" }} />
          </div>
          <div className="hbar">
            <span>Won</span>
            <b style={{ width: "84%" }} />
          </div>
          <div className="hbar">
            <span>Open</span>
            <b style={{ width: "89%" }} />
          </div>
          <div className="chart-labels">
            <span>A$0</span>
            <span>A$10K</span>
            <span>A$20K</span>
            <span>A$30K</span>
            <span>A$35K</span>
          </div>
        </div>
        <div className="value-total">
          <small>Total revenue</small>
          <strong>A$62.44K</strong>
          <span className="positive">↑ 12.4%</span>
        </div>
      </div>
    </Card>
  );
}

function Legend() {
  const legendStageNames = [
    "Document Collection",
    "Waiting for Dental Quote",
    "Preparing ATO Paperwork",
    "READY · HOLD",
    "Ready to Submit",
    "Submitted",
    "ATO Follow Up",
  ];

  return (
    <div className="stage-legend">
      {stages.slice(0, 7).map((stage, index) => (
        <div className="legend-row" key={stage.name}>
          <i className={stage.color} />
          <span>
            <strong>
              #{index + 1} {legendStageNames[index]}
            </strong>
            <small>
              {index === 0
                ? "A$11K (17.39%) · 4"
                : index === 2
                  ? "A$13.24K (17.39%) · 4"
                  : index === 5
                    ? "A$7.4K (13.04%) · 3"
                    : "A$0 (0.00%) · 0"}
            </small>
          </span>
        </div>
      ))}
      <div className="legend-pagination">
        <span>1 / 2</span>
        <button aria-label="Next legend page">
          <Icon name="arrow" size={14} />
        </button>
      </div>
    </div>
  );
}

export function ProposedBoard() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="workspace">
        <header className="topbar">
          <div>
            <div className="eyebrow">TEAM / ANALYTICS</div>
            <div className="page-title">Pipeline performance</div>
          </div>
          <div className="topbar-actions">
            <div className="date-chip">
              <Icon name="calendar" size={14} />
              <span>1–30 June 2027</span>
            </div>
            <button className="icon-button top-icon" aria-label="Notifications">
              <Icon name="bell" size={17} />
              <i />
            </button>
            <button className="avatar-button" aria-label="Account profile">
              JD
            </button>
          </div>
        </header>
        <div className="dashboard">
          <div className="dashboard-heading">
            <div>
              <div className="dashboard-title">Hey there, Jamie...</div>
              <div className="dashboard-copy">
                Track pipeline movement, conversion and team momentum.
              </div>
            </div>
            <div className="heading-actions">
              <button className="secondary-button">
                <Icon name="sliders" size={14} />
                Filters <span className="filter-count">2</span>
              </button>
              <button className="primary-button">Export report</button>
            </div>
          </div>
          <div className="metrics-strip">
            <div className="metric">
              <span>Pipeline value</span>
              <strong>A$62.44K</strong>
              <small className="positive">↑ 12.4% vs last month</small>
            </div>
            <div className="metric">
              <span>Won revenue</span>
              <strong>A$30.8K</strong>
              <small className="positive">↑ 8.2% vs last month</small>
            </div>
            <div className="metric">
              <span>Open opportunities</span>
              <strong>12</strong>
              <small>Across 6 active stages</small>
            </div>
            <div className="metric">
              <span>Avg. deal size</span>
              <strong>A$5.20K</strong>
              <small className="negative">↓ 2.1% vs last month</small>
            </div>
          </div>
          <div className="top-grid">
            <Card title="Opportunity status" subtitle="Status change" className="status-card">
              <div className="card-toolbar">
                <PipelineFilter compact />
              </div>
              <div className="status-content">
                <Donut type="status" center="23" />
                <div className="status-legend">
                  <div>
                    <i className="open" />
                    <span>Open</span>
                    <strong>12</strong>
                  </div>
                  <div>
                    <i className="won" />
                    <span>Won</span>
                    <strong>11</strong>
                  </div>
                </div>
              </div>
            </Card>
            <OpportunityValue />
            <Card title="Conversion rate" subtitle="Status change" className="conversion-card">
              <div className="card-toolbar">
                <button className="select-button">
                  All pipelines <Icon name="chevron" size={14} />
                </button>
              </div>
              <Donut type="conversion" center="39.29%" label="A$30.8K won" />
            </Card>
          </div>
          <div className="bottom-grid">
            <Funnel />
            <Card title="Stages distribution" subtitle="Status change" className="stages-card">
              <div className="card-toolbar">
                <PipelineFilter />
              </div>
              <div className="stages-content">
                <Donut type="stages" center="23" />
                <Legend />
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
