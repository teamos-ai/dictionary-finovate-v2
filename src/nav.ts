import type { ObjectKey } from "./types";
import type { ObjKey } from "./ecosystem";

/** The five sticky-nav areas. Each is its own page: dictionary + a GHL preview. */
export interface Area {
  key: string;            // route + id
  label: string;          // nav label
  icon: string;           // Icon name
  objectKey: ObjKey;      // which library object it reads
  eyebrow: string;        // mono overline on the page header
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
    title: "Your Contact",
    accentWord: "Fields",
    subBefore:
      "Broker and referrer data scattered across free-text boxes, mirrored one-way from Ambition Cloud.",
    subAfter:
      "A two-track model — who a contact IS, kept separate from where they are in onboarding. ‘Relationship Type’ becomes the spine.",
  },
  {
    key: "values",
    label: "Custom Fields",
    icon: "field",
    objectKey: "custom_object",
    eyebrow: "Custom Fields · 6 objects",
    title: "Your Custom",
    accentWord: "Fields",
    subBefore:
      "Hundreds of custom fields across Contact and five custom objects — the data points your CRM captures.",
    subAfter:
      "The same fields, organised by object the GoHighLevel way — plus the two-track contact model adding 28 governed fields.",
  },
  {
    key: "tags",
    label: "Tags",
    icon: "tag",
    objectKey: "tag",
    eyebrow: "Tags · 64",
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
    title: "Your Deal",
    accentWord: "Pipelines",
    subBefore:
      "Generic pipelines and no asset-finance deal flow — deals live in the Ambition mirror, not a board you control.",
    subAfter:
      "Two purpose-built pipelines: an 8-stage Asset Finance deal flow and an 8-stage Broker Onboarding journey.",
  },
  {
    key: "workflows",
    label: "Workflows",
    icon: "workflow",
    objectKey: "workflow",
    eyebrow: "Workflows · 69",
    title: "Your",
    accentWord: "Workflows",
    subBefore:
      "62 workflows, many triggered by the fragile tag names above — so a typo quietly stops the journey.",
    subAfter:
      "Seven new workflows (WF-01 → 07) rebuilt on the governed model. They fire on structure, not spelling.",
  },
];

export const areaByKey = (k: string) => AREAS.find((a) => a.key === k);
export type { ObjectKey };
