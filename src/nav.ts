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
    eyebrow: "Contacts · 6 sections",
    eyebrowBefore: "Contacts · 192 fields today",
    title: "Your Contact",
    accentWord: "Fields",
    subBefore:
      "192 fields, mirrored one-way from Ambition Cloud.",
    subAfter:
      "Six governed sections — the contact stays clean. Application data lives on the opportunity, not the contact.",
  },
  {
    key: "values",
    label: "Custom Fields",
    icon: "field",
    objectKey: "custom_object",
    eyebrow: "Custom Fields · 98 governed",
    eyebrowBefore: "Custom Fields · 199 across 5 objects",
    title: "Your Custom",
    accentWord: "Fields",
    subBefore:
      "199 fields across five custom objects — 27 of them duplicates.",
    subAfter:
      "One governed home per data point — Contact, the five-section Opportunity deal spine, Referrer and Seller. Nothing modelled twice.",
  },
  {
    key: "tags",
    label: "Tags",
    icon: "tag",
    objectKey: "tag",
    eyebrow: "Tags · 44 governed",
    eyebrowBefore: "Tags · 44 today",
    title: "Your Tagging",
    accentWord: "System",
    subBefore:
      "44 ad-hoc tags, with no governing system.",
    subAfter:
      "A governed taxonomy — one canonical tag per meaning, grouped by source, lifecycle, deal, partner, asset, product, automation, consent and webinar.",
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
      "Seven purpose-built pipelines — one spine for the whole journey: Lead Gen & Qualify, Referrals, Sales, Application, Settlements, Client Care, Reactivation.",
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
      "62 workflows across 15 folders, with no shared structure.",
    subAfter:
      "Seven new workflows (WF-01 → 07) rebuilt on the governed model. They fire on structure, not spelling.",
  },
];

export const areaByKey = (k: string) => AREAS.find((a) => a.key === k);
export type { ObjectKey };
