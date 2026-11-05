import type { ObjectKey } from "./types";
import type { ObjKey } from "./ecosystem";

/** The five sticky-nav areas. Each is its own page: dictionary + a GHL preview. */
export interface Area {
  key: string;            // route + id
  label: string;          // nav label
  icon: string;           // Icon name
  objectKey: ObjKey;      // which library object it reads
  eyebrow: string;        // mono overline on the page header
  eyebrowBefore?: string; // Current-plane overline (accurate "today" count); falls back to eyebrow on Proposed
  title: string;          // page headline (plain)
  accentWord: string;     // the word rendered in accent inside the title
  subBefore: string;      // page sub, Current GHL
  subAfter: string;       // page sub, Finance OS
}

export const AREAS: Area[] = [
  {
    key: "contacts",
    label: "Contacts",
    icon: "contact",
    objectKey: "contact",
    eyebrow: "Contacts · 220 fields",
    eyebrowBefore: "Contacts · 192 fields today",
    title: "Your Contact",
    accentWord: "Fields",
    subBefore:
      "192 fields — broker and referrer data scattered across free-text boxes, mirrored one-way from Ambition Cloud. The same entities (asset, broker, seller) are modelled again as custom objects, so the data lives twice.",
    subAfter:
      "A two-track model — who a contact IS, kept separate from where they are in onboarding. ‘Relationship Type’ becomes the spine.",
  },
  {
    key: "values",
    label: "Custom Fields",
    icon: "field",
    objectKey: "custom_object",
    eyebrow: "Custom Fields · 6 objects",
    eyebrowBefore: "Custom Fields · 199 across 5 objects",
    title: "Your Custom",
    accentWord: "Fields",
    subBefore:
      "199 distinct fields across five custom objects — 226 raw, because the Application object alone carries 27 duplicate field keys. A CRM being run like a spreadsheet.",
    subAfter:
      "The same fields, organised by object the GoHighLevel way — plus the two-track contact model adding 28 governed fields.",
  },
  {
    key: "tags",
    label: "Tags",
    icon: "tag",
    objectKey: "tag",
    eyebrow: "Tags · 64",
    eyebrowBefore: "Tags · 44 today",
    title: "Your Tagging",
    accentWord: "System",
    subBefore:
      "44 ad-hoc tags. Automations key off the tag NAME — one rename or typo silently breaks a workflow.",
    subAfter:
      "A governed taxonomy — onboarding, source, asset-type, product and deal. 20 new tags, grouped and named.",
  },
  {
    key: "lines",
    label: "Pipelines",
    icon: "pipeline",
    objectKey: "pipeline",
    eyebrow: "Pipelines · 6 live",
    eyebrowBefore: "Pipelines · 6 · 34 stages",
    title: "Your Deal",
    accentWord: "Pipelines",
    subBefore:
      "6 pipelines, 34 stages — but 96.7% of 8,696 deals sit in just two (a 2-stage Ambition mirror plus a reactivation bucket). The detailed journey pipelines are nearly empty, so the real deal flow can't be tracked.",
    subAfter:
      "Two purpose-built pipelines: an 8-stage Asset Finance deal flow and an 8-stage Broker Onboarding journey.",
  },
  {
    key: "workflows",
    label: "Workflows",
    icon: "workflow",
    objectKey: "workflow",
    eyebrow: "Workflows · 69",
    eyebrowBefore: "Workflows · 62 · 43 live / 19 draft",
    title: "Your",
    accentWord: "Workflows",
    subBefore:
      "62 workflows scattered across 15 folders — three the team didn't know existed, with Ambition Cloud logic split across three. Many fire on the fragile tag names above, so a typo quietly stops the journey.",
    subAfter:
      "Seven new workflows (WF-01 → 07) rebuilt on the governed model. They fire on structure, not spelling.",
  },
];

export const areaByKey = (k: string) => AREAS.find((a) => a.key === k);
export type { ObjectKey };
