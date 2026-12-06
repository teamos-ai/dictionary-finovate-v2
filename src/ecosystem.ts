import type { Item } from "./types";

/* ============================================================================
 * The derived ecosystem model — one honest source for all three variations.
 * The before/after axis is `status`:
 *   built | live        → exists in Finovate's CRM TODAY  (BEFORE + AFTER)
 *   recommended | gap    → the proposed Finance OS layer    (AFTER only, "new")
 * Every number below traces back to the real audit data (public/library.json).
 * ========================================================================== */

export type Plane = "before" | "after";

export type ObjKey =
  | "contact"
  | "custom_object"
  | "custom_value"
  | "tag"
  | "pipeline"
  | "workflow";

export const OBJECT_NAV: { key: ObjKey; label: string; icon: string }[] = [
  { key: "contact", label: "Contacts", icon: "contact" },
  { key: "custom_object", label: "Custom Objects", icon: "custom_object" },
  { key: "custom_value", label: "Values", icon: "custom_value" },
  { key: "tag", label: "Tags", icon: "tag" },
  { key: "pipeline", label: "Pipelines", icon: "pipeline" },
  { key: "workflow", label: "Workflows", icon: "workflow" },
];

export const isToday = (it: Item) => it.status === "built" || it.status === "live";
export const isProposed = (it: Item) => it.status === "recommended" || it.status === "gap";

export const itemsOnPlane = (items: Item[], plane: Plane) =>
  plane === "before" ? items.filter(isToday) : items;

export const byObject = (items: Item[], key: string) =>
  items.filter((i) => i.object === key);

export interface ObjCount {
  key: ObjKey;
  label: string;
  icon: string;
  before: number;
  after: number;
  delta: number;
}

export function objectCounts(items: Item[]): ObjCount[] {
  return OBJECT_NAV.map(({ key, label, icon }) => {
    const all = byObject(items, key);
    const before = all.filter(isToday).length;
    const after = all.length;
    return { key, label, icon, before, after, delta: after - before };
  });
}

export function totals(items: Item[]) {
  const before = items.filter(isToday).length;
  const after = items.length;
  return { before, after, delta: after - before };
}

/** Group an object's items by `category`, split today vs proposed, for board/catalogue views. */
export interface CatGroup {
  category: string;
  today: Item[];
  proposed: Item[];
}
export function groupByCategory(items: Item[], key: string): CatGroup[] {
  const subset = byObject(items, key);
  const order: string[] = [];
  const map = new Map<string, CatGroup>();
  for (const it of subset) {
    if (!map.has(it.category)) {
      map.set(it.category, { category: it.category, today: [], proposed: [] });
      order.push(it.category);
    }
    const g = map.get(it.category)!;
    (isToday(it) ? g.today : g.proposed).push(it);
  }
  // categories that gain new items first, then by size
  return order
    .map((c) => map.get(c)!)
    .sort((a, b) => (b.proposed.length ? 1 : 0) - (a.proposed.length ? 1 : 0));
}

/* ----------------------------- Scorecard (Variation C) --------------------- */
type Sev = "high" | "medium" | "low";
const STORY: Record<ObjKey, { severity: Sev; beforeState: string; afterState: string; mode: "add" | "replace" }> = {
  contact: {
    severity: "high",
    mode: "add",
    beforeState:
      "Hundreds of fields — many mirrored one-way from Ambition Cloud, with broker & referrer data scattered across free-text boxes.",
    afterState:
      "Eight sections on the contact: Contact, Relationships, Customer Profile, Financial Overview, Engagement, Reviews & Feedback, Preferences & Consent, Source & System.",
  },
  tag: {
    severity: "high",
    mode: "add",
    beforeState:
      "Ad-hoc tags. Automations key off the tag NAME, so one rename or typo silently breaks a workflow.",
    afterState: "A governed, named taxonomy your automations can actually trust.",
  },
  custom_object: {
    severity: "high",
    mode: "replace",
    beforeState:
      "A one-way deal mirror pushed from Ambition Cloud — data you display, not a system you own or control.",
    afterState:
      "Ownership moves to contacts + tags + fields + a real pipeline. The mirror stays read-only instead of running the business.",
  },
  pipeline: {
    severity: "high",
    mode: "add",
    beforeState:
      "Generic pipelines and no asset-finance deal flow — deals live in the mirror, not a stage board you control.",
    afterState:
      "Two purpose-built pipelines: an 8-stage Asset Finance deal flow and a 9-stage Broker Onboarding journey.",
  },
  custom_value: {
    severity: "low",
    mode: "add",
    beforeState: "Account values power merge fields across emails, SMS and documents.",
    afterState: "A few values added for the new model — a light touch; this foundation is sound.",
  },
  workflow: {
    severity: "medium",
    mode: "add",
    beforeState: "Workflows, many triggered by the fragile tag names above.",
    afterState:
      "Workflows rebuilt on the governed model, so automations fire on structure, not spelling.",
  },
};

export interface ScoreRow extends ObjCount {
  severity: Sev;
  beforeState: string;
  afterState: string;
  mode: "add" | "replace";
}
export function scorecard(items: Item[]): ScoreRow[] {
  return objectCounts(items).map((c) => ({ ...c, ...STORY[c.key] }));
}

/* ----------------------------- Headline findings --------------------------- */
export const FINDINGS = [
  {
    sev: "high" as Sev,
    title: "The business runs on a one-way mirror",
    detail:
      "Finovate's deal records are pushed one-way from Ambition Cloud. It's a view of the data, not a CRM they own and can automate against.",
  },
  {
    sev: "high" as Sev,
    title: "Automations fire on tag spelling",
    detail:
      "Workflows trigger off tag names typed by hand. A rename or typo quietly breaks the journey — and no one gets an alert.",
  },
  {
    sev: "high" as Sev,
    title: "No asset-finance deal pipeline",
    detail:
      "There's no stage board for the actual product they sell. Deals have no single place to live, move and be measured.",
  },
];

/* ============================================================================
 * The curated ecosystem graph (Variation B — System Map, and A's boards).
 * Positions are authored in a 100 (wide) × 64 (tall) space so the diagram is
 * resolution-independent. We curate ~15 nodes instead of plotting 723 (= noise);
 * each label/number traces to the audit data.
 * ========================================================================== */
export type Tone = "source" | "people" | "records" | "pipeline" | "governance" | "automation";
export type Health = "strong" | "weak" | "muted";

export interface GraphNode {
  id: string;
  zone: string;
  tone: Tone;
  label: string;
  subBefore: string;
  subAfter: string;
  x: number; // 0..100
  y: number; // 0..64
  onBefore: boolean;
  onAfter: boolean;
  isNew?: boolean;
  healthBefore: Health;
  healthAfter: Health;
}

export interface GraphEdge {
  from: string;
  to: string;
  kind: "flow" | "weak" | "new";
}

export const GRAPH_ZONES: { name: string; x: number; tone: Tone }[] = [
  { name: "Sources", x: 9, tone: "source" },
  { name: "People", x: 30, tone: "people" },
  { name: "Records", x: 50, tone: "records" },
  { name: "Pipelines", x: 71, tone: "pipeline" },
  { name: "Automation", x: 91, tone: "automation" },
];

export const GRAPH_NODES: GraphNode[] = [
  // Sources
  { id: "ambition", zone: "Sources", tone: "source", label: "Ambition Cloud", subBefore: "external deal feed", subAfter: "feed · read-only", x: 9, y: 16, onBefore: true, onAfter: true, healthBefore: "weak", healthAfter: "muted" },
  { id: "enquiry", zone: "Sources", tone: "source", label: "Website & Enquiry", subBefore: "new leads", subAfter: "new leads", x: 9, y: 34, onBefore: true, onAfter: true, healthBefore: "strong", healthAfter: "strong" },
  { id: "referral", zone: "Sources", tone: "source", label: "Referral Partners", subBefore: "intro deals", subAfter: "intro deals", x: 9, y: 50, onBefore: true, onAfter: true, healthBefore: "strong", healthAfter: "strong" },
  // People
  { id: "contacts", zone: "People", tone: "people", label: "Contacts", subBefore: "192 fields · scattered", subAfter: "8 sections", x: 30, y: 22, onBefore: true, onAfter: true, healthBefore: "weak", healthAfter: "strong" },
  { id: "reltype", zone: "People", tone: "people", label: "Relationship Type", subBefore: "— missing —", subAfter: "the spine", x: 30, y: 44, onBefore: false, onAfter: true, isNew: true, healthBefore: "weak", healthAfter: "strong" },
  // Records
  { id: "objects", zone: "Records", tone: "records", label: "Custom Objects", subBefore: "226 fields · one-way mirror", subAfter: "mirror · read-only", x: 50, y: 20, onBefore: true, onAfter: true, healthBefore: "weak", healthAfter: "muted" },
  // Pipelines
  { id: "pipe-live", zone: "Pipelines", tone: "pipeline", label: "6 live pipelines", subBefore: "generic", subAfter: "kept", x: 71, y: 16, onBefore: true, onAfter: true, healthBefore: "weak", healthAfter: "strong" },
  { id: "pipe-asset", zone: "Pipelines", tone: "pipeline", label: "Asset Finance Deal", subBefore: "— missing —", subAfter: "8 stages", x: 71, y: 36, onBefore: false, onAfter: true, isNew: true, healthBefore: "weak", healthAfter: "strong" },
  { id: "pipe-broker", zone: "Pipelines", tone: "pipeline", label: "Broker Onboarding", subBefore: "— missing —", subAfter: "9 stages", x: 71, y: 52, onBefore: false, onAfter: true, isNew: true, healthBefore: "weak", healthAfter: "strong" },
  // Governance (lower band)
  { id: "tags", zone: "Governance", tone: "governance", label: "Tags", subBefore: "44 · ad-hoc", subAfter: "64 · governed", x: 40, y: 60, onBefore: true, onAfter: true, healthBefore: "weak", healthAfter: "strong" },
  { id: "values", zone: "Governance", tone: "governance", label: "Values", subBefore: "81 account values", subAfter: "86 · aligned", x: 58, y: 60, onBefore: true, onAfter: true, healthBefore: "strong", healthAfter: "strong" },
  // Automation
  { id: "workflows", zone: "Automation", tone: "automation", label: "Workflows", subBefore: "62 · name-triggered", subAfter: "69 · structure-triggered", x: 91, y: 30, onBefore: true, onAfter: true, healthBefore: "weak", healthAfter: "strong" },
];

export const GRAPH_EDGES: GraphEdge[] = [
  { from: "ambition", to: "objects", kind: "weak" },
  { from: "ambition", to: "contacts", kind: "flow" },
  { from: "enquiry", to: "contacts", kind: "flow" },
  { from: "referral", to: "contacts", kind: "flow" },
  { from: "contacts", to: "objects", kind: "weak" },
  { from: "contacts", to: "pipe-live", kind: "flow" },
  { from: "reltype", to: "pipe-broker", kind: "new" },
  { from: "contacts", to: "pipe-asset", kind: "new" },
  { from: "pipe-live", to: "workflows", kind: "flow" },
  { from: "pipe-asset", to: "workflows", kind: "new" },
  { from: "tags", to: "workflows", kind: "weak" },
  { from: "tags", to: "contacts", kind: "flow" },
];

export const nodeById = (id: string) => GRAPH_NODES.find((n) => n.id === id)!;
