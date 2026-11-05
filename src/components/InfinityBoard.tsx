import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

/* The proposed partner-onboarding flow (WF-01 → 07). Lives here (the board owns
 * it) so WorkflowsPreview can render the board inline without a circular import. */
export interface FlowNode {
  code: string;
  title: string;
  icon: string;
  stage: string;
  trigger: string;
  action: string;
  stop: string;
}
export const FLOW: FlowNode[] = [
  {
    code: "WF-01",
    title: "Enquiry capture",
    icon: "contact",
    stage: "01 New Enquiry",
    trigger: "Enquiry submission / manual enquiry classification.",
    action:
      "Create/update contact; tag Prospect; acknowledge; assign follow-up; transition only on application.",
    stop: "Transition only on application.",
  },
  {
    code: "WF-02",
    title: "Application creation",
    icon: "field",
    stage: "03 Application Received",
    trigger: "Application submission / controlled manual start.",
    action:
      "Create onboarding opportunity; record required fields; initialise checklist; confirm receipt (Email 1).",
    stop: "Receipt confirmed (Email 1).",
  },
  {
    code: "WF-03",
    title: "Documents & reminders",
    icon: "book",
    stage: "04 Documents Outstanding",
    trigger: "Application created / upload received / checklist changed.",
    action:
      "Recompute outstanding items (never stale); secure upload instructions + reminders on a business-day schedule.",
    stop: "No outstanding items remain.",
  },
  {
    code: "WF-04",
    title: "Approval & exceptions",
    icon: "check",
    stage: "05 Under Review",
    trigger: "All requirements verified / flagged.",
    action:
      "Create reviewer task (nominated staff only); route Approved / More-info / On-hold / Declined. No auto-approve.",
    stop: "No auto-approve — a reviewer decides.",
  },
  {
    code: "WF-05",
    title: "Partner welcome",
    icon: "sparkle",
    stage: "06 Approved / Activation",
    trigger: "Approval Status becomes Approved.",
    action:
      "Set Referrer Partner + Active; send welcome + marketing pack + portal links once (Email 3).",
    stop: "Sent once (Email 3).",
  },
  {
    code: "WF-06",
    title: "Training & activation",
    icon: "play",
    stage: "07 Active Referrer",
    trigger: "Approved broker created.",
    action:
      "Training invite; personal check-in; monitor first referral; stop the first-referral chase on success.",
    stop: "First referral achieved.",
  },
  {
    code: "WF-07",
    title: "Engagement & reactivation",
    icon: "arrow",
    stage: "07 Active Referrer",
    trigger: "Referral event / defined inactivity.",
    action:
      "Update First/Last Referral Date + engagement classification; trigger partner support.",
    stop: "Partner support triggered.",
  },
];

/* ============================================================================
 * InfinityBoard — a full-screen, pannable / zoomable automation canvas.
 *   The proposed partner-onboarding automation (WF-01 → 07), laid out as a
 *   connected serpentine flow sitting ON TOP of its pipeline-stage lane, so a
 *   buyer can see the workflows *layered on the pipeline*. Drag to pan, scroll
 *   (or the controls) to zoom, click a node to expand its Trigger/Action/Stop.
 *
 *   STRUCTURE-FIRST (Tumai, 2026-11-05): the board + its interactions are the
 *   deliverable here; the flow selector already supports multiple flows, with
 *   Asset Finance left as an empty lane to be mapped later. Always rendered in
 *   the WHITE + BLUE blueprint theme — it *is* the proposed (new) state.
 * ========================================================================== */

const CARD_W = 300;
const CARD_H = 92; // collapsed height — vertical connectors anchor to this
const PER_ROW = 4;
const COL_W = 384;
const X0 = 120;
const Y0 = 268;
const ROW_H = 320;

/* the unique, ordered pipeline stages the automation touches (the lane) */
const STAGES = FLOW.reduce<string[]>(
  (acc, n) => (acc.includes(n.stage) ? acc : [...acc, n.stage]),
  []
);

type Placed = (typeof FLOW)[number] & { x: number; y: number; row: number; col: number };

/* lay the 7 nodes out as a left→right serpentine (row 0 →, row 1 ←) */
const NODES: Placed[] = FLOW.map((n, i) => {
  const row = Math.floor(i / PER_ROW);
  const within = i % PER_ROW;
  const col = row % 2 === 0 ? within : PER_ROW - 1 - within;
  return { ...n, row, col, x: X0 + col * COL_W, y: Y0 + row * ROW_H };
});

const WORLD_W = X0 * 2 + PER_ROW * COL_W;
const WORLD_H = Y0 + Math.ceil(FLOW.length / PER_ROW) * ROW_H + 140;

/* a smooth connector between two consecutive nodes (handles →, ←, and drops) */
function connectorPath(a: Placed, b: Placed): string {
  const ay = a.y + 40;
  const by = b.y + 40;
  if (a.row === b.row) {
    if (b.col > a.col) {
      const x1 = a.x + CARD_W;
      const x2 = b.x;
      const m = (x1 + x2) / 2;
      return `M ${x1} ${ay} C ${m} ${ay}, ${m} ${by}, ${x2} ${by}`;
    }
    const x1 = a.x;
    const x2 = b.x + CARD_W;
    const m = (x1 + x2) / 2;
    return `M ${x1} ${ay} C ${m} ${ay}, ${m} ${by}, ${x2} ${by}`;
  }
  // vertical drop into the next row (bottom-centre → top-centre)
  const cx1 = a.x + CARD_W / 2;
  const cx2 = b.x + CARD_W / 2;
  const y1 = a.y + CARD_H;
  const y2 = b.y;
  const m = (y1 + y2) / 2;
  return `M ${cx1} ${y1} C ${cx1} ${m}, ${cx2} ${m}, ${cx2} ${y2}`;
}

const FLOWS: { id: string; label: string; nodes: Placed[] }[] = [
  { id: "broker", label: "Broker Onboarding", nodes: NODES },
  { id: "asset", label: "Asset Finance", nodes: [] },
];

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function InfinityBoard({
  onClose,
  mode = "overlay",
}: {
  onClose?: () => void;
  mode?: "overlay" | "inline";
}) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ x: 40, y: 40, k: 0.8 });
  const [flowId, setFlowId] = useState("broker");
  const [sel, setSel] = useState<string | null>("WF-01");
  const pan = useRef<{ sx: number; sy: number; vx: number; vy: number } | null>(null);

  const flow = FLOWS.find((f) => f.id === flowId) ?? FLOWS[0];
  const nodes = flow.nodes;

  /* fit the world into the canvas */
  const fit = useCallback(() => {
    const el = canvasRef.current;
    if (!el) return;
    const w = el.clientWidth;
    const h = el.clientHeight;
    const k = clamp(Math.min(w / WORLD_W, h / WORLD_H) * 0.94, 0.3, 1.4);
    setView({ k, x: (w - WORLD_W * k) / 2, y: (h - WORLD_H * k) / 2 });
  }, []);

  useLayoutEffect(() => {
    fit();
  }, [fit]);

  /* Esc to close + lock body scroll — the full-screen overlay only */
  useEffect(() => {
    if (mode !== "overlay") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, mode]);

  /* non-passive wheel zoom, toward the cursor */
  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      setView((v) => {
        const k2 = clamp(v.k * (e.deltaY < 0 ? 1.12 : 1 / 1.12), 0.3, 2.6);
        const wx = (mx - v.x) / v.k;
        const wy = (my - v.y) / v.k;
        return { k: k2, x: mx - wx * k2, y: my - wy * k2 };
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest(".ib-node")) return; // let node clicks through
    pan.current = { sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const p = pan.current;
    if (!p) return;
    setView((v) => ({ ...v, x: p.vx + (e.clientX - p.sx), y: p.vy + (e.clientY - p.sy) }));
  };
  const endPan = () => {
    pan.current = null;
  };

  const zoomAtCentre = (f: number) => {
    const el = canvasRef.current;
    if (!el) return;
    const cx = el.clientWidth / 2;
    const cy = el.clientHeight / 2;
    setView((v) => {
      const k2 = clamp(v.k * f, 0.3, 2.6);
      const wx = (cx - v.x) / v.k;
      const wy = (cy - v.y) / v.k;
      return { k: k2, x: cx - wx * k2, y: cy - wy * k2 };
    });
  };

  return (
    <div
      className={mode === "inline" ? "ib-inline" : "ib-overlay"}
      role={mode === "overlay" ? "dialog" : "group"}
      aria-modal={mode === "overlay" ? true : undefined}
      aria-label="Automation board"
    >
      <div className="ib-bar">
        <div className="ib-bar-l">
          <span className="ib-badge">
            <Icon name="workflow" size={15} /> Automation Map
          </span>
          <span className="ib-sub">
            {mode === "inline"
              ? "The whole automation ecosystem · scroll to zoom, drag to pan · Full screen for detail"
              : "Workflows layered on the pipeline · drag to pan, scroll to zoom"}
          </span>
        </div>

        <div className="ib-flows" role="tablist" aria-label="Flows">
          {FLOWS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={f.id === flowId}
              className={"ib-flow" + (f.id === flowId ? " is-on" : "")}
              onClick={() => {
                setFlowId(f.id);
                setSel(f.nodes[0]?.code ?? null);
              }}
            >
              <Icon name="pipeline" size={13} /> {f.label}
              {f.nodes.length === 0 && <span className="ib-soon">soon</span>}
            </button>
          ))}
        </div>

        <div className="ib-bar-r">
          {mode === "overlay" && (
            <div className="ib-zoom">
              <button type="button" onClick={() => zoomAtCentre(1 / 1.2)} aria-label="Zoom out">
                <Icon name="minus" size={16} />
              </button>
              <span className="ib-zoom-n tnum">{Math.round(view.k * 100)}%</span>
              <button type="button" onClick={() => zoomAtCentre(1.2)} aria-label="Zoom in">
                <Icon name="plus" size={16} />
              </button>
              <button type="button" onClick={fit} aria-label="Fit to screen">
                <Icon name="compress" size={15} />
              </button>
            </div>
          )}
          {mode === "overlay" && (
            <button type="button" className="ib-close" onClick={onClose} aria-label="Close board">
              <Icon name="close" size={16} /> Esc
            </button>
          )}
        </div>
      </div>

      <div
        className="ib-canvas"
        ref={canvasRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPan}
        onPointerCancel={endPan}
      >
        {nodes.length === 0 ? (
          <div className="ib-empty">
            <Icon name="workflow" size={28} />
            <h3>{flow.label}</h3>
            <p>
              This flow's automation will be mapped here. The board is already wired to drop in its
              pipeline stages and WF nodes the same way as Broker Onboarding.
            </p>
          </div>
        ) : (
          <div
            className="ib-world"
            style={{
              width: WORLD_W,
              height: WORLD_H,
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`,
            }}
          >
            {/* the pipeline-stage lane the workflows sit on */}
            <div className="ib-lane" style={{ width: WORLD_W }}>
              <span className="ib-lane-tag">
                <Icon name="pipeline" size={13} /> {flow.label} — pipeline stages
              </span>
              <div className="ib-lane-stages">
                {STAGES.map((s) => (
                  <span className="ib-stage" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* connectors */}
            <svg className="ib-wires" width={WORLD_W} height={WORLD_H} aria-hidden="true">
              <defs>
                <marker
                  id="ib-arrow"
                  markerWidth="9"
                  markerHeight="9"
                  refX="6.5"
                  refY="4.5"
                  orient="auto"
                >
                  <path
                    d="M1 1 L7 4.5 L1 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </marker>
              </defs>
              {nodes.slice(0, -1).map((a, i) => (
                <path
                  key={a.code}
                  d={connectorPath(a, nodes[i + 1])}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  markerEnd="url(#ib-arrow)"
                />
              ))}
            </svg>

            {/* nodes */}
            {nodes.map((n) => {
              const on = sel === n.code;
              return (
                <button
                  key={n.code}
                  type="button"
                  className={"ib-node" + (on ? " is-active" : "")}
                  style={{ left: n.x, top: n.y, width: CARD_W }}
                  aria-pressed={on}
                  onClick={() => setSel(on ? null : n.code)}
                >
                  <span className="ib-node-h">
                    <span className="ib-node-ic">
                      <Icon name={n.icon} size={16} />
                    </span>
                    <span className="ib-node-id">
                      <span className="ib-node-code">{n.code}</span>
                      <span className="ib-node-title">{n.title}</span>
                      <span className="ib-node-stage">
                        <Icon name="pipeline" size={10} /> {n.stage}
                      </span>
                    </span>
                  </span>
                  {on && (
                    <span className="ib-node-body">
                      <span className="ib-nf">
                        <span className="ib-nf-k">
                          <Icon name="bolt" size={11} /> Trigger
                        </span>
                        <span className="ib-nf-v">{n.trigger}</span>
                      </span>
                      <span className="ib-nf">
                        <span className="ib-nf-k">
                          <Icon name="layers" size={11} /> Action
                        </span>
                        <span className="ib-nf-v">{n.action}</span>
                      </span>
                      <span className="ib-nf">
                        <span className="ib-nf-k">
                          <Icon name="check" size={11} /> Stop
                        </span>
                        <span className="ib-nf-v">{n.stop}</span>
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        <div className="ib-hint mono">
          <Icon name="arrow" size={13} /> Drag to pan · scroll to zoom · click a node
        </div>
      </div>
    </div>
  );
}
