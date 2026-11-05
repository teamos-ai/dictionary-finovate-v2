import React, { useCallback, useEffect, useRef, useState } from "react";
import { CURRENT_WORKFLOWS, CURRENT_WF_TOTALS, type CurrentWorkflow } from "../data/currentWorkflows";
import { Icon } from "./Icon";

/* ============================================================================
 * CurrentAutomationMap — the REAL GoHighLevel automation, as a node map.
 *   Macro: 15 folder nodes, minimal — just the big picture.
 *   Click a folder → its automations as grouped nodes.
 *   Click an automation → its steps unfold as a connected flow (arrows).
 *   Drag to pan · scroll / controls to zoom. Progressive disclosure: hide the
 *   detail until it's asked for. Current (before) plane only — paper blueprint.
 *   Modes: "inline" (section preview) · "full" (full-screen overlay).
 * ========================================================================== */

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function CurrentAutomationMap({
  mode = "inline",
  onClose,
}: {
  mode?: "inline" | "full";
  onClose?: () => void;
}) {
  const t = CURRENT_WF_TOTALS;
  const [folderIdx, setFolderIdx] = useState<number | null>(null);
  const [openWf, setOpenWf] = useState<number | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const base = mode === "full" ? 0.95 : 0.74;
  const [view, setView] = useState({ x: 48, y: 32, k: base });
  const pan = useRef<{ sx: number; sy: number; vx: number; vy: number } | null>(null);

  const folder = folderIdx != null ? CURRENT_WORKFLOWS[folderIdx] : null;

  const resetView = useCallback(() => setView({ x: 48, y: 32, k: base }), [base]);
  const goFolder = (i: number) => { setFolderIdx(i); setOpenWf(null); resetView(); };
  const goFolders = useCallback(() => { setFolderIdx(null); setOpenWf(null); resetView(); }, [resetView]);

  /* Esc + body-scroll lock (full-screen only) */
  useEffect(() => {
    if (mode !== "full") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (folderIdx != null) goFolders();
      else onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mode, folderIdx, onClose, goFolders]);

  /* non-passive wheel zoom toward the cursor */
  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      setView((v) => {
        const k2 = clamp(v.k * (e.deltaY < 0 ? 1.12 : 1 / 1.12), 0.4, 2.4);
        const wx = (mx - v.x) / v.k;
        const wy = (my - v.y) / v.k;
        return { k: k2, x: mx - wx * k2, y: my - wy * k2 };
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest(".cam-node, .cam-back, .cam-wf, .cam-zoom, .cam-close")) return;
    pan.current = { sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const p = pan.current;
    if (!p) return;
    setView((v) => ({ ...v, x: p.vx + (e.clientX - p.sx), y: p.vy + (e.clientY - p.sy) }));
  };
  const endPan = () => { pan.current = null; };

  const zoomAtCentre = (f: number) => {
    const el = canvasRef.current;
    if (!el) return;
    const cx = el.clientWidth / 2;
    const cy = el.clientHeight / 2;
    setView((v) => {
      const k2 = clamp(v.k * f, 0.4, 2.4);
      const wx = (cx - v.x) / v.k;
      const wy = (cy - v.y) / v.k;
      return { k: k2, x: cx - wx * k2, y: cy - wy * k2 };
    });
  };

  return (
    <div
      className={mode === "full" ? "cam-overlay" : "cam-inline"}
      role={mode === "full" ? "dialog" : "group"}
      aria-modal={mode === "full" ? true : undefined}
      aria-label="Current automation map"
    >
      <div className="cam-bar">
        <div className="cam-bar-l">
          <span className="cam-badge">
            <Icon name="workflow" size={15} /> Automation Map
          </span>
          <span className="cam-sub">
            {folder
              ? `${folder.workflows.length} automations · ${folder.live} live · ${folder.draft} draft`
              : `${t.folders} folders · ${t.workflows} automations · ${t.live} live · ${t.draft} draft`}
          </span>
        </div>
        <div className="cam-bar-r">
          {folder && (
            <button type="button" className="cam-back" onClick={goFolders}>
              <Icon name="arrow" size={13} /> All folders
            </button>
          )}
          <div className="cam-zoom">
            <button type="button" onClick={() => zoomAtCentre(1 / 1.2)} aria-label="Zoom out">
              <Icon name="minus" size={15} />
            </button>
            <span className="cam-zoom-n tnum">{Math.round(view.k * 100)}%</span>
            <button type="button" onClick={() => zoomAtCentre(1.2)} aria-label="Zoom in">
              <Icon name="plus" size={15} />
            </button>
            <button type="button" onClick={resetView} aria-label="Reset view">
              <Icon name="compress" size={14} />
            </button>
          </div>
          {mode === "full" && (
            <button type="button" className="cam-close" onClick={onClose} aria-label="Close map">
              <Icon name="close" size={15} /> Esc
            </button>
          )}
        </div>
      </div>

      <div
        className="cam-canvas"
        ref={canvasRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPan}
        onPointerCancel={endPan}
      >
        <div className="cam-world" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})` }}>
          {!folder ? (
            <>
              <div className="cam-level-tag mono">
                <Icon name="layers" size={13} /> {t.folders} automation folders — click one to open it
              </div>
              <div className="cam-folders">
                {CURRENT_WORKFLOWS.map((f, i) => (
                  <button key={i} type="button" className="cam-node cam-folder" onClick={() => goFolder(i)}>
                    <span className="cam-folder-ic">
                      <Icon name="layers" size={17} />
                    </span>
                    <span className="cam-folder-name">{f.folder}</span>
                    <span className="cam-folder-tally">
                      {f.live > 0 && <span className="cam-pill cam-pill--live">{f.live} live</span>}
                      {f.draft > 0 && <span className="cam-pill cam-pill--draft">{f.draft} draft</span>}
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
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="cam-hint mono">
          <Icon name="arrow" size={13} />{" "}
          {folder ? "Click an automation to open its flow · drag to pan" : "Click a folder · drag to pan · scroll to zoom"}
        </div>
      </div>
    </div>
  );
}

function WfNode({ wf, open, onToggle }: { wf: CurrentWorkflow; open: boolean; onToggle: () => void }) {
  const live = wf.status === "live";
  const shown = wf.steps.length;
  const more = wf.nSteps - shown;
  return (
    <div className={"cam-wf" + (open ? " is-open" : "")}>
      <button type="button" className="cam-wf-head" onClick={onToggle} aria-expanded={open}>
        <span className={"cam-dot " + (live ? "cam-dot--live" : "cam-dot--draft")} aria-hidden="true" />
        <span className="cam-wf-name">{wf.name}</span>
        <span className={"cam-badge2 " + (live ? "cam-badge2--live" : "cam-badge2--draft")}>
          {live ? "Published" : "Unpublished"}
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
