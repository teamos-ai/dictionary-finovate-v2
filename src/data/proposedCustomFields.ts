// OWNER DIRECTION 2026-11-08: See /Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md
// The 8 Opportunity headers below are APPROVED (8 Nov 2026). The exact FIELDS within each are
// still a proposal pending the application-ingestion mini-audit + Tumai's field-level sign-off.
/* ============================================================================
 * proposedCustomFields.ts — the PROPOSED governed custom-field ecosystem (after
 * plane), as shown in the audit dictionary. THREE objects receive NEW fields here:
 *   • Contact      — the six-section contact model (the person).
 *   • Opportunity  — the deal spine: Purpose · Asset Purchase · Applicants ·
 *                    Employment & Income · Expenses · Assets · Liabilities ·
 *                    Deal & Status; where the two forms (Finance Enquiry,
 *                    Finance Application) surface their summary.
 *   • Referrer     — the broker partner: identity, the status-tracked 8-item
 *                    onboarding checklist, the §4 architecture fields and
 *                    attribution/commission status (Leah's blueprint).
 *
 * NOTE (owner decisions, 8 Nov 2026): the EIGHT Opportunity headers above are the
 * APPROVED spine (supersedes the earlier five-header draft and the 5-vs-8 open
 * question). Per the 8 Nov decisions the applicant's financial information is a
 * snapshot held at OPPORTUNITY level; the live Applicant (~63 fields) and
 * Application (~98 fields) custom objects are RETAINED pending mapping — NOT the
 * authoritative financial store. This is the client-facing dictionary, not the
 * full build manifest. The exact FIELDS within each header are still a proposal
 * pending the application-ingestion mini-audit — do not treat this ~82-field draft
 * as complete. The partner/Referrer record (broker identity · onboarding · the
 * status-tracked 8-item checklist · engagement · commission attribution) is now
 * modelled below as the THIRD object (owner decisions, PARTNER-DECISIONS-2026-11-08).
 * Types are GHL field types; Tumai finalises the exact fields, mappings, routing.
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
    /* Referrer (broker partner) — the authoritative partner record modelled per
     * Leah's blueprint + PARTNER-DECISIONS-2026-11-08.md. Closes the audit gap:
     * the 8-item onboarding checklist is STATUS-tracked (Missing/Received/
     * Verified/Rejected per item) and the §4 architecture fields are dedicated to
     * the partner (never the consumer loan fields). Commission terms stay owner-
     * owned (Jamie/Leah); only attribution + a traceable status are modelled. */
    id: "referrer",
    label: "Referrer",
    icon: "contact",
    folders: [
      {
        folder: "Partner Identity",
        fields: [
          { name: "Legal full name", type: "Text" },
          { name: "Business / trading name", type: "Text" },
          { name: "ABN", type: "Text" },
          { name: "Business address", type: "Text" },
          { name: "Aggregator", type: "Dropdown" },
          { name: "ACL / credit-rep type", type: "Dropdown" },
          { name: "ACL / credit-rep number", type: "Text" },
          { name: "Business logo", type: "File upload" },
        ],
      },
      {
        folder: "Onboarding Status",
        fields: [
          { name: "Relationship type", type: "Dropdown" },
          { name: "Broker journey type", type: "Dropdown" },
          { name: "Onboarding status", type: "Dropdown" },
          { name: "Approval status", type: "Dropdown" },
          { name: "Engagement status", type: "Dropdown" },
          { name: "Assigned relationship manager", type: "Dropdown" },
          { name: "Registration source", type: "Dropdown" },
          { name: "Approved by", type: "Text" },
          { name: "Approval date", type: "Date" },
        ],
      },
      {
        folder: "Onboarding Checklist",
        fields: [
          { name: "Broker application — status", type: "Dropdown" },
          { name: "Legal & business name — status", type: "Dropdown" },
          { name: "ABN — status", type: "Dropdown" },
          { name: "Business address — status", type: "Dropdown" },
          { name: "Aggregator details — status", type: "Dropdown" },
          { name: "Bank statement (header only) — status", type: "Dropdown" },
          { name: "ACL / credit-rep — status", type: "Dropdown" },
          { name: "Business logo — status", type: "Dropdown" },
          { name: "Checklist reviewer", type: "Text" },
          { name: "Last review date", type: "Date" },
          { name: "Rejection reason", type: "Multi-line" },
          { name: "Secure upload reference", type: "Text" },
        ],
      },
      {
        folder: "Engagement & Commission",
        fields: [
          { name: "First referral date", type: "Date" },
          { name: "Last referral date", type: "Date" },
          { name: "Referrals submitted", type: "Number" },
          { name: "First-referral nurture stage", type: "Dropdown" },
          { name: "Commission attribution (deal ref)", type: "Text" },
          { name: "Commission status", type: "Dropdown" },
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
