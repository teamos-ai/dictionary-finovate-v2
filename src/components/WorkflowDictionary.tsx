import { useMemo, useState, type CSSProperties } from "react";
import { CURRENT_WORKFLOWS, CURRENT_WF_TOTALS, type CurrentWfFolder } from "../data/currentWorkflows";
import { Icon } from "./Icon";

/* ============================================================================
 * WorkflowDictionary — the SAME tactile card-index drawer as the field
 * dictionary (reuses the .fq-* design), but holding the automation STRUCTURE:
 * one card per workflow, its folder as the coloured subject tab, whether it is
 * Published or Unpublished, a plain-English definition, and the steps that run
 * inside it. This is where the detail lives now; the preview panel is the map.
 * ========================================================================== */

interface Row {
  folder: string;
  name: string;
  status: "live" | "draft";
  nSteps: number;
  steps: string[];
  note: string;
}

/* subject tabs staggered at three stations, coloured per folder (as the drawer) */
const STATIONS = [0.03, 0.24, 0.46];
const TAB_HUES = [214, 158, 32, 268, 338, 190, 46, 128, 288, 8, 236, 96];
function hueFor(cat: string): number {
  let h = 0;
  for (let i = 0; i < cat.length; i++) h = (Math.imul(h, 31) + cat.charCodeAt(i)) >>> 0;
  return TAB_HUES[h % TAB_HUES.length];
}
const cardNo = (i: number) => `A.${String(i + 1).padStart(2, "0")}`;

function Card({ row, i, proposed }: { row: Row; i: number; proposed?: boolean }) {
  const live = row.status === "live";
  const shown = row.steps.length;
  const more = row.nSteps - shown;
  return (
    <details
      className="fq-card"
      name="wf-dict"
      style={{ "--tab-at": STATIONS[i % 3], "--tab-h": hueFor(row.folder) } as CSSProperties}
    >
      <summary className="fq-edge">
        <span className="fq-tab">{row.folder}</span>
        <span className="fq-no">{cardNo(i)}</span>
        <span className="fq-q">{row.name}</span>
        <span className={"fq-status " + (proposed ? "fq-status--new" : live ? "fq-status--live" : "fq-status--draft")}>
          {proposed ? "New proposed" : live ? "Published" : "Unpublished"}
        </span>
        <span className="fq-mark" aria-hidden="true" />
      </summary>
      <div className="fq-face">
        {row.note ? <p className="fq-a">{row.note}</p> : null}
        <p className="fq-metaline">
          Folder <b>{row.folder}</b>
          {" · "}Status <b>{proposed ? "New proposed" : live ? "Published" : "Unpublished"}</b>
          {" · "}
          <b className="tnum">{row.nSteps}</b> {row.nSteps === 1 ? "step" : "steps"}
        </p>
        {row.steps.length ? (
          <div className="fq-flow">
            <span className="fq-flow-k">What runs inside</span>
            <ol className="fq-flow-steps">
              {row.steps.map((s, j) => (
                <li key={j}>{s}</li>
              ))}
              {more > 0 ? <li className="fq-flow-more">+{more} more steps</li> : null}
            </ol>
          </div>
        ) : (
          <p className="fq-metaline">No steps built — an empty automation.</p>
        )}
        <p className="fq-filed">
          Filed under {row.folder} · {cardNo(i)}
        </p>
      </div>
    </details>
  );
}

export function WorkflowDictionary({
  folders = CURRENT_WORKFLOWS,
  totals = CURRENT_WF_TOTALS,
  proposed,
}: {
  folders?: CurrentWfFolder[];
  totals?: typeof CURRENT_WF_TOTALS;
  proposed?: boolean;
} = {}) {
  const [q, setQ] = useState("");
  const t = totals;
  const ALL = useMemo<Row[]>(
    () => folders.flatMap((f) => f.workflows.map((w) => ({ folder: f.folder, ...w }))),
    [folders]
  );
  const ranked = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return ALL;
    return ALL.filter(
      (r) =>
        r.name.toLowerCase().includes(s) ||
        r.folder.toLowerCase().includes(s) ||
        r.note.toLowerCase().includes(s)
    );
  }, [q, ALL]);

  return (
    <section className="fq">
      <div className="fq-search">
        <Icon name="search" size={15} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search automations…"
          spellCheck={false}
          aria-label="Search automations"
        />
        <span className="fq-count">
          {proposed ? (
            <>{ranked.length} shown · <b>{t.workflows}</b> new proposed</>
          ) : (
            <>{ranked.length} · <b>{t.live}</b> live · <b>{t.draft}</b> draft</>
          )}
        </span>
      </div>
      <div className="fq-drawer">
        <div className="fq-tray">
          {ranked.map((r, i) => (
            <Card key={r.folder + "#" + r.name + "#" + i} row={r} i={i} proposed={proposed} />
          ))}
          {ranked.length === 0 ? <div className="fq-empty">No matches.</div> : null}
        </div>
        <div className="fq-front" aria-hidden="true">
          <span className="fq-holder">
            <span className="fq-holder-card">
              Automation folders · {t.folders} folders · {t.workflows} automations
            </span>
          </span>
          <span className="fq-pull" />
        </div>
      </div>
    </section>
  );
}
