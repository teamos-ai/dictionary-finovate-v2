import type React from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  Handle,
  Position,
  MarkerType,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type NodeProps,
  type NodeTypes,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { CURRENT_WORKFLOWS, CURRENT_WF_TOTALS } from "../data/currentWorkflows";
import { Icon } from "./Icon";

/* ============================================================================
 * AutomationFlowBoard — the FULL-SCREEN automation map: a draggable, pannable,
 * zoomable node graph (ReactFlow) of the real GoHighLevel automations.
 *   Hub (the account) → 15 folder nodes. Click a folder to fan out its
 *   automations as connected nodes; click again to collapse. Grab any node and
 *   move it. Minimal by default, detail on demand. Current (before) plane only.
 * ========================================================================== */

const EDGE = "#b7b1a4"; // muted paper-grey for connectors

const FOLDER_X = 400;
const AUTO_X = 820;
const ROW = 104;

interface HubData extends Record<string, unknown> {
  total: number;
  folders: number;
  live: number;
  draft: number;
}
interface FolderData extends Record<string, unknown> {
  folder: string;
  live: number;
  draft: number;
  count: number;
  idx: number;
  open: boolean;
}
interface AutoData extends Record<string, unknown> {
  name: string;
  status: "live" | "draft";
  nSteps: number;
}

function HubNode({ data }: NodeProps) {
  const d = data as HubData;
  return (
    <div className="afb-hub">
      <Handle type="source" position={Position.Right} className="afb-handle" />
      <span className="afb-hub-k">
        <Icon name="workflow" size={16} /> Finovate · GoHighLevel
      </span>
      <span className="afb-hub-v tnum">
        {d.total} automations · {d.folders} folders · {d.live} live / {d.draft} draft
      </span>
    </div>
  );
}

function FolderNode({ data }: NodeProps) {
  const d = data as FolderData;
  return (
    <div className={"afb-folder" + (d.open ? " is-open" : "")}>
      <Handle type="target" position={Position.Left} className="afb-handle" />
      <span className="afb-folder-ic">
        <Icon name="layers" size={16} />
      </span>
      <span className="afb-folder-main">
        <span className="afb-folder-name">{d.folder}</span>
        <span className="afb-folder-tally">
          {d.live > 0 && <span className="afb-pill afb-pill--live">{d.live} live</span>}
          {d.draft > 0 && <span className="afb-pill afb-pill--draft">{d.draft} draft</span>}
          <span className="afb-folder-count tnum">{d.count}</span>
        </span>
      </span>
      <Icon name={d.open ? "minus" : "plus"} size={14} className="afb-folder-toggle" />
      <Handle type="source" position={Position.Right} className="afb-handle" />
    </div>
  );
}

function AutomationNode({ data }: NodeProps) {
  const d = data as AutoData;
  const live = d.status === "live";
  return (
    <div className={"afb-auto" + (live ? " is-live" : " is-draft")}>
      <Handle type="target" position={Position.Left} className="afb-handle" />
      <span className={"afb-auto-dot " + (live ? "afb-auto-dot--live" : "afb-auto-dot--draft")} />
      <span className="afb-auto-main">
        <span className="afb-auto-name">{d.name}</span>
        <span className="afb-auto-meta">
          <span className={"afb-auto-badge " + (live ? "afb-auto-badge--live" : "afb-auto-badge--draft")}>
            {live ? "Published" : "Unpublished"}
          </span>
          <span className="tnum afb-auto-steps">
            {d.nSteps} {d.nSteps === 1 ? "step" : "steps"}
          </span>
        </span>
      </span>
    </div>
  );
}

function buildInitial(): { nodes: Node[]; edges: Edge[] } {
  const N = CURRENT_WORKFLOWS.length;
  const hubY = ((N - 1) * ROW) / 2;
  const t = CURRENT_WF_TOTALS;
  const nodes: Node[] = [
    {
      id: "hub",
      type: "hub",
      position: { x: 0, y: hubY },
      data: { total: t.workflows, folders: t.folders, live: t.live, draft: t.draft } as HubData,
    },
  ];
  const edges: Edge[] = [];
  CURRENT_WORKFLOWS.forEach((f, i) => {
    nodes.push({
      id: `f-${i}`,
      type: "folder",
      position: { x: FOLDER_X, y: i * ROW },
      data: { folder: f.folder, live: f.live, draft: f.draft, count: f.workflows.length, idx: i, open: false } as FolderData,
    });
    edges.push({
      id: `e-hub-${i}`,
      source: "hub",
      target: `f-${i}`,
      type: "smoothstep",
      style: { stroke: EDGE, strokeWidth: 1.5 },
      markerEnd: { type: MarkerType.ArrowClosed, color: EDGE, width: 16, height: 16 },
    });
  });
  return { nodes, edges };
}

const nodeTypes: NodeTypes = { hub: HubNode, folder: FolderNode, automation: AutomationNode };

export function AutomationFlowBoard({ onClose }: { onClose: () => void }) {
  const init = useMemo(buildInitial, []);
  const [nodes, setNodes, onNodesChange] = useNodesState(init.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(init.edges);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const onNodeClick = useCallback(
    (_e: React.MouseEvent, node: Node) => {
      if (node.type !== "folder") return;
      const idx = (node.data as FolderData).idx;
      const collapse = expanded === idx;
      const folderNode = nodes.find((n) => n.id === `f-${idx}`);
      const fy = folderNode?.position.y ?? 0;
      const wfs = CURRENT_WORKFLOWS[idx].workflows;

      setNodes((cur) => {
        const base = cur
          .filter((n) => n.type !== "automation")
          .map((n) =>
            n.type === "folder"
              ? { ...n, data: { ...n.data, open: n.id === `f-${idx}` ? !collapse : false } }
              : n
          );
        if (collapse) return base;
        const autos: Node[] = wfs.map((w, j) => ({
          id: `a-${idx}-${j}`,
          type: "automation",
          position: { x: AUTO_X, y: fy + (j - (wfs.length - 1) / 2) * 70 },
          data: { name: w.name, status: w.status, nSteps: w.nSteps } as AutoData,
        }));
        return [...base, ...autos];
      });
      setEdges((cur) => {
        const base = cur.filter((e) => !String(e.id).startsWith("ea-"));
        if (collapse) return base;
        const es: Edge[] = wfs.map((w, j) => ({
          id: `ea-${idx}-${j}`,
          source: `f-${idx}`,
          target: `a-${idx}-${j}`,
          type: "smoothstep",
          style: { stroke: EDGE, strokeWidth: 1.5 },
          markerEnd: { type: MarkerType.ArrowClosed, color: EDGE, width: 15, height: 15 },
        }));
        return [...base, ...es];
      });
      setExpanded(collapse ? null : idx);
    },
    [expanded, nodes, setNodes, setEdges]
  );

  return (
    <div className="afb-overlay" role="dialog" aria-modal="true" aria-label="Automation map">
      <div className="afb-bar">
        <span className="afb-title">
          <Icon name="workflow" size={16} /> Automation Map — your workflows
        </span>
        <span className="afb-hint mono">Drag a node to move it · scroll to zoom · click a folder to fan out its automations</span>
        <button type="button" className="afb-close" onClick={onClose} aria-label="Close map">
          <Icon name="close" size={15} /> Esc
        </button>
      </div>
      <div className="afb-canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.2}
          maxZoom={2.2}
          proOptions={{ hideAttribution: true }}
          nodesConnectable={false}
          elementsSelectable={false}
          defaultEdgeOptions={{ type: "smoothstep" }}
        >
          <Background variant={BackgroundVariant.Dots} gap={26} size={1.4} color="#cfcabd" />
          <Controls showInteractive={false} />
          <MiniMap
            pannable
            zoomable
            nodeColor={(n) => (n.type === "hub" ? "#33488f" : n.type === "folder" ? "#8a8578" : "#c7c2b5")}
            maskColor="rgba(245,243,236,0.72)"
          />
        </ReactFlow>
      </div>
    </div>
  );
}
