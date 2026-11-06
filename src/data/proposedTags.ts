/* ============================================================================
 * proposedTags.ts — the PROPOSED governed tag taxonomy (after plane). One
 * canonical tag per meaning (no spelling variants, no per-attempt duplicates),
 * grouped by the situation it governs across the seven-pipeline ecosystem, the
 * two forms (Finance Enquiry + Finance Application), the broker-referral
 * onboarding blueprint and the nurture automation.
 *
 * Built out from 44 → a robust, journey-complete set: every form submission,
 * every automation / nurture membership, and the full broker-referral lifecycle
 * (blueprint v1.0, 9 Oct 2026) now have a canonical tag. Each tag's `note` is
 * what it drives. A proposed design — Tumai finalises the final set.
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

/* The governed groups, in display order (journey order). */
export const PROPOSED_TAG_GROUPS: TagGroup[] = [
  {
    key: "source",
    tags: [
      { name: "source-website", note: "Stamped once at intake · web form / landing page." },
      { name: "source-referral", note: "Stamped once at intake · existing client referral." },
      { name: "source-partner-referral", note: "Stamped once at intake · referred by a broker partner." },
      { name: "source-webinar", note: "Stamped once at intake · webinar registration." },
      { name: "source-paid-social", note: "Stamped once at intake · paid social ad." },
      { name: "source-event", note: "Stamped once at intake · event or expo." },
      { name: "source-manual", note: "Stamped once at intake · added manually by the team." },
    ],
  },
  {
    key: "form",
    tags: [
      { name: "form-enquiry-submitted", note: "Completed the Finance Enquiry · opens 0 Lead Gen & Qualify." },
      { name: "form-enquiry-abandoned", note: "Started the Enquiry, didn't finish · triggers recovery." },
      { name: "form-quote-viewed", note: "Saw the indicative quote page · drives the Apply-Now nudge." },
      { name: "form-application-started", note: "Opened the Finance Application · chase to completion." },
      { name: "form-application-submitted", note: "Completed the Finance Application · creates 3 Application." },
      { name: "form-application-abandoned", note: "Started the Application, didn't finish · recovery sequence." },
      { name: "form-broker-application-submitted", note: "Completed the broker referral-partner application · 1 Referrals." },
      { name: "form-contact-submitted", note: "Completed the Contact Us form · routes to the team." },
    ],
  },
  {
    key: "lifecycle",
    tags: [
      { name: "lead-new", note: "New enquiry · enters 0 Lead Gen & Qualify. (replaces lead / new lead / new consumer lead)" },
      { name: "lead-qualified", note: "Qualified · hands to 2 Sales." },
      { name: "lead-unqualified", note: "Not a fit now · exits to nurture." },
      { name: "lead-nurture", note: "Long-term nurture · not sales-ready yet." },
      { name: "customer-active", note: "Settled customer · lives in 5 Client Care & Advocacy." },
      { name: "customer-repeat", note: "Returning borrower · fast-tracked re-application." },
      { name: "customer-past", note: "Past customer · eligible for 6 Reactivation." },
    ],
  },
  {
    key: "deal",
    tags: [
      { name: "deal-enquiry", note: "New finance enquiry · 0 Lead Gen & Qualify." },
      { name: "deal-quote-sent", note: "Indicative quote issued · awaiting Apply Now." },
      { name: "deal-application-received", note: "3 Application · application created from Finance Application." },
      { name: "deal-docs-outstanding", note: "3 Application · drives the document-chase automation." },
      { name: "deal-submitted", note: "3 Application · lodged with the lender (Ambition)." },
      { name: "deal-pre-approved", note: "3 Application · conditional approval received." },
      { name: "deal-approved", note: "3 Application → 4 Settlements · fully approved." },
      { name: "deal-settled", note: "4 Settlements · funded; hands to Client Care." },
      { name: "deal-declined", note: "3 Application · declined or on hold." },
      { name: "deal-withdrawn", note: "Client withdrew · exits to nurture / reactivation." },
    ],
  },
  {
    key: "partner",
    tags: [
      { name: "partner-prospect", note: "Classified Prospective Referrer · enquiry path (blueprint WF-01)." },
      { name: "partner-enquiry", note: "Broker enquiry received · acknowledge + assign Leah/Jamie." },
      { name: "partner-application-received", note: "Broker application submitted · initialises the 8-item checklist (WF-02)." },
      { name: "partner-docs-outstanding", note: "Onboarding checklist incomplete · drives the reminder flow (WF-03)." },
      { name: "partner-under-review", note: "All documents verified · awaiting Finovate approval (WF-04)." },
      { name: "partner-approved", note: "Finovate approval decision = Approved · triggers welcome (WF-05)." },
      { name: "partner-agreement-signed", note: "Referral agreement executed · partner can be activated." },
      { name: "partner-active", note: "Active Referrer Partner · welcome + portal + marketing pack sent." },
      { name: "partner-engaged", note: "Engaged Partner · has submitted a first referral (WF-06)." },
      { name: "partner-on-hold", note: "On Hold · suspends all onboarding reminders." },
      { name: "partner-declined", note: "Declined · stops activation; records reason." },
      { name: "partner-dormant", note: "No first referral / gone quiet · activation education (WF-07)." },
      { name: "referral-submitted", note: "A referral or lead was submitted by the partner." },
    ],
  },
  {
    key: "asset",
    tags: [
      { name: "asset-motor-vehicle", note: "Routes the Asset Finance deal · car / motorbike. (replaces asset-type-*)" },
      { name: "asset-commercial-vehicle", note: "Routes the deal · truck / commercial vehicle." },
      { name: "asset-equipment", note: "Routes the deal · plant & equipment." },
      { name: "asset-yellow-goods", note: "Routes the deal · earthmoving / yellow goods." },
      { name: "asset-marine", note: "Routes the deal · boat / marine." },
      { name: "asset-caravan", note: "Routes the deal · caravan / motorhome." },
      { name: "asset-it-medical", note: "Routes the deal · technology / medical equipment." },
    ],
  },
  {
    key: "product",
    tags: [
      { name: "product-chattel-mortgage", note: "The finance product · chattel mortgage." },
      { name: "product-finance-lease", note: "The finance product · finance lease." },
      { name: "product-novated-lease", note: "The finance product · novated lease." },
      { name: "product-consumer-loan", note: "The finance product · consumer asset loan." },
      { name: "product-commercial-loan", note: "The finance product · small-business / commercial loan." },
      { name: "product-personal-loan", note: "The finance product · personal loan." },
      { name: "product-insurance-premium-funding", note: "The finance product · insurance premium funding." },
    ],
  },
  {
    key: "nurture",
    tags: [
      { name: "nurture-subscribed", note: "Opted into the general nurture · receives the education drip." },
      { name: "nurture-education", note: "In the long-term education sequence · stays warm." },
      { name: "nurture-broker-onboarding", note: "In the broker onboarding sequence (blueprint WF-01→07)." },
      { name: "nurture-partner-activation", note: "Post-approval activation drip · training + check-ins (Day 5–30)." },
      { name: "nurture-reengagement", note: "In the reactivation drip · cold lead or dormant partner." },
      { name: "nurture-completed", note: "Finished a nurture sequence · ready for the next step." },
      { name: "nurture-paused", note: "Sequence paused · team-level hold on reminders." },
    ],
  },
  {
    key: "flow",
    tags: [
      { name: "flow-appointment-booked", note: "Call booked · stops the booking chase." },
      { name: "flow-no-show", note: "Missed the call · triggers a rebook sequence." },
      { name: "flow-no-reply", note: "No response · advances the nurture sequence. (replaces no reply)" },
      { name: "flow-replied-yes", note: "Positive reply · hands to Sales. (replaces replied yes)" },
      { name: "flow-doc-reminder", note: "Document-chase reminder running · recomputed each cycle (WF-03)." },
      { name: "flow-review-requested", note: "Review flow running. (replaces the 6 email/sms review-attempt tags)" },
      { name: "flow-review-left", note: "Left a review · stops the review chase." },
      { name: "flow-referral-sequence", note: "Referral ask running. (replaces the 6 email/sms referral-attempt tags)" },
      { name: "flow-reactivation", note: "In 6 Reactivation · re-engagement running." },
      { name: "flow-task-created", note: "A manual follow-up task was raised for the team." },
    ],
  },
  {
    key: "consent",
    tags: [
      { name: "consent-marketing", note: "Spam Act consent · gates every marketing send." },
      { name: "consent-sms-opt-in", note: "Explicit SMS consent · gates text steps." },
      { name: "consent-dnd", note: "Do-not-disturb · suppresses all outbound. (replaces dnd)" },
      { name: "consent-unsubscribed", note: "Opted out · suppresses marketing. (replaces unsubcribed / unsubscribed typo pair)" },
      { name: "consent-invalid-phone", note: "Bad mobile · skips SMS steps. (replaces invalid mobile phone)" },
      { name: "consent-email-bounced", note: "Email bounced · alerts the owner and pauses email." },
    ],
  },
  {
    key: "webinar",
    tags: [
      { name: "webinar-registered", note: "Registered for the webinar · under 0 Lead Gen & Qualify." },
      { name: "webinar-attended", note: "Attended the webinar · advances to qualify. (replaces webinar outreach)" },
      { name: "webinar-no-show", note: "Registered but didn't attend · triggers the replay follow-up." },
      { name: "webinar-replay-watched", note: "Watched the replay · re-enters qualification." },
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
