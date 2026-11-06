/* ============================================================================
 * proposedCustomFields.ts — the PROPOSED governed custom-field ecosystem (after
 * plane). One clean home for every data point, organised by object → section:
 *   • Contact     — the six-section contact model.
 *   • Opportunity — the five approved opportunity sections (Purpose · Asset
 *                   Purchase · Employment & Income · Assets & Liabilities ·
 *                   Expenses) + Deal & Status; this is where the two forms
 *                   (Finance Enquiry, Finance Application) land their data.
 *   • Referrer    — the broker/referrer partner record.
 *   • Seller      — the dealer/supplier record.
 * Consolidates the current 63 Applicant + 98 Application fields (modelled twice)
 * into one deal spine. Types are GHL field types; a proposed design — Tumai
 * finalises exact fields, mappings and routing.
 * ========================================================================== */
import type { Item } from "../types";

export interface PField {
  name: string;
  type: string;
}
export interface PFolder {
  folder: string;
  fields: PField[];
}
export interface PObject {
  id: string;
  label: string;
  icon: string;
  folders: PFolder[];
}

export const PROPOSED_CUSTOM_FIELD_OBJECTS: PObject[] = [
  {
    id: "contact",
    label: "Contact",
    icon: "contact",
    folders: [
      {
        folder: "Contact",
        fields: [
          { name: "First name", type: "Text" },
          { name: "Last name", type: "Text" },
          { name: "Email", type: "Email" },
          { name: "Phone", type: "Phone" },
          { name: "Date of birth", type: "Date" },
          { name: "Relationship type", type: "Dropdown" },
          { name: "Contact source", type: "Dropdown" },
          { name: "Marketing consent", type: "Checkbox" },
        ],
      },
      {
        folder: "Referrer",
        fields: [
          { name: "Referred by", type: "Text" },
          { name: "Referrer contact", type: "Text" },
          { name: "Referral source", type: "Dropdown" },
          { name: "Referral date", type: "Date" },
        ],
      },
      {
        folder: "Engagement Score",
        fields: [
          { name: "Engagement score", type: "Number" },
          { name: "Engagement status", type: "Dropdown" },
          { name: "Enquiry date", type: "Date" },
          { name: "Last activity", type: "Date" },
          { name: "Lifecycle stage", type: "Dropdown" },
        ],
      },
      {
        folder: "Reviews",
        fields: [
          { name: "Review rating", type: "Dropdown" },
          { name: "Review comment", type: "Multi-line" },
          { name: "Review status", type: "Dropdown" },
          { name: "Review date", type: "Date" },
        ],
      },
      {
        folder: "General Info",
        fields: [
          { name: "Business name", type: "Text" },
          { name: "Business tenure", type: "Dropdown" },
          { name: "Street address", type: "Text" },
          { name: "Suburb", type: "Text" },
          { name: "State", type: "Dropdown" },
          { name: "Postcode", type: "Text" },
          { name: "Website", type: "Text" },
          { name: "Time zone", type: "Dropdown" },
        ],
      },
      {
        folder: "Additional Info",
        fields: [
          { name: "Lead source detail", type: "Text" },
          { name: "Device", type: "Text" },
          { name: "UTM campaign", type: "Text" },
          { name: "Source URL", type: "Text" },
          { name: "Marketing opt-out", type: "Checkbox" },
          { name: "Tags", type: "Multi-select" },
        ],
      },
    ],
  },
  {
    id: "opportunity",
    label: "Opportunity",
    icon: "pipeline",
    folders: [
      {
        folder: "Purpose",
        fields: [
          { name: "Finance purpose", type: "Dropdown" },
          { name: "Product type", type: "Dropdown" },
          { name: "Requested amount", type: "Currency" },
          { name: "Preferred term (months)", type: "Number" },
          { name: "Deposit / trade-in", type: "Currency" },
          { name: "Preferred lender", type: "Dropdown" },
          { name: "Urgency", type: "Dropdown" },
        ],
      },
      {
        folder: "Asset Purchase",
        fields: [
          { name: "Asset type", type: "Dropdown" },
          { name: "Make & model", type: "Text" },
          { name: "Year", type: "Number" },
          { name: "Condition", type: "Dropdown" },
          { name: "Purchase price", type: "Currency" },
          { name: "Valuation", type: "Currency" },
          { name: "Supplier / dealer", type: "Text" },
          { name: "VIN / serial", type: "Text" },
          { name: "Registration", type: "Text" },
        ],
      },
      {
        folder: "Employment & Income",
        fields: [
          { name: "Employment type", type: "Dropdown" },
          { name: "Employer", type: "Text" },
          { name: "Time in current role", type: "Dropdown" },
          { name: "Gross annual income", type: "Currency" },
          { name: "Net monthly income", type: "Currency" },
          { name: "ABN", type: "Text" },
          { name: "GST registered", type: "Checkbox" },
          { name: "Secondary income", type: "Currency" },
        ],
      },
      {
        folder: "Assets & Liabilities",
        fields: [
          { name: "Cash at bank", type: "Currency" },
          { name: "Property owned", type: "Checkbox" },
          { name: "Property value", type: "Currency" },
          { name: "Mortgage balance", type: "Currency" },
          { name: "Credit card limits", type: "Currency" },
          { name: "Personal loans", type: "Currency" },
          { name: "Other assets", type: "Currency" },
          { name: "Other liabilities", type: "Currency" },
        ],
      },
      {
        folder: "Expenses",
        fields: [
          { name: "Living expenses (HEM)", type: "Currency" },
          { name: "Number of dependants", type: "Number" },
          { name: "Housing repayment", type: "Currency" },
          { name: "Other commitments", type: "Currency" },
        ],
      },
      {
        folder: "Deal & Status",
        fields: [
          { name: "Pipeline stage", type: "Dropdown" },
          { name: "Lender", type: "Dropdown" },
          { name: "Lender application ID", type: "Text" },
          { name: "Writing rate (%)", type: "Number" },
          { name: "Establishment fee", type: "Currency" },
          { name: "Approval status", type: "Dropdown" },
          { name: "Approval date", type: "Date" },
          { name: "Settlement date", type: "Date" },
          { name: "Commission", type: "Currency" },
        ],
      },
    ],
  },
  {
    id: "referrer",
    label: "Referrer",
    icon: "custom_object",
    folders: [
      {
        folder: "Referrer / Partner",
        fields: [
          { name: "Partner name", type: "Text" },
          { name: "Partner type", type: "Dropdown" },
          { name: "Company", type: "Text" },
          { name: "ABN", type: "Text" },
          { name: "Email", type: "Email" },
          { name: "Phone", type: "Phone" },
          { name: "Agreement status", type: "Dropdown" },
          { name: "Commission split (%)", type: "Number" },
          { name: "First referral date", type: "Date" },
          { name: "Referrals to date", type: "Number" },
        ],
      },
    ],
  },
  {
    id: "seller",
    label: "Seller",
    icon: "custom_object",
    folders: [
      {
        folder: "Seller / Supplier",
        fields: [
          { name: "Dealer name", type: "Text" },
          { name: "Dealer contact", type: "Text" },
          { name: "ABN", type: "Text" },
          { name: "Dealer type", type: "Dropdown" },
          { name: "Email", type: "Email" },
          { name: "Phone", type: "Phone" },
          { name: "Payout account", type: "Text" },
          { name: "Payout date", type: "Date" },
        ],
      },
    ],
  },
];

/* Flattened Item[] for the dictionary (category = "Object · Section"). */
export const PROPOSED_CUSTOM_FIELD_ITEMS: Item[] = PROPOSED_CUSTOM_FIELD_OBJECTS.flatMap((o) =>
  o.folders.flatMap((f) =>
    f.fields.map((fl, i) => ({
      id: `pcf-${o.id}-${f.folder}-${i}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      object: "custom_object" as const,
      name: fl.name,
      category: o.id === "contact" ? f.folder : `${o.label} · ${f.folder}`,
      type: fl.type,
      source: "Finance OS",
      status: "built" as const,
    }))
  )
);

export const PROPOSED_CUSTOM_FIELD_COUNT = PROPOSED_CUSTOM_FIELD_ITEMS.length;
