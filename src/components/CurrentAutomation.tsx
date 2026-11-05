import { CURRENT_WORKFLOWS, CURRENT_WF_TOTALS, type CurrentWfFolder, type CurrentWorkflow } from "../data/currentWorkflows";
import { Icon } from "./Icon";

/* ============================================================================
 * Current-state automation — the REAL GoHighLevel folder structure (2026-11-05):
 * 15 folders · 62 workflows · each marked published (live) / unpublished (draft).
 * Drill in: folder → automation → its definition, what's built, and the flow.
 * No pipelines, no proposed/asset-finance flow — this is the current mess only.
 * Modes: "inline" (sits in the section preview) · "full" (full-screen deep dive).
 * ========================================================================== */

function WfRow({ wf }: { wf: CurrentWorkflow }) {
  const live = wf.status === "live";
  const shown = wf.steps.length;
  const more = wf.nSteps - shown;
  return (
    <details className="ca-wf">
      <summary className="ca-wf-head">
        <span className={"ca-dot " + (live ? "ca-dot-live" : "ca-dot-draft")} aria-hidden="true" />
        <span className="ca-wf-name">{wf.name}</span>
        <span className={"ca-badge " + (live ? "ca-badge-live" : "ca-badge-draft")}>
          {live ? "Published" : "Unpublished"}
        </span>
        <span className="ca-wf-steps tnum">
          {wf.nSteps} {wf.nSteps === 1 ? "step" : "steps"}
        </span>
        <Icon name="chevron" size={13} className="ca-chev" />
      </summary>
      <div className="ca-wf-detail">
        {wf.note ? (
          <div className="ca-field">
            <span className="ca-label">Definition</span>
            <p className="ca-def">{wf.note}</p>
          </div>
        ) : null}
        <div className="ca-field">
          <span className="ca-label">What's built today</span>
          <p className="ca-built">
            {live ? "Published and running" : "Built but never published (draft)"} — a {wf.nSteps}-step
            flow{more > 0 ? `, first ${shown} shown` : ""}.
          </p>
        </div>
        {wf.steps.length ? (
          <div className="ca-field">
            <span className="ca-label">Flow</span>
            <ol className="ca-steps">
              {wf.steps.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
              {more > 0 ? <li className="ca-more">+{more} more steps</li> : null}
            </ol>
          </div>
        ) : (
          <p className="ca-noflow">No steps built yet — an empty automation.</p>
        )}
      </div>
    </details>
  );
}

function Folder({ f }: { f: CurrentWfFolder }) {
  return (
    <details className="ca-folder">
      <summary className="ca-folder-head">
        <Icon name="layers" size={15} className="ca-folder-ic" />
        <span className="ca-folder-name">{f.folder}</span>
        <span className="ca-folder-tally">
          {f.live > 0 ? <span className="ca-pill ca-pill-live">{f.live} live</span> : null}
          {f.draft > 0 ? <span className="ca-pill ca-pill-draft">{f.draft} draft</span> : null}
        </span>
        <Icon name="chevron" size={13} className="ca-chev" />
      </summary>
      <div className="ca-folder-body">
        {f.workflows.map((w, i) => (
          <WfRow key={i} wf={w} />
        ))}
      </div>
    </details>
  );
}

export function CurrentAutomation({
  mode = "inline",
  onClose,
}: {
  mode?: "inline" | "full";
  onClose?: () => void;
}) {
  const t = CURRENT_WF_TOTALS;
  const body = (
    <>
      <div className="ca-bar">
        <span className="ca-bar-k">
          <Icon name="workflow" size={14} /> Automation folders
        </span>
        <span className="ca-bar-v tnum">
          {t.workflows} automations · {t.live} live · {t.draft} draft · {t.folders} folders
        </span>
      </div>
      <div className="ca-note">
        <Icon name="warn" size={14} />
        <span>
          No shared convention — {t.folders} folders (three the team didn't know existed), the same work
          split across several, and {t.draft} automations built but never switched on. Open a folder,
          then an automation, to see what it actually does.
        </span>
      </div>
      <div className="ca-list">
        {CURRENT_WORKFLOWS.map((f, i) => (
          <Folder key={i} f={f} />
        ))}
      </div>
    </>
  );

  if (mode === "full") {
    return (
      <div className="ca-overlay" role="dialog" aria-modal="true">
        <div className="ca-overlay-card">
          <div className="ca-overlay-head">
            <span className="ca-overlay-title">
              <Icon name="workflow" size={16} /> Automation folders — the real structure
            </span>
            <button type="button" className="ca-close" onClick={onClose}>
              <Icon name="close" size={15} /> Close
            </button>
          </div>
          <div className="ca-overlay-body">{body}</div>
        </div>
      </div>
    );
  }
  return <div className="ca-inline">{body}</div>;
}
