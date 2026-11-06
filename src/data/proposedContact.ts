/* ============================================================================
 * proposedContact.ts — the PROPOSED contact model (after plane). The contact is
 * consolidated to the approved SIX sections (Tumai, 6 Nov 2026):
 *   Contact · Referrer · Engagement Score · Reviews · General Info · Additional Info
 * Application/finance/asset data deliberately lives on the OPPORTUNITY, not the
 * contact — keeping the contact clean. Fields are a proposed, simplified
 * organisation of the client's real fields; values are illustrative demo data for
 * one sample contact (not a real person); definitions are plain-English. Detailed
 * fields and routing remain Tumai's to finalise. Proposed (after) plane only.
 * ========================================================================== */
import type { GhlContact } from "./contactRecord";
import type { Item } from "../types";

export interface ProposedField {
  name: string;
  def: string; // plain-English definition (the dictionary)
  value?: string; // illustrative value (the record preview)
}
export interface ProposedSection {
  name: string;
  fields: ProposedField[];
}

export const PROPOSED_CONTACT_SECTIONS: ProposedSection[] = [
  {
    name: "Contact",
    fields: [
      { name: "First name", def: "The contact's given name.", value: "Jordan" },
      { name: "Last name", def: "The contact's family name.", value: "Ellison" },
      { name: "Email", def: "Primary email — used for contact and record matching.", value: "jordan.ellison@gmail.com" },
      { name: "Phone", def: "Primary mobile for calls and SMS.", value: "+61 478 220 915" },
      { name: "Date of birth", def: "Used for identity and lender checks.", value: "14 Mar 1989" },
      { name: "Relationship type", def: "What this contact is to you — customer, referrer or both.", value: "Customer · Referrer" },
      { name: "Contact source", def: "Where the contact first came from.", value: "Referral — Hales Accounting" },
      { name: "Marketing consent", def: "Whether they agreed to receive messages (Spam Act).", value: "Yes" },
    ],
  },
  {
    name: "Referrer",
    fields: [
      { name: "Referrer", def: "The partner or business that referred this contact.", value: "Hales Accounting" },
      { name: "Referrer contact", def: "The person at the referring partner.", value: "Dan Hale" },
      { name: "Referral source", def: "The channel the referral came through.", value: "Accountant partner" },
      { name: "Referral date", def: "When the referral was received.", value: "02 Oct 2026" },
      { name: "Referrer fee", def: "Any agreed fee for this introduction.", value: "$300" },
      { name: "Reward sent", def: "Whether the referral reward has been sent.", value: "No" },
    ],
  },
  {
    name: "Engagement Score",
    fields: [
      { name: "Engagement score", def: "A rolling score of how active and responsive the contact is.", value: "72 / 100" },
      { name: "Engagement status", def: "Hot, warm, cold or dormant.", value: "Warm" },
      { name: "Enquiry date", def: "When the contact first enquired.", value: "28 Sep 2026" },
      { name: "Last activity", def: "The most recent interaction with the contact.", value: "03 Nov 2026" },
      { name: "Lifecycle stage", def: "Where the contact sits in the overall journey.", value: "In application" },
      { name: "First referral date", def: "When this contact first referred someone (partners).", value: "" },
    ],
  },
  {
    name: "Reviews",
    fields: [
      { name: "Review rating", def: "The star rating the contact left.", value: "★★★★★" },
      { name: "Review comment", def: "Their written feedback.", value: "Quick and clear — sorted my ute finance in a week." },
      { name: "Review status", def: "Requested, received or published.", value: "Published" },
      { name: "Review date", def: "When the review was captured.", value: "22 Oct 2026" },
      { name: "Happy to refer", def: "Whether they're willing to refer or advocate.", value: "Yes" },
    ],
  },
  {
    name: "General Info",
    fields: [
      { name: "Business name", def: "The contact's business, if any.", value: "Ellison Earthworks Pty Ltd" },
      { name: "Business tenure", def: "How long they've been trading.", value: "3–5 years" },
      { name: "Street address", def: "Residential or business address.", value: "48 Riverbank Dr" },
      { name: "Suburb", def: "Locality.", value: "Helensvale" },
      { name: "State", def: "State or territory.", value: "QLD" },
      { name: "Postcode", def: "Postal code.", value: "4212" },
      { name: "Website", def: "Their business website.", value: "ellisonearthworks.com.au" },
      { name: "Time zone", def: "For scheduling calls at the right local time.", value: "Australia/Brisbane" },
    ],
  },
  {
    name: "Additional Info",
    fields: [
      { name: "Lead source detail", def: "The specific ad, placement or campaign.", value: "Facebook Feed — ute carousel" },
      { name: "Device", def: "The device they enquired from.", value: "Mobile — iOS" },
      { name: "UTM campaign", def: "Marketing attribution for the enquiry.", value: "asset-finance-oct" },
      { name: "Source URL", def: "The page they first landed on.", value: "finovatefs.com.au/apply" },
      { name: "Marketing opt-out", def: "Whether they've opted out of marketing.", value: "No" },
      { name: "Tags", def: "Governed tags applied to this contact.", value: "asset-motor-vehicle" },
    ],
  },
];

/* The dictionary (left panel) reuses the standard fq card-index drawer
 * (DictionaryDrawer) like every other area, so it matches the page theme. Each
 * contact field is a card: its section is the coloured subject tab, its
 * plain-English definition is the card note. */
export const PROPOSED_CONTACT_DICT_ITEMS: Item[] = PROPOSED_CONTACT_SECTIONS.flatMap((s) =>
  s.fields.map((f, i) => ({
    id: `pc-${s.name}-${i}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    object: "contact" as const,
    name: f.name,
    category: s.name,
    source: "Finance OS",
    status: "built" as const,
    note: f.def,
  }))
);

/* The record preview (right panel) reuses the Current record's GhlContact shape,
 * so the SAME faithful GHL contact panel renders the proposed six sections,
 * collapsed, with a placeholder photo. */
export const PROPOSED_CONTACT_RECORD: GhlContact = {
  name: "Jordan Ellison",
  avatar: "avatar-3.jpg",
  tags: ["asset-motor-vehicle"],
  source: "Referral · Hales Accounting",
  type: "Customer · Referrer",
  createdBy: "FINANCE OS",
  createdOn: "5 Nov 2026, 3:53 PM (AEST)",
  folders: PROPOSED_CONTACT_SECTIONS.map((s) => ({
    name: s.name,
    fields: s.fields.map((f) => ({ name: f.name, value: f.value })),
  })),
};
