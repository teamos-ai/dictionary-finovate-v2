/* ============================================================================
 * proposedCustomFields.ts — the PROPOSED governed custom-field ecosystem (after
 * plane). One clean home for every data point, organised by object → section:
 *   • Contact      — the six-section contact model (the person).
 *   • Opportunity  — the deal spine: the five approved sections (Purpose · Asset
 *                    Purchase · Employment & Income · Expenses · Assets ·
 *                    Liabilities) + Applicants + Deal & Status; where the two
 *                    forms (Finance Enquiry, Finance Application) land.
 *   • Referrer     — the broker/referrer partner record, built out to the full
 *                    broker-onboarding blueprint (identity · onboarding ·
 *                    the 8-item checklist · engagement · commission).
 *   • Seller       — the dealer/supplier record.
 *
 * Built out from 98 → a robust, asset-finance-complete spine grounded in the
 * Finance Enquiry + Application field inventory and the broker onboarding
 * blueprint (v1.0, 9 Oct 2026). It consolidates the real 63 Applicant + 98
 * Application fields (modelled twice) into one deal spine — nothing modelled
 * twice. Types are GHL field types; a proposed design — Tumai finalises the
 * exact fields, mappings and routing.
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
          { name: "Mobile", type: "Phone" },
          { name: "Date of birth", type: "Date" },
          { name: "DOB (lender format)", type: "Text" },
          { name: "Relationship type", type: "Dropdown" },
          { name: "Contact source", type: "Dropdown" },
          { name: "Preferred contact method", type: "Dropdown" },
          { name: "Marketing consent", type: "Checkbox" },
        ],
      },
      {
        folder: "Referrer",
        fields: [
          { name: "Referred by", type: "Text" },
          { name: "Referrer partner", type: "Text" },
          { name: "Referral source", type: "Dropdown" },
          { name: "Referral date", type: "Date" },
          { name: "Referral reward status", type: "Dropdown" },
        ],
      },
      {
        folder: "Engagement Score",
        fields: [
          { name: "Engagement score", type: "Number" },
          { name: "Engagement status", type: "Dropdown" },
          { name: "Lifecycle stage", type: "Dropdown" },
          { name: "Enquiry date", type: "Date" },
          { name: "Last activity", type: "Date" },
          { name: "Lead score band", type: "Dropdown" },
        ],
      },
      {
        folder: "Reviews",
        fields: [
          { name: "Review rating", type: "Dropdown" },
          { name: "Review comment", type: "Multi-line" },
          { name: "Review status", type: "Dropdown" },
          { name: "Review platform", type: "Dropdown" },
          { name: "Review date", type: "Date" },
        ],
      },
      {
        folder: "General Info",
        fields: [
          { name: "Business name", type: "Text" },
          { name: "Trading name", type: "Text" },
          { name: "ABN", type: "Text" },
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
          { name: "UTM source", type: "Text" },
          { name: "UTM medium", type: "Text" },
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
          { name: "Finance use (consumer/commercial)", type: "Dropdown" },
          { name: "Product type", type: "Dropdown" },
          { name: "Requested amount", type: "Currency" },
          { name: "Preferred term (months)", type: "Number" },
          { name: "Balloon / residual (%)", type: "Number" },
          { name: "Deposit / trade-in", type: "Currency" },
          { name: "Preferred lender", type: "Dropdown" },
          { name: "Urgency", type: "Dropdown" },
          { name: "Deal reference", type: "Text" },
        ],
      },
      {
        folder: "Asset Purchase",
        fields: [
          { name: "Asset type", type: "Dropdown" },
          { name: "Asset condition", type: "Dropdown" },
          { name: "Make", type: "Text" },
          { name: "Model", type: "Text" },
          { name: "Variant", type: "Text" },
          { name: "Year", type: "Number" },
          { name: "Purchase price", type: "Currency" },
          { name: "Supplier type (dealer/private)", type: "Dropdown" },
          { name: "Supplier / dealer", type: "Text" },
          { name: "Supplier ABN", type: "Text" },
          { name: "VIN / serial", type: "Text" },
          { name: "Odometer / hours", type: "Number" },
          { name: "Registration", type: "Text" },
          { name: "GST on asset", type: "Checkbox" },
        ],
      },
      {
        folder: "Applicants",
        fields: [
          { name: "Number of applicants", type: "Number" },
          { name: "Applicant type (sole/joint)", type: "Dropdown" },
          { name: "Co-applicant name", type: "Text" },
          { name: "Co-applicant email", type: "Email" },
          { name: "Co-applicant phone", type: "Phone" },
          { name: "Co-applicant living situation", type: "Dropdown" },
        ],
      },
      {
        folder: "Employment & Income",
        fields: [
          { name: "Employment status", type: "Dropdown" },
          { name: "Employer", type: "Text" },
          { name: "Occupation", type: "Text" },
          { name: "Industry", type: "Dropdown" },
          { name: "Time in current role", type: "Dropdown" },
          { name: "Time at address", type: "Dropdown" },
          { name: "Gross annual income", type: "Currency" },
          { name: "Net monthly income", type: "Currency" },
          { name: "Secondary income", type: "Currency" },
          { name: "ABN", type: "Text" },
          { name: "GST registered", type: "Checkbox" },
          { name: "Business start date", type: "Date" },
        ],
      },
      {
        folder: "Expenses",
        fields: [
          { name: "Number of dependants", type: "Number" },
          { name: "Housing status", type: "Dropdown" },
          { name: "Housing repayment (monthly)", type: "Currency" },
          { name: "Food & groceries", type: "Currency" },
          { name: "Utilities", type: "Currency" },
          { name: "Phone & internet", type: "Currency" },
          { name: "Transport", type: "Currency" },
          { name: "Other living expenses", type: "Currency" },
          { name: "Total monthly expenses", type: "Currency" },
        ],
      },
      {
        folder: "Assets",
        fields: [
          { name: "Property owned", type: "Checkbox" },
          { name: "Property value", type: "Currency" },
          { name: "Cash at bank", type: "Currency" },
          { name: "Vehicles value", type: "Currency" },
          { name: "Home contents", type: "Currency" },
          { name: "Superannuation", type: "Currency" },
          { name: "Other assets", type: "Currency" },
          { name: "Total assets", type: "Currency" },
        ],
      },
      {
        folder: "Liabilities",
        fields: [
          { name: "Credit card limit", type: "Currency" },
          { name: "Credit card balance", type: "Currency" },
          { name: "Personal loans", type: "Currency" },
          { name: "Secured loans", type: "Currency" },
          { name: "Investment property loans", type: "Currency" },
          { name: "Property loan balance", type: "Currency" },
          { name: "Other liabilities", type: "Currency" },
          { name: "Total liabilities", type: "Currency" },
        ],
      },
      {
        folder: "Deal & Status",
        fields: [
          { name: "Pipeline stage", type: "Dropdown" },
          { name: "Lender", type: "Dropdown" },
          { name: "Lender application ID", type: "Text" },
          { name: "Writing rate (%)", type: "Number" },
          { name: "Comparison rate (%)", type: "Number" },
          { name: "Establishment fee", type: "Currency" },
          { name: "Monthly repayment", type: "Currency" },
          { name: "Approval status", type: "Dropdown" },
          { name: "Pre-approval date", type: "Date" },
          { name: "Approval date", type: "Date" },
          { name: "Settlement date", type: "Date" },
          { name: "Finance end date", type: "Date" },
          { name: "Commission", type: "Currency" },
          { name: "Financials verified", type: "Checkbox" },
          { name: "Verified by", type: "Text" },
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
        folder: "Partner Identity",
        fields: [
          { name: "Partner name", type: "Text" },
          { name: "Partner type", type: "Dropdown" },
          { name: "Legal name", type: "Text" },
          { name: "Trading name", type: "Text" },
          { name: "ABN", type: "Text" },
          { name: "ACL / credit rep number", type: "Text" },
          { name: "Aggregator name", type: "Text" },
          { name: "Email", type: "Email" },
          { name: "Phone", type: "Phone" },
          { name: "Business address", type: "Text" },
          { name: "Business logo", type: "File" },
          { name: "Registration source", type: "Dropdown" },
          { name: "Website", type: "Text" },
        ],
      },
      {
        folder: "Onboarding",
        fields: [
          { name: "Relationship type", type: "Dropdown" },
          { name: "Broker journey type", type: "Dropdown" },
          { name: "Onboarding status", type: "Dropdown" },
          { name: "Approval status", type: "Dropdown" },
          { name: "Application received date", type: "Date" },
          { name: "Approval date", type: "Date" },
          { name: "Approved by", type: "Text" },
          { name: "Assigned relationship manager", type: "Dropdown" },
          { name: "On-hold reason", type: "Multi-line" },
          { name: "Decline reason", type: "Multi-line" },
        ],
      },
      {
        folder: "Onboarding Checklist",
        fields: [
          { name: "Application form status", type: "Dropdown" },
          { name: "Business name status", type: "Dropdown" },
          { name: "ABN status", type: "Dropdown" },
          { name: "Business address status", type: "Dropdown" },
          { name: "Aggregator details status", type: "Dropdown" },
          { name: "Bank statement status", type: "Dropdown" },
          { name: "ACL / credit rep status", type: "Dropdown" },
          { name: "Business logo status", type: "Dropdown" },
          { name: "Last reviewer", type: "Text" },
          { name: "Last review date", type: "Date" },
          { name: "Rejection reason", type: "Multi-line" },
          { name: "Secure upload reference", type: "Text" },
        ],
      },
      {
        folder: "Engagement",
        fields: [
          { name: "Engagement status", type: "Dropdown" },
          { name: "First referral date", type: "Date" },
          { name: "Last referral date", type: "Date" },
          { name: "Referrals to date", type: "Number" },
          { name: "Referrals settled", type: "Number" },
          { name: "Training completed", type: "Checkbox" },
          { name: "Portal access", type: "Checkbox" },
          { name: "Last check-in date", type: "Date" },
        ],
      },
      {
        folder: "Commission & Payment",
        fields: [
          { name: "Commission split (%)", type: "Number" },
          { name: "Commission model", type: "Dropdown" },
          { name: "Payment account name", type: "Text" },
          { name: "Payout BSB", type: "Text" },
          { name: "Payout reference", type: "Text" },
          { name: "Last payout date", type: "Date" },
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
          { name: "Trading name", type: "Text" },
          { name: "ABN", type: "Text" },
          { name: "Dealer type", type: "Dropdown" },
          { name: "Email", type: "Email" },
          { name: "Phone", type: "Phone" },
          { name: "Business address", type: "Text" },
          { name: "Payout account name", type: "Text" },
          { name: "Payout BSB", type: "Text" },
          { name: "Payout reference", type: "Text" },
          { name: "Preferred supplier", type: "Checkbox" },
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
