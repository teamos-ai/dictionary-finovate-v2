/* ============================================================================
 * proposedContact.ts — the PROPOSED contact model (after plane).
 *
 * Eight sections, approved by Tumai on 6 Dec 2026 and built in the GoHighLevel
 * Asset OS sub-account. This replaces the 6 Nov six-section contact
 * (Contact · Referrer · Engagement Score · Reviews · General Info · Additional Info).
 *
 *   Contact · Relationships · Customer Profile · Financial Overview ·
 *   Engagement · Reviews & Feedback · Preferences & Consent · Source & System
 *
 * Field names, order and types are the Asset OS field register read back on
 * 6 Dec 2026. Legacy rows are omitted. Definitions are plain English from each
 * field's authoritative source and update rule. Demo values are one sample
 * person (Jordan Ellison), not a real customer.
 *
 * Native controls (owner, followers, tags, DND, associations) are type "Native".
 * They belong on the record preview. The custom-field dictionary leaves them
 * out of the count. Standard GHL fields stay type "Standard".
 *
 * Financial Overview is headed "Latest declared financial position — as at
 * [date]". The as-at date and the last-sync date are separate fields.
 * Nothing here is labelled verified. An unknown demo value is left blank.
 * Proposed (after) plane only. The Current contact record is untouched.
 * ========================================================================== */
import type { GhlContact, GhlFolder } from "./contactRecord";
import type { Item } from "../types";

export interface ProposedField {
  name: string;
  /** Plain-English definition for the contact dictionary. */
  def: string;
  /** Illustrative value on the sample record. Blank means unknown. */
  value?: string;
  /**
   * Register type, normalised: Text, Number, Monetary, Date, Dropdown,
   * Multi-line, Phone, Checkbox, plus Standard (native GHL standard field)
   * and Native (owner, followers, tags, DND, associations — not a custom field).
   */
  type: string;
}
export interface ProposedSection {
  name: string;
  /** How the section is read when that differs from its name. */
  shownAs?: string;
  fields: ProposedField[];
}

const FINANCIAL_AS_AT = "Latest declared financial position — as at";

export const PROPOSED_CONTACT_SECTIONS: ProposedSection[] = [
  {
    name: "Contact",
    fields: [
      {
        name: "First name",
        type: "Standard",
        def: "Given name on the GoHighLevel contact. Kept as the confirmed current value; a sync fills it only when it is blank or a newer value is confirmed.",
        value: "Jordan",
      },
      {
        name: "Last name",
        type: "Standard",
        def: "Family name on the GoHighLevel contact. Same confirmation rule as first name.",
        value: "Ellison",
      },
      {
        name: "Preferred name",
        type: "Text",
        def: "The name the customer or a staff member supplied, when it differs from the legal name.",
      },
      {
        name: "Email",
        type: "Standard",
        def: "Primary email, and the key used to match the contact. Changed only when the new address is confirmed.",
        value: "jordan.ellison@gmail.com",
      },
      {
        name: "Mobile (primary phone)",
        type: "Standard",
        def: "Primary mobile for calls and SMS.",
        value: "+61 478 220 915",
      },
      {
        name: "Alternative / home phone",
        type: "Phone",
        def: "A second number on the contact, when they have one.",
      },
      {
        name: "Date of birth",
        type: "Standard",
        def: "Identity date on the contact. Confirm it before changing it.",
        value: "14 Mar 1989",
      },
      {
        name: "Residential street address",
        type: "Standard",
        def: "Current residential street only. Updated when confirmed, and never copied back onto an earlier opportunity.",
        value: "48 Riverbank Dr",
      },
      {
        name: "Suburb / city",
        type: "Standard",
        def: "Current residential suburb or city. Same rule as the street: update when confirmed, never copied back onto an earlier opportunity.",
        value: "Helensvale",
      },
      {
        name: "State",
        type: "Standard",
        def: "Current residential state. Same rule as the street address.",
        value: "QLD",
      },
      {
        name: "Postcode",
        type: "Standard",
        def: "Current residential postcode. Same rule as the street address.",
        value: "4212",
      },
      {
        name: "Country",
        type: "Standard",
        def: "Current residential country. Same rule as the street address.",
        value: "Australia",
      },
      {
        name: "Time zone",
        type: "Standard",
        def: "Time zone for the current residential address, so calls are booked in local time.",
        value: "Australia/Brisbane",
      },
    ],
  },
  {
    name: "Relationships",
    fields: [
      {
        name: "Contact roles",
        type: "Dropdown",
        def: "What this person is to Finovate: Customer, Referrer, or Customer & Referrer. Both are set when a customer also refers.",
        value: "Customer & Referrer",
      },
      {
        name: "Contact owner",
        type: "Native",
        def: "Native GoHighLevel owner. The person responsible for the ongoing relationship, not the broker on a loan.",
      },
      {
        name: "Followers",
        type: "Native",
        def: "Native GoHighLevel followers on this contact.",
      },
      {
        name: "Contact type",
        type: "Standard",
        def: "Native lead or customer type. Roles live in Contact roles, not here.",
        value: "Customer",
      },
      {
        name: "Linked Referrer profile (this person)",
        type: "Native",
        def: "Association to this person's own Referrer record. Asset OS has no Referrer object yet, so this is a link rather than a custom field.",
      },
      {
        name: "Referrer profile ID (this person)",
        type: "Text",
        def: "This person's own partner-record ID. Set once when that record is created, never from a referral they later make.",
      },
      {
        name: "Original referring partner (business)",
        type: "Text",
        def: "The business that first introduced this person, from that first opportunity. Written once, and only while blank. Each later loan keeps its own referrer on the opportunity.",
        value: "Hales Accounting",
      },
      {
        name: "Original referring partner (email)",
        type: "Text",
        def: "The person at that first referring partner, from the first Referral Submission. Written once, and only while blank.",
        value: "Dan Hale · dan.hale@halesaccounting.com.au",
      },
      {
        name: "Original referring partner ID",
        type: "Text",
        def: "Stable ID of the original referring partner, not their name. Written once.",
      },
      {
        name: "Linked company / business",
        type: "Native",
        def: "Native company association. Business name, ABN, trading name and business address live on the company, not on this contact.",
        value: "Ellison Earthworks Pty Ltd",
      },
      {
        name: "Finovate broker (per application)",
        type: "Native",
        def: "Shown from each linked opportunity's owner. Asset OS has no Broker object, so this is an association, not a custom field.",
      },
    ],
  },
  {
    name: "Customer Profile",
    fields: [
      {
        name: "Housing status",
        type: "Dropdown",
        def: "Housing situation from the newest application declaration. Blank means it was not stated. Not edited on the contact.",
        value: "Mortgage",
      },
      {
        name: "Marital status",
        type: "Dropdown",
        def: "Marital status from the newest application declaration. Blank means it was not stated.",
      },
      {
        name: "Number of dependants",
        type: "Number",
        def: "Dependant count from the newest application declaration. Blank means it was not stated, and is never stored as zero.",
      },
      {
        name: "Employment type",
        type: "Dropdown",
        def: "Employment type from the newest application declaration. Blank means it was not stated.",
        value: "Self-employed",
      },
      {
        name: "Has investment property",
        type: "Dropdown",
        def: "Whether the newest declaration includes an investment property. Blank means it was not stated, not that they have none.",
      },
      {
        name: "Customer profile source application",
        type: "Text",
        def: "Deal reference or Ambition application ID, and which applicant, for the declaration these profile fields came from.",
        value: "FIN-2026-0412",
      },
      {
        name: "Customer profile effective date",
        type: "Date",
        def: "Date of that declaration. This is what decides whether the profile is current, not the sync date.",
        value: "01 Mar 2026",
      },
      {
        name: "Customer profile last sync",
        type: "Date",
        def: "Stamped each time a write of the profile succeeds. Separate from the declaration date.",
        value: "06 Dec 2026",
      },
    ],
  },
  {
    name: "Financial Overview",
    shownAs: "Latest declared financial position — as at [date]",
    fields: [
      {
        name: FINANCIAL_AS_AT,
        type: "Date",
        def: "Declaration date of the source application. The section is read as 'Latest declared financial position — as at' this date. It is not the sync date.",
        value: "01 Mar 2026",
      },
      {
        name: "Financial information source application",
        type: "Text",
        def: "Deal reference or Ambition application ID the figures were copied from.",
        value: "FIN-2026-0412",
      },
      {
        name: "Financial information applicant position",
        type: "Dropdown",
        def: "Which applicant block was used, so a joint application stays attributed to the right person.",
        value: "Applicant 1",
      },
      {
        name: "Financial information last sync",
        type: "Date",
        def: "Stamped on each write. Never used to decide how fresh the figures are — that is the as-at date.",
        value: "06 Dec 2026",
      },
      {
        name: "Credit card count",
        type: "Number",
        def: "Copied as one set from the newest declaration for this applicant. Blank stays blank. Never added up across applications.",
        value: "2",
      },
      {
        name: "Total credit card balance",
        type: "Monetary",
        def: "Copied as one set from that same declaration. Blank stays blank.",
        value: "$4,200",
      },
      {
        name: "Total credit card limit",
        type: "Monetary",
        def: "Copied as one set from that same declaration. Blank stays blank.",
        value: "$15,000",
      },
      {
        name: "Mortgaged property count",
        type: "Number",
        def: "Copied as one set from that same declaration. Blank stays blank.",
        value: "1",
      },
      {
        name: "Mortgaged property balance",
        type: "Monetary",
        def: "Copied as one set from that same declaration. Blank stays blank. The home mortgage is a separate figure and is not added into this one.",
        value: "$420,000",
      },
      {
        name: "Home mortgage lender",
        type: "Text",
        def: "Lender named on that same declaration.",
        value: "Westpac",
      },
      {
        name: "Home mortgage balance",
        type: "Monetary",
        def: "Home loan balance from that same declaration, shown on its own. Not added into the mortgaged property balance.",
        value: "$615,000",
      },
      {
        name: "Outright-owned property count",
        type: "Number",
        def: "Properties owned outright on that declaration. Blank stays blank, and is never stored as zero.",
      },
      {
        name: "Secured vehicle loan count",
        type: "Number",
        def: "Secured vehicle loans on that declaration. Not personal loans. Blank stays blank.",
        value: "1",
      },
      {
        name: "Secured vehicle loan balance",
        type: "Monetary",
        def: "Balance of those secured vehicle loans. Not personal loans. Blank stays blank.",
        value: "$38,400",
      },
    ],
  },
  {
    name: "Engagement",
    fields: [
      {
        name: "Engagement score",
        type: "Number",
        def: "A score from an approved scoring rule. Left blank until that rule exists.",
      },
      {
        name: "Engagement band",
        type: "Dropdown",
        def: "Hot, Warm, Cold or Dormant, and only from approved thresholds. Left blank until those thresholds exist.",
      },
      {
        name: "First enquiry date",
        type: "Date",
        def: "Date of the first form submission or the first opportunity. Written once.",
        value: "28 Sep 2026",
      },
      {
        name: "Last meaningful interaction",
        type: "Date",
        def: "Date of the last qualifying conversation or appointment. Updated only when one of those happens.",
        value: "03 Nov 2026",
      },
      {
        name: "Next follow-up date",
        type: "Date",
        def: "The follow-up the contact owner agreed, or the earliest open task.",
        value: "12 Dec 2026",
      },
      {
        name: "Enquiry topic",
        type: "Dropdown",
        def: "Topic of the latest enquiry, from the Contact Us form.",
        value: "Asset finance",
      },
      {
        name: "Enquiry message",
        type: "Multi-line",
        def: "Message on the latest enquiry, from Contact Us or Broker Enquiry.",
        value: "Looking at finance for a work ute.",
      },
      {
        name: "Partner status",
        type: "Dropdown",
        def: "Mirror of the linked Referrer record. Only for contacts with the Referrer role.",
      },
      {
        name: "Partner first referral date",
        type: "Date",
        def: "Mirror of the Referrer record. Written once, from the first attributed referral.",
      },
      {
        name: "Partner last referral date",
        type: "Date",
        def: "Mirror of the Referrer record. Updated on each attributed referral.",
      },
      {
        name: "Partner referral count",
        type: "Number",
        def: "Mirror of the Referrer record: how many referral opportunities are attributed. Fees and rewards are not stored on the contact.",
      },
    ],
  },
  {
    name: "Reviews & Feedback",
    fields: [
      {
        name: "Latest review status",
        type: "Dropdown",
        def: "Status of the latest review only.",
        value: "Published",
      },
      {
        name: "Review rating",
        type: "Dropdown",
        def: "Rating on the latest review only.",
        value: "5",
      },
      {
        name: "Latest review comment",
        type: "Multi-line",
        def: "Written comment on the latest review only.",
        value: "Quick and clear — sorted my ute finance in a week.",
      },
      {
        name: "Review platform",
        type: "Dropdown",
        def: "Where the latest review was left.",
        value: "Google",
      },
      {
        name: "Latest review date",
        type: "Date",
        def: "Date of the latest review only.",
        value: "22 Oct 2026",
      },
      {
        name: "Review link",
        type: "Text",
        def: "Link to the latest review only.",
      },
      {
        name: "Review application reference",
        type: "Text",
        def: "Deal reference the latest review relates to.",
        value: "FIN-2026-0412",
      },
      {
        name: "Previous reviews (history)",
        type: "Multi-line",
        def: "Older reviews, appended here before the latest fields are overwritten. Never truncated.",
      },
    ],
  },
  {
    name: "Preferences & Consent",
    fields: [
      {
        name: "Channel DND (Email, SMS, Calls…)",
        type: "Native",
        def: "Native channel block for email, SMS, calls and the rest, including an SMS STOP. A sync never clears it.",
      },
      {
        name: "Preferred contact method",
        type: "Dropdown",
        def: "How the customer asked to be contacted.",
        value: "Mobile",
      },
      {
        name: "Email marketing permission",
        type: "Dropdown",
        def: "Granted or Withdrawn. Blank means no decision is on file, which is not consent. A sync never reverses a withdrawal.",
        value: "Granted",
      },
      {
        name: "SMS marketing permission",
        type: "Dropdown",
        def: "Granted or Withdrawn, on the same rule as email. An SMS STOP also sets the native SMS block.",
        value: "Granted",
      },
      {
        name: "Marketing consent source",
        type: "Text",
        def: "The form, channel or person the marketing decision came from.",
        value: "Finance Enquiry",
      },
      {
        name: "Marketing consent date",
        type: "Date",
        def: "Date the marketing permission was granted.",
        value: "28 Sep 2026",
      },
      {
        name: "Marketing withdrawal date",
        type: "Date",
        def: "Date a marketing permission was withdrawn. A sync never clears it.",
      },
      {
        name: "Marketing consent (form capture, email & SMS)",
        type: "Checkbox",
        def: "The raw combined email-and-SMS tick from Finance Enquiry or the newsletter form. It feeds the two permission fields.",
        value: "Yes",
      },
      {
        name: "Data-storage consent (application data)",
        type: "Checkbox",
        def: "The raw tick on the Finance Application for storing application data.",
        value: "Yes",
      },
      {
        name: "Data-storage consent date",
        type: "Date",
        def: "Date that application was submitted.",
        value: "01 Mar 2026",
      },
      {
        name: "Data-storage consent evidence",
        type: "Text",
        def: "Submission ID or PDF link for that tick.",
        value: "FIN-2026-0412",
      },
      {
        name: "Consent & withdrawal evidence log",
        type: "Multi-line",
        def: "Append-only log: when, which channel, what was decided, the source, and the evidence.",
        value:
          "01 Mar 2026 · Finance Application · data-storage granted · FIN-2026-0412. 28 Sep 2026 · Finance Enquiry · email and SMS granted.",
      },
      {
        name: "Terms & privacy consent",
        type: "Checkbox",
        def: "The raw terms and privacy tick from the form.",
        value: "Yes",
      },
      {
        name: "Service contact consent",
        type: "Checkbox",
        def: "The raw tick allowing Finovate to contact them about the service.",
        value: "Yes",
      },
      {
        name: "Partner-confirmed client consent",
        type: "Checkbox",
        def: "The raw tick that a partner confirmed the client's consent, from Referral Submission.",
      },
      {
        name: "Partner declaration",
        type: "Checkbox",
        def: "The raw partner declaration tick, from the Broker Application.",
      },
      {
        name: "Partner terms & privacy consent",
        type: "Checkbox",
        def: "The raw partner terms and privacy tick, from the Broker Application.",
      },
    ],
  },
  {
    name: "Source & System",
    fields: [
      {
        name: "Original contact source",
        type: "Standard",
        def: "Native source of the contact. Written once.",
        value: "Referral",
      },
      {
        name: "Source detail",
        type: "Text",
        def: "Detail of that first touch. Written once.",
        value: "Hales Accounting",
      },
      {
        name: "First-touch campaign (UTM campaign)",
        type: "Text",
        def: "UTM campaign on the first touch. Written once.",
      },
      {
        name: "UTM source",
        type: "Text",
        def: "UTM source on the first touch. Written once.",
      },
      {
        name: "UTM medium",
        type: "Text",
        def: "UTM medium on the first touch. Written once.",
      },
      {
        name: "First-touch landing page",
        type: "Text",
        def: "The first page they landed on. Written once.",
      },
      {
        name: "Device",
        type: "Text",
        def: "Device on the first touch. Written once.",
        value: "Mobile — iOS",
      },
      {
        name: "Ambition client ID",
        type: "Text",
        def: "Stable client ID set by the integration, used to match the contact.",
      },
      {
        name: "Current deal reference",
        type: "Text",
        def: "Helper copy of the latest opportunity's deal reference. The reference of record stays on each opportunity.",
        value: "FIN-2026-0412",
      },
      {
        name: "Applicant 2 link reference",
        type: "Text",
        def: "Technical link written by the Finance Application survey.",
      },
      {
        name: "DOB (lender format)",
        type: "Text",
        def: "Date of birth reformatted for a lender. Derived from Date of birth.",
        value: "14/03/1989",
      },
      {
        name: "Sync status",
        type: "Dropdown",
        def: "Where the integration last left this contact: Not synced, Synced, Sync error, or Needs reconciliation.",
        value: "Synced",
      },
      {
        name: "Last successful sync",
        type: "Date",
        def: "Stamped when a sync succeeds. Separate from any declaration date.",
        value: "06 Dec 2026",
      },
      {
        name: "Reconciliation issues",
        type: "Multi-line",
        def: "Written when the right source cannot be determined. The sync does not silently keep whichever value arrived last.",
      },
      {
        name: "Tags",
        type: "Native",
        def: "Governed native tags. There is no Tags custom field.",
        value: "asset-motor-vehicle",
      },
    ],
  },
];

/* The dictionary (left panel) reuses the standard fq card-index drawer.
 * Each contact field is a card: its section is the coloured subject tab, its
 * plain-English definition is the card note. Native controls are included
 * here because this drawer describes the record, not the custom-field list. */
export const PROPOSED_CONTACT_DICT_ITEMS: Item[] = PROPOSED_CONTACT_SECTIONS.flatMap((s) =>
  s.fields.map((f, i) => ({
    id: `pc-${s.name}-${i}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    object: "contact" as const,
    name: f.name,
    category: s.name,
    type: f.type,
    source: "Finance OS",
    status: "built" as const,
    note: f.def,
  }))
);

/** Section heading for Financial Overview on the sample record. */
export function proposedSectionCaption(section: ProposedSection): string | undefined {
  if (!section.shownAs) return undefined;
  const asAt = section.fields.find((f) => f.name === FINANCIAL_AS_AT)?.value;
  return asAt ? section.shownAs.replace("[date]", asAt) : section.shownAs;
}

/* The record preview reuses the Current record's GhlContact shape, so the same
 * GHL contact panel renders these eight sections, collapsed. Caption is carried
 * on the folder object for Financial Overview; GhlFolder does not declare it,
 * and the Current record never sets it. */
function toFolder(section: ProposedSection): GhlFolder & { caption?: string } {
  const folder: GhlFolder & { caption?: string } = {
    name: section.name,
    fields: section.fields.map((f) => ({ name: f.name, value: f.value })),
  };
  const caption = proposedSectionCaption(section);
  if (caption) folder.caption = caption;
  return folder;
}

export const PROPOSED_CONTACT_RECORD: GhlContact = {
  name: "Jordan Ellison",
  avatar: "avatar-3.jpg",
  tags: ["asset-motor-vehicle"],
  source: "Referral · Hales Accounting",
  type: "Customer & Referrer",
  createdBy: "FINANCE OS",
  createdOn: "5 Nov 2026, 3:53 PM (AEST)",
  folders: PROPOSED_CONTACT_SECTIONS.map(toFolder),
};
