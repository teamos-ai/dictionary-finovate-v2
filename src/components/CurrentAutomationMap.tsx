import { useState } from "react";
import {
  CURRENT_WORKFLOWS,
  CURRENT_WF_TOTALS,
  type CurrentWorkflow,
  type CurrentWfFolder,
} from "../data/currentWorkflows";
import { Icon } from "./Icon";

/* ============================================================================
 * CurrentAutomationMap — the INLINE Current-automation preview: a clean
 * folder → automation → step drill. No zoom controls, no pan here — the rich,
 * draggable infinite canvas lives in Full screen (AutomationFlowBoard).
 * Current (before) plane only.
 * ========================================================================== */

export function CurrentAutomationMap({
  folders = CURRENT_WORKFLOWS,
  totals = CURRENT_WF_TOTALS,
  proposed,
}: {
  folders?: CurrentWfFolder[];
  totals?: typeof CURRENT_WF_TOTALS;
  proposed?: boolean;
} = {}) {
  const t = totals;
  const [folderIdx, setFolderIdx] = useState<number | null>(null);
  const [openWf, setOpenWf] = useState<number | null>(null);
  const folder = folderIdx != null ? folders[folderIdx] : null;

  return (
    <div className="cam-inline">
      <div className="cam-bar">
        <div className="cam-bar-l">
          <span className="cam-badge">
            <Icon name="workflow" size={15} /> Automation Map
          </span>
          <span className="cam-sub">
            {folder
              ? proposed
                ? `${folder.workflows.length} automations`
                : `${folder.workflows.length} automations · ${folder.live} live · ${folder.draft} draft`
              : proposed
                ? `${t.folders} folders · ${t.workflows} automations`
                : `${t.folders} folders · ${t.workflows} automations · ${t.live} live · ${t.draft} draft`}
          </span>
        </div>
        {folder && (
          <button
            type="button"
            className="cam-back"
            onClick={() => {
              setFolderIdx(null);
              setOpenWf(null);
            }}
          >
            <Icon name="arrow" size={13} /> All folders
          </button>
        )}
      </div>

      <div className="cam-scroll">
        {!folder ? (
          <>
            <div className="cam-level-tag mono">
              <Icon name="layers" size={13} /> {t.folders} automation folders — click one to open it
            </div>
            <div className="cam-folders">
              {folders.map((f, i) => (
                <button
                  key={i}
                  type="button"
                  className="cam-node cam-folder"
                  onClick={() => {
                    setFolderIdx(i);
                    setOpenWf(null);
                  }}
                >
                  <span className="cam-folder-ic">
                    <Icon name="layers" size={17} />
                  </span>
                  <span className="cam-folder-name">{f.folder}</span>
                  <span className="cam-folder-tally">
                    {!proposed && f.live > 0 && <span className="cam-pill cam-pill--live">{f.live} live</span>}
                    {!proposed && f.draft > 0 && <span className="cam-pill cam-pill--draft">{f.draft} draft</span>}
                    {proposed && <span className="cam-pill cam-pill--new">New proposed</span>}
                  </span>
                  <span className="cam-folder-foot">
                    <span className="tnum">{f.workflows.length}</span> automations
                    <Icon name="chevron" size={12} />
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="cam-level-tag mono">
              <Icon name="workflow" size={13} /> {folder.folder}
            </div>
            <div className="cam-flow">
              {folder.workflows.map((w, i) => (
                <WfNode
                  key={i}
                  wf={w}
                  open={openWf === i}
                  onToggle={() => setOpenWf(openWf === i ? null : i)}
                  proposed={proposed}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function WfNode({ wf, open, onToggle, proposed }: { wf: CurrentWorkflow; open: boolean; onToggle: () => void; proposed?: boolean }) {
  const live = wf.status === "live";
  const shown = wf.steps.length;
  const more = wf.nSteps - shown;
  return (
    <div className={"cam-wf" + (open ? " is-open" : "")}>
      <button type="button" className="cam-wf-head" onClick={onToggle} aria-expanded={open}>
        <span className={"cam-dot " + (proposed ? "cam-dot--new" : live ? "cam-dot--live" : "cam-dot--draft")} aria-hidden="true" />
        <span className="cam-wf-name">{wf.name}</span>
        <span className={"cam-badge2 " + (proposed ? "cam-badge2--new" : live ? "cam-badge2--live" : "cam-badge2--draft")}>
          {proposed ? "New proposed" : live ? "Published" : "Unpublished"}
        </span>
        <span className="cam-wf-steps tnum">
          {wf.nSteps} {wf.nSteps === 1 ? "step" : "steps"}
        </span>
        <Icon name="chevdown" size={14} className={"cam-wf-caret" + (open ? " open" : "")} />
      </button>
      {open && (
        <div className="cam-wf-flow">
          {wf.steps.length ? (
            <ol className="cam-steps">
              {wf.steps.map((s, i) => (
                <li key={i} className="cam-step">
                  <span className="cam-step-node">{i + 1}</span>
                  <span className="cam-step-label">{s}</span>
                </li>
              ))}
              {more > 0 && (
                <li className="cam-step cam-step--more">
                  <span className="cam-step-node">+</span>
                  <span className="cam-step-label">{more} more steps</span>
                </li>
              )}
            </ol>
          ) : (
            <p className="cam-noflow">No steps built — an empty automation.</p>
          )}
        </div>
      )}
    </div>
  );
}
