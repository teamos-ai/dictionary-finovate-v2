import type { ObjectKey } from "./types";
import type { ObjKey } from "./ecosystem";
import { PROPOSED_CUSTOM_FIELD_COUNT } from "./data/proposedCustomFields";
import { PROPOSED_WF_TOTALS } from "./data/proposedWorkflows";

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
    eyebrow: "Contacts · 8 sections",
    eyebrowBefore: "Contacts · 192 fields today",
    title: "Your Contact",
    accentWord: "Fields",
    subBefore:
      "192 fields, mirrored one-way from Ambition Cloud.",
    subAfter:
      "Eight sections. One clean contact.",
  },
  {
    key: "values",
    label: "Custom Fields",
    icon: "field",
    objectKey: "custom_object",
    eyebrow: `Custom Fields · ${PROPOSED_CUSTOM_FIELD_COUNT} governed`,
    eyebrowBefore: "Custom Fields · 199 across 5 objects",
    title: "Your Custom",
    accentWord: "Fields",
    subBefore:
      "199 fields across five custom objects — 27 of them duplicates.",
    subAfter:
      "One home for every field.",
  },
  {
    key: "tags",
    label: "Tags",
    icon: "tag",
    objectKey: "tag",
    eyebrow: "Tags · 86 governed",
    eyebrowBefore: "Tags · 44 today",
    title: "Your Tagging",
    accentWord: "System",
    subBefore:
      "44 ad-hoc tags, with no governing system.",
    subAfter:
      "One tag per meaning.",
  },
  {
    key: "lines",
    label: "Pipelines",
    icon: "pipeline",
    objectKey: "pipeline",
    eyebrow: "Pipelines · 7 spine",
    eyebrowBefore: "Pipelines · 6 · 34 stages",
    title: "Your Deal",
    accentWord: "Pipelines",
    subBefore:
      "6 pipelines, 34 stages — but 97% of deals sit in just two.",
    subAfter:
      "Seven pipelines. One spine.",
  },
  {
    key: "workflows",
    label: "Workflows",
    icon: "workflow",
    objectKey: "workflow",
    eyebrow: `Workflows · ${PROPOSED_WF_TOTALS.workflows} · ${PROPOSED_WF_TOTALS.folders} folders`,
    eyebrowBefore: "Workflows · 62 · 43 live / 19 draft",
    title: "Your",
    accentWord: "Workflows",
    subBefore:
      "62 workflows across 15 folders, with no shared structure.",
    subAfter:
      "Automation on one spine.",
  },
];

export const areaByKey = (k: string) => AREAS.find((a) => a.key === k);
export type { ObjectKey };
