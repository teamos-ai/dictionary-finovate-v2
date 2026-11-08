/* ============================================================================
 * proposedPipelines.ts — the PROPOSED seven-pipeline spine (after plane). One
 * pipeline per approved business area (0–6); GHL-style numbered + emoji stage
 * names with a stage colour. These are a PROPOSED, illustrative stage design
 * (Tumai finalises detail), grounded in:
 *   • Referrals  → Leah's blueprint email (register → onboard → activate →
 *                  refer → engage; surface brokers who haven't referred).
 *   • Reactivation → kept identical to Finovate's existing Reactivation pipeline.
 *   • Lead Gen & Sales → adapted from reference pipelines (other accounts) +
 *                  a webinar play; Sales re-engineered into a real sales funnel.
 *   • Client Care → the reference advocacy engine.
 *   • Application & Settlements → current-state + asset-finance process knowledge.
 * ========================================================================== */

export interface ProposedStage {
  name: string;
  color: string;
}
export interface ProposedPipeline {
  id: string;
  name: string;
  stages: ProposedStage[];
}

/* stage-colour palette (blue-forward, with semantic ends) */
const B1 = "#3B5BD9"; // bright blue
const B2 = "#4F74E0"; // mid blue
const B3 = "#33488F"; // atlas blue
const B4 = "#2F57C7"; // deep blue
const B5 = "#5C6DA5"; // slate blue
const OK = "#16A34A"; // green — positive / won
const OK2 = "#0E6B49"; // deep green — settled / engaged
const AM = "#D99A3E"; // amber — pending / outstanding
const RD = "#A81E23"; // red — lost / declined
const GR = "#8A8F9C"; // grey — dormant / neutral
const PK = "#C026D3"; // magenta — life event

export const PROPOSED_PIPELINES: ProposedPipeline[] = [
  {
    id: "pp-0-lead-gen-qualify",
    name: "0 Lead Gen & Qualify 🧲",
    stages: [
      { name: "New Enquiry 🚨", color: B1 },
      { name: "Lead Captured & Tagged 🏷️", color: B2 },
      { name: "Webinar Registered 🎥", color: B5 },
      { name: "Webinar Attended 🎬", color: B3 },
      { name: "Qualification Call Booked 📞", color: B4 },
      { name: "Discovery Completed ✅", color: OK2 },
      { name: "Warm Nurture 🔥", color: AM },
      { name: "Qualified → Sales ➡️", color: OK },
      { name: "Unqualified 💤", color: GR },
    ],
  },
  {
    /* 1 Referrals — Leah's EIGHT approved partner-onboarding stages (owner, 8 Nov
     * 2026: PARTNER-DECISIONS-2026-11-08.md). "05 Under Review" is the explicit
     * human-check gate (Leah OR Jamie — not dual) before activation; welcome
     * follows approval, never precedes it. Post-activation engagement lives in the
     * Engagement Status field + partner tags, not in extra stages. */
    id: "pp-1-referrals",
    name: "1 Referrals 🤝",
    stages: [
      { name: "01 New Enquiry 🙋", color: B1 },
      { name: "02 Contacted / Interested 💬", color: B2 },
      { name: "03 Application Received 📝", color: B5 },
      { name: "04 Documents Outstanding ⏳", color: AM },
      { name: "05 Under Review 🔍", color: B4 },
      { name: "06 Approved / Activation 🟢", color: OK },
      { name: "07 Active Referrer 🤝", color: OK2 },
      { name: "08 On Hold / Declined ⛔", color: RD },
    ],
  },
  {
    id: "pp-2-sales",
    name: "2 Sales 💬",
    stages: [
      { name: "New Opportunity 🆕", color: B1 },
      { name: "Consult Booked 📅", color: B2 },
      { name: "Finance Requirements 🔎", color: B5 },
      { name: "Indicative Options 📊", color: B3 },
      { name: "Quote / Proposal Sent 📄", color: B4 },
      { name: "Negotiation / Follow-up 💬", color: AM },
      { name: "Proceeding → Application ✅", color: OK },
      { name: "Lost / Not Proceeding ❌", color: RD },
    ],
  },
  {
    id: "pp-3-application",
    name: "3 Application 📝",
    stages: [
      { name: "Application Received 📥", color: B1 },
      { name: "Application Details & Documents 📎", color: B2 },
      { name: "Documents Outstanding ⏳", color: AM },
      { name: "Packaging & Pre-Qual 🧮", color: B5 },
      { name: "Submitted to Lender 🏦", color: B3 },
      { name: "Under Review 🔍", color: B4 },
      { name: "Conditional Approval 🟡", color: "#E0A43B" },
      { name: "Approved ✅", color: OK },
      { name: "Declined / On Hold ❌", color: RD },
    ],
  },
  {
    id: "pp-4-settlements",
    name: "4 Settlements 💰",
    stages: [
      { name: "Approved — To Settle ✅", color: B1 },
      { name: "Finance Docs Issued 📄", color: B2 },
      { name: "Docs Signed & Returned ✍️", color: B5 },
      { name: "Settlement Booked 📅", color: B4 },
      { name: "Pre-Settlement Checks 🔎", color: B3 },
      { name: "Settled / Funded 💰", color: OK },
      { name: "Handover to Client Care ➡️", color: OK2 },
      { name: "Settlement Stalled ⏳", color: AM },
    ],
  },
  {
    id: "pp-5-client-care-advocacy",
    name: "5 Client Care & Advocacy 🌟",
    stages: [
      { name: "General / Active Clients 🤝", color: B3 },
      { name: "30-Day Post-Settlement Check-In 🥳", color: B2 },
      { name: "Testimonial ⭐", color: B5 },
      { name: "Annual Review / Check-In 😊", color: B1 },
      { name: "Upgrade Opportunity 📈", color: B4 },
      { name: "Retention & Repeat Business 🔁", color: OK2 },
      { name: "Finance Nearing End ⏰", color: AM },
      { name: "5-Year+ Milestone 🎉", color: OK },
      { name: "Life Event 🎈", color: PK },
      { name: "Advocate & Referral Loop 🤝", color: "#E0A43B" },
      { name: "Lost to Competitor / Win-Back ♻️", color: GR },
      { name: "Needs Attention ⚠️", color: RD },
    ],
  },
  {
    /* 6 Reactivation — kept IDENTICAL to Finovate's existing Reactivation pipeline. */
    id: "pp-6-reactivation",
    name: "6 Reactivation 🔄",
    stages: [
      { name: "Dormant Leads", color: GR },
      { name: "Responded", color: B2 },
      { name: "No Reply", color: AM },
      { name: 'Replied "Done" Completed', color: OK },
      { name: 'Application Completed "WON"', color: OK2 },
      { name: "Not Interested", color: RD },
    ],
  },
];

export const PROPOSED_PIPELINE_COUNT = PROPOSED_PIPELINES.length;
