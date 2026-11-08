import type React from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  Handle,
  Position,
  MarkerType,
  useNodesState,
  useEdgesState,
  useReactFlow,
  type Node,
  type Edge,
  type NodeProps,
  type NodeTypes,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import Dagre from "@dagrejs/dagre";
import { CURRENT_WORKFLOWS, CURRENT_WF_TOTALS, type CurrentWfFolder } from "../data/currentWorkflows";
import { Icon } from "./Icon";

/* ============================================================================
 * AutomationFlowBoard — the FULL-SCREEN automation map (ReactFlow + dagre).
 *   Hub → 15 folders → each folder's automations → each automation's steps.
 *   Click any node to expand/collapse its children; "Expand all" / "Collapse
 *   all" fan out or fold the entire tree at once. dagre auto-lays-out every
 *   state (left→right); drag any node to fine-tune. Current (before) plane only.
 * ========================================================================== */

const EDGE = "#b7b1a4";
const AUTO_W = 304;
const DIMS = {
  hub: { w: 238, h: 74 },
  folder: { w: 294, h: 70 },
  autoClosed: 60,
  autoOpen: 104,
  step: { w: 252, h: 48 },
};

interface HubData extends Record<string, unknown> { total: number; folders: number; live: number; draft: number; proposed?: boolean; w: number; h: number }
interface FolderData extends Record<string, unknown> { folder: string; live: number; draft: number; count: number; idx: number; open: boolean; proposed?: boolean; w: number; h: number }
interface AutoData extends Record<string, unknown> { name: string; status: "live" | "draft"; nSteps: number; note: string; key: string; open: boolean; hasSteps: boolean; proposed?: boolean; w: number; h: number }
interface StepData extends Record<string, unknown> { index: number; label: string; more?: boolean; w: number; h: number }

function HubNode({ data }: NodeProps) {
  const d = data as HubData;
  return (
    <div className="afb-hub">
      <Handle type="source" position={Position.Right} className="afb-handle" />
      <span className="afb-hub-k"><Icon name="workflow" size={16} /> Finovate · GoHighLevel</span>
      <span className="afb-hub-v tnum">{d.total} automations · {d.folders} folders{d.proposed ? "" : ` · ${d.live} live / ${d.draft} draft`}</span>
    </div>
  );
}

function FolderNode({ data }: NodeProps) {
  const d = data as FolderData;
  return (
    <div className={"afb-folder" + (d.open ? " is-open" : "")}>
      <Handle type="target" position={Position.Left} className="afb-handle" />
      <span className="afb-folder-ic"><Icon name="layers" size={16} /></span>
      <span className="afb-folder-main">
        <span className="afb-folder-name">{d.folder}</span>
        <span className="afb-folder-tally">
          {!d.proposed && d.live > 0 && <span className="afb-pill afb-pill--live">{d.live} live</span>}
          {!d.proposed && d.draft > 0 && <span className="afb-pill afb-pill--draft">{d.draft} draft</span>}
          <span className="afb-folder-count tnum">{d.count}</span>
        </span>
      </span>
      <Icon name={d.open ? "minus" : "plus"} size={14} className="afb-toggle" />
      <Handle type="source" position={Position.Right} className="afb-handle" />
    </div>
  );
}

function AutomationNode({ data }: NodeProps) {
  const d = data as AutoData;
  const live = d.status === "live";
  return (
    <div className={"afb-auto" + (d.open ? " is-open" : "")}>
      <Handle type="target" position={Position.Left} className="afb-handle" />
      <span className="afb-auto-head">
        <span className={"afb-auto-dot " + (d.proposed ? "afb-auto-dot--new" : live ? "afb-auto-dot--live" : "afb-auto-dot--draft")} />
        <span className="afb-auto-main">
          <span className="afb-auto-name">{d.name}</span>
          <span className="afb-auto-meta">
            <span className={"afb-auto-badge " + (d.proposed ? "afb-auto-badge--new" : live ? "afb-auto-badge--live" : "afb-auto-badge--draft")}>
              {d.proposed ? "New proposed" : live ? "Published" : "Unpublished"}
            </span>
            <span className="tnum afb-auto-steps">{d.nSteps} {d.nSteps === 1 ? "step" : "steps"}</span>
          </span>
        </span>
        {d.hasSteps && <Icon name={d.open ? "minus" : "plus"} size={13} className="afb-toggle" />}
      </span>
      {d.open && d.note && <span className="afb-auto-note">{d.note}</span>}
      <Handle type="source" position={Position.Right} className="afb-handle" />
    </div>
  );
}

function StepNode({ data }: NodeProps) {
  const d = data as StepData;
  return (
    <div className={"afb-step" + (d.more ? " afb-step--more" : "")}>
      <Handle type="target" position={Position.Left} className="afb-handle" />
      <span className="afb-step-no">{d.more ? "+" : d.index}</span>
      <span className="afb-step-label">{d.label}</span>
      <Handle type="source" position={Position.Right} className="afb-handle" />
    </div>
  );
}

const nodeTypes: NodeTypes = { hub: HubNode, folder: FolderNode, automation: AutomationNode, step: StepNode };

function edge(source: string, target: string): Edge {
  return {
    id: `e-${source}-${target}`,
    source,
    target,
    type: "smoothstep",
    style: { stroke: EDGE, strokeWidth: 1.5 },
    markerEnd: { type: MarkerType.ArrowClosed, color: EDGE, width: 15, height: 15 },
  };
}

function laidOut(nodes: Node[], edges: Edge[]) {
  const g = new Dagre.graphlib.Graph();
  g.setGraph({ rankdir: "LR", nodesep: 18, ranksep: 72, marginx: 28, marginy: 28 });
  g.setDefaultEdgeLabel(() => ({}));
  nodes.forEach((n) => {
    const d = n.data as { w: number; h: number };
    g.setNode(n.id, { width: d.w, height: d.h });
  });
  edges.forEach((e) => g.setEdge(e.source, e.target));
  Dagre.layout(g);
  const placed = nodes.map((n) => {
    const p = g.node(n.id);
    const d = n.data as { w: number; h: number };
    return { ...n, position: { x: p.x - d.w / 2, y: p.y - d.h / 2 }, style: { width: d.w } };
  });
  return { nodes: placed, edges };
}

function buildGraph(
  ef: Set<number>,
  ew: Set<string>,
  folders: CurrentWfFolder[],
  totals: typeof CURRENT_WF_TOTALS,
  proposed?: boolean
) {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const t = totals;
  nodes.push({
    id: "hub", type: "hub", position: { x: 0, y: 0 },
    data: { total: t.workflows, folders: t.folders, live: t.live, draft: t.draft, proposed, ...DIMS.hub } as HubData,
  });
  // Add folders in reverse index order so the LR layout reads top→bottom in
  // spine order: 0 Lead Gen at the top down to 99 Other at the bottom.
  for (let fi = folders.length - 1; fi >= 0; fi--) {
    const f = folders[fi];
    const fid = `f-${fi}`;
    const fopen = ef.has(fi);
    nodes.push({
      id: fid, type: "folder", position: { x: 0, y: 0 },
      data: { folder: f.folder, live: f.live, draft: f.draft, count: f.workflows.length, idx: fi, open: fopen, proposed, ...DIMS.folder } as FolderData,
    });
    edges.push(edge("hub", fid));
    if (!fopen) continue;
    // Add workflows in reverse index order too (same reason as the folders
    // above), so the LR layout reads top→bottom in array order: WF-01 at the
    // top down to the last workflow / joiner at the bottom.
    for (let wi = f.workflows.length - 1; wi >= 0; wi--) {
      const w = f.workflows[wi];
      const key = `${fi}-${wi}`;
      const aid = `a-${key}`;
      const hasSteps = w.nSteps > 0;
      const aopen = ew.has(key) && hasSteps;
      nodes.push({
        id: aid, type: "automation", position: { x: 0, y: 0 },
        data: { name: w.name, status: w.status, nSteps: w.nSteps, note: w.note, key, open: aopen, hasSteps, proposed, w: AUTO_W, h: aopen ? DIMS.autoOpen : DIMS.autoClosed } as AutoData,
      });
      edges.push(edge(fid, aid));
      if (!aopen) continue;
      let prev = aid;
      w.steps.forEach((s, si) => {
        const sid = `s-${key}-${si}`;
        nodes.push({ id: sid, type: "step", position: { x: 0, y: 0 }, data: { index: si + 1, label: s, ...DIMS.step } as StepData });
        edges.push(edge(prev, sid));
        prev = sid;
      });
      const more = w.nSteps - w.steps.length;
      if (more > 0) {
        const sid = `s-${key}-more`;
        nodes.push({ id: sid, type: "step", position: { x: 0, y: 0 }, data: { index: 0, label: `${more} more steps`, more: true, ...DIMS.step } as StepData });
        edges.push(edge(prev, sid));
      }
    }
  }
  return laidOut(nodes, edges);
}

function Board({
  onClose,
  folders,
  totals,
  proposed,
}: {
  onClose: () => void;
  folders: CurrentWfFolder[];
  totals: typeof CURRENT_WF_TOTALS;
  proposed?: boolean;
}) {
  const [ef, setEf] = useState<Set<number>>(new Set());
  const [ew, setEw] = useState<Set<string>>(new Set());
  const graph = useMemo(() => buildGraph(ef, ew, folders, totals, proposed), [ef, ew, folders, totals, proposed]);
  const [nodes, setNodes, onNodesChange] = useNodesState(graph.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(graph.edges);
  const { fitView } = useReactFlow();

  useEffect(() => {
    setNodes(graph.nodes);
    setEdges(graph.edges);
  }, [graph, setNodes, setEdges]);

  useEffect(() => {
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => fitView({ padding: 0.14, duration: 350 }))
    );
    return () => cancelAnimationFrame(id);
  }, [graph, fitView]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  const onNodeClick = useCallback((_e: React.MouseEvent, node: Node) => {
    if (node.type === "folder") {
      const idx = (node.data as FolderData).idx;
      setEf((s) => { const n = new Set(s); n.has(idx) ? n.delete(idx) : n.add(idx); return n; });
    } else if (node.type === "automation" && (node.data as AutoData).hasSteps) {
      const key = (node.data as AutoData).key;
      setEw((s) => { const n = new Set(s); n.has(key) ? n.delete(key) : n.add(key); return n; });
    }
  }, []);

  const expandAll = () => {
    setEf(new Set(folders.map((_, i) => i)));
    const all = new Set<string>();
    folders.forEach((f, fi) => f.workflows.forEach((w, wi) => { if (w.nSteps > 0) all.add(`${fi}-${wi}`); }));
    setEw(all);
  };
  const collapseAll = () => { setEf(new Set()); setEw(new Set()); };

  return (
    <div className="afb-overlay" role="dialog" aria-modal="true" aria-label="Automation map">
      <div className="afb-bar">
        <span className="afb-title"><Icon name="workflow" size={16} /> Automation Map — your workflows</span>
        <span className="afb-hint mono">Click a node to open it · drag to move · scroll to zoom</span>
        <div className="afb-actions">
          <button type="button" className="afb-btn" onClick={expandAll}><Icon name="plus" size={13} /> Expand all</button>
          <button type="button" className="afb-btn" onClick={collapseAll}><Icon name="minus" size={13} /> Collapse all</button>
          <button type="button" className="afb-close" onClick={onClose} aria-label="Close map"><Icon name="close" size={15} /> Esc</button>
        </div>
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
          fitViewOptions={{ padding: 0.14 }}
          minZoom={0.1}
          maxZoom={2.4}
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
            nodeColor={(n) => (n.type === "hub" ? "#33488f" : n.type === "folder" ? "#8a8578" : n.type === "automation" ? "#aba699" : "#cbc7ba")}
            maskColor="rgba(245,243,236,0.72)"
          />
        </ReactFlow>
      </div>
    </div>
  );
}

export function AutomationFlowBoard({
  onClose,
  folders = CURRENT_WORKFLOWS,
  totals = CURRENT_WF_TOTALS,
  proposed,
}: {
  onClose: () => void;
  folders?: CurrentWfFolder[];
  totals?: typeof CURRENT_WF_TOTALS;
  proposed?: boolean;
}) {
  return (
    <ReactFlowProvider>
      <Board onClose={onClose} folders={folders} totals={totals} proposed={proposed} />
    </ReactFlowProvider>
  );
}
