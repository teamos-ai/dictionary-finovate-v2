/* ============================================================================
 * proposedTags.ts — the PROPOSED governed tag taxonomy (after plane). One
 * canonical tag per meaning (no spelling variants, no per-attempt duplicates),
 * grouped by the situation it governs across the seven-pipeline ecosystem,
 * forms and automation. Replaces the 64-tag "soup" (e.g. unsubcribed/
 * unsubscribed, the email/sms 1st/2nd/3rd-attempt sets, new lead / new consumer
 * lead / lead). Each tag's `note` is what it drives. Tumai finalises detail.
 * ========================================================================== */
import type { Item } from "../types";

interface T {
  name: string;
  note: string;
}
interface TagGroup {
  key: string;
  tags: T[];
}

/* The governed groups, in display order. */
export const PROPOSED_TAG_GROUPS: TagGroup[] = [
  {
    key: "source",
    tags: [
      { name: "source-website", note: "Stamped once at intake · web form / landing page." },
      { name: "source-referral", note: "Stamped once at intake · partner or client referral." },
      { name: "source-webinar", note: "Stamped once at intake · webinar registration." },
      { name: "source-paid-social", note: "Stamped once at intake · paid social ad." },
      { name: "source-manual", note: "Stamped once at intake · added manually by the team." },
    ],
  },
  {
    key: "lifecycle",
    tags: [
      { name: "lead-new", note: "New enquiry · enters 0 Lead Gen & Qualify. (replaces lead / new lead / new consumer lead)" },
      { name: "lead-qualified", note: "Qualified · hands to 2 Sales." },
      { name: "lead-unqualified", note: "Not a fit now · exits to nurture." },
      { name: "customer-active", note: "Settled customer · lives in 5 Client Care & Advocacy." },
      { name: "customer-past", note: "Past customer · eligible for 6 Reactivation." },
    ],
  },
  {
    key: "deal",
    tags: [
      { name: "deal-application-received", note: "3 Application · application created from Finance Application." },
      { name: "deal-docs-outstanding", note: "3 Application · drives the document-chase automation." },
      { name: "deal-submitted", note: "3 Application · lodged with the lender (Ambition)." },
      { name: "deal-approved", note: "3 Application → 4 Settlements · approved." },
      { name: "deal-settled", note: "4 Settlements · funded; hands to Client Care." },
      { name: "deal-declined", note: "3 Application · declined or on hold." },
    ],
  },
  {
    key: "partner",
    tags: [
      { name: "partner-registered", note: "1 Referrals · broker/referrer registered." },
      { name: "partner-onboarding", note: "1 Referrals · welcome + agreement + documents." },
      { name: "partner-active", note: "1 Referrals · activated and able to refer." },
      { name: "partner-dormant", note: "1 Referrals · no first referral / gone quiet." },
      { name: "referral-submitted", note: "1 Referrals · a referral or lead was submitted." },
    ],
  },
  {
    key: "asset",
    tags: [
      { name: "asset-motor-vehicle", note: "Routes the Asset Finance deal · motor vehicle. (replaces asset-type-*)" },
      { name: "asset-equipment", note: "Routes the deal · plant & equipment." },
      { name: "asset-yellow-goods", note: "Routes the deal · yellow goods." },
      { name: "asset-marine", note: "Routes the deal · marine." },
      { name: "asset-caravan", note: "Routes the deal · caravan / motorhome." },
    ],
  },
  {
    key: "product",
    tags: [
      { name: "product-chattel-mortgage", note: "The finance product · chattel mortgage." },
      { name: "product-finance-lease", note: "The finance product · finance lease." },
      { name: "product-novated-lease", note: "The finance product · novated lease." },
      { name: "product-consumer-loan", note: "The finance product · consumer loan." },
    ],
  },
  {
    key: "flow",
    tags: [
      { name: "flow-appointment-booked", note: "Call booked · stops the booking chase." },
      { name: "flow-no-show", note: "Missed the call · triggers a rebook sequence." },
      { name: "flow-no-reply", note: "No response · advances the nurture sequence. (replaces no reply)" },
      { name: "flow-replied-yes", note: "Positive reply · hands to Sales. (replaces replied yes)" },
      { name: "flow-review-requested", note: "Review flow running. (replaces the 6 email/sms review-attempt tags)" },
      { name: "flow-review-left", note: "Left a review · stops the review chase." },
      { name: "flow-referral-sequence", note: "Referral ask running. (replaces the 6 email/sms referral-attempt tags)" },
      { name: "flow-reactivation", note: "In 6 Reactivation · re-engagement running." },
    ],
  },
  {
    key: "consent",
    tags: [
      { name: "consent-marketing", note: "Spam Act consent · gates every marketing send." },
      { name: "consent-dnd", note: "Do-not-disturb · suppresses all outbound. (replaces dnd)" },
      { name: "consent-unsubscribed", note: "Opted out · suppresses marketing. (replaces unsubcribed / unsubscribed typo pair)" },
      { name: "consent-invalid-phone", note: "Bad mobile · skips SMS steps. (replaces invalid mobile phone)" },
    ],
  },
  {
    key: "webinar",
    tags: [
      { name: "webinar-registered", note: "Registered for the webinar · under 0 Lead Gen & Qualify." },
      { name: "webinar-attended", note: "Attended the webinar · advances to qualify. (replaces webinar outreach)" },
    ],
  },
];

/* Flatten to Item[] for TagsPreview / DictionaryDrawer. category = group key. */
export const PROPOSED_TAGS: Item[] = PROPOSED_TAG_GROUPS.flatMap((g) =>
  g.tags.map((t) => ({
    id: `pt-${t.name}`,
    object: "tag" as const,
    name: t.name,
    category: g.key,
    source: "Finance OS",
    status: "recommended" as const,
    note: t.note,
  }))
);

export const PROPOSED_TAG_COUNT = PROPOSED_TAGS.length;
