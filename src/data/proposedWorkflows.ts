// OWNER DIRECTION 2026-11-07: See /Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md
// This remains a draft: reconcile Contact/Opportunity mapping, owner-led transitions and form-led headers before provisioning.
/* ============================================================================
 * proposedWorkflows.ts — the PROPOSED automation ecosystem (after plane),
 * authored directly on the 8-folder spine. Drives all three render surfaces on
 * the `after` plane: the inline map (CurrentAutomationMap), the fullscreen node
 * board (AutomationFlowBoard) and the dictionary (WorkflowDictionary).
 *
 * Grounded in: Leah's Broker Onboarding Blueprint (→ 1 Referrals, WF-01→07),
 * Finovate's current GHL flows (migrated, complexity stripped), and the
 * stage-router pattern (one client message + one owned task per stage). Every
 * automation is presented as a single "New proposed" status (via the `proposed`
 * render flag). This revision adds the JOINING automations that move a card from
 * one pipeline into the next on a stage change — the glue that keeps the spine
 * flowing automatically. Full spec: docs/proposed-state-automations.md.
 * ========================================================================== */
import type { CurrentWfFolder } from "./currentWorkflows";

export const PROPOSED_WORKFLOWS: CurrentWfFolder[] = [
  {
    folder: "0 Lead Gen & Qualify 🧲",
    live: 5,
    draft: 0,
    workflows: [
      {
        name: "New enquiry capture",
        status: "live",
        steps: [
          "Match / create the contact (never duplicate)",
          "Mint the Deal reference + write the enquiry details",
          "Stamp source + marketing consent, tag the lead",
          "Drop the card into 0 Lead Gen → New Enquiry",
          "Acknowledge instantly (SMS or email)",
          "Assign a 'Call the lead' task to the owner",
        ],
        nSteps: 6,
        note: "Ingests a new Finance Enquiry — writes the captured details and the enduring Deal reference onto the record, stamps consent, and starts the first touch so the owner never re-keys data.",
      },
      {
        name: "Lead qualification & routing",
        status: "live",
        steps: [
          "Lead Captured → owner call task",
          "Qualification Call Booked → confirm + reminder",
          "Discovery Completed → next-steps email",
          "Qualified → move to 2 Sales",
          "Unqualified → send to nurture",
        ],
        nSteps: 5,
        note: "Routes each lead as its card moves through qualification — books, confirms, and hands qualified leads to Sales, unqualified to nurture.",
      },
      {
        name: "Lead → Sales handoff (joiner)",
        status: "live",
        steps: [
          "On Qualified → create the Sales opportunity in 2 Sales",
          "Carry the Deal reference + enquiry detail across",
          "Assign the deal-writer",
          "Hand control to Sales stage progression",
        ],
        nSteps: 4,
        note: "The joining automation that fires when a lead qualifies and opens its deal in the Sales pipeline — the card moves itself, the owner just works it.",
      },
      {
        name: "Webinar registration & reminders",
        status: "live",
        steps: [
          "Confirm + add to the pipeline",
          "Reminder 1 day before",
          "Reminder 1 hour before",
          "Attended → tag + route to qualify",
          "No-show → send the replay",
        ],
        nSteps: 5,
        note: "Confirms webinar registrations, runs the reminders, and tags attendance so attendees flow into qualification.",
      },
      {
        name: "Warm lead nurture",
        status: "live",
        steps: [
          "Add the lead to the value drip",
          "A short value email every few days",
          "Stop on reply or booking",
          "Exit when qualified",
        ],
        nSteps: 4,
        note: "A simple value drip that keeps warm leads engaged until they're ready, and stops the moment they reply or book.",
      },
    ],
  },
  {
    folder: "1 Referrals 🤝",
    live: 9,
    draft: 0,
    workflows: [
      {
        name: "WF-01 · Broker enquiry capture",
        status: "live",
        steps: [
          "Match existing contact (never duplicate / reset history)",
          "Create/update the Referrer record · Relationship type = Prospect · Journey = Enquiry",
          "Drop the card into 01 New Enquiry → 02 Contacted / Interested on follow-up",
          "Email 1 — enquiry acknowledgement · assign a Leah/Jamie follow-up task",
          "No documents requested — hand to WF-02 only on a real application",
        ],
        nSteps: 5,
        note: "The enquiry-not-application gate: acknowledges a broker enquiry and assigns follow-up, without ever requesting onboarding documents.",
      },
      {
        name: "WF-02 · Broker application & checklist",
        status: "live",
        steps: [
          "Convert the same contact (no duplicate)",
          "Open/update the broker-onboarding opportunity → 03 Application Received",
          "Capture partner identity (legal/business name, ABN, ACL, aggregator, logo)",
          "Initialise the status-tracked 8-item checklist → 04 Documents Outstanding",
          "Send the receipt → hand to WF-03",
        ],
        nSteps: 5,
        note: "On a broker application, opens the onboarding opportunity and initialises the 8-item document checklist.",
      },
      {
        name: "WF-03 · Document chase & reminders",
        status: "live",
        steps: [
          "Email 2 lists the CURRENT outstanding items in-body + a secure upload link (recomputed each send — never stale)",
          "Wait 2 Queensland business days → recheck → first reminder",
          "Wait 3 further QLD business days → recheck → final reminder",
          "Still missing → Leah/Jamie task + hold review",
          "One chase at a time (guard tag) · stop on approve/decline/hold · team can pause",
        ],
        nSteps: 5,
        note: "Chases outstanding onboarding documents — the email itself lists what's still missing (recomputed each send) with a secure upload link, runs one reminder branch at a time on Queensland business days, and stops cleanly once complete, approved or held.",
      },
      {
        name: "WF-04 · Approval & exceptions",
        status: "live",
        steps: [
          "All 8 checklist items Verified → move the card to 05 Under Review",
          "Create a manual reviewer task — Leah OR Jamie (nominated staff only)",
          "Human decision: Approved / More info / Hold / Declined",
          "Approved → 06 Approved / Activation → fire WF-05",
          "Record the approver, approval date, or the reason",
        ],
        nSteps: 5,
        note: "The human approval gate — a partner is never auto-approved on an upload; a nominated reviewer (Leah or Jamie) makes the call at 05 Under Review and it is logged.",
      },
      {
        name: "WF-05 · Partner welcome",
        status: "live",
        steps: [
          "Check the 'welcomed' guard → send only once",
          "Set Referrer Partner · Active · referral-form access",
          "Email 3 — welcome (marketing pack + referral form + training) — HELD until Finovate supplies valid links",
          "Hand to WF-06 + WF-06b",
        ],
        nSteps: 4,
        note: "On approval, activates the partner and sends the welcome once (guarded). It describes the referral FORM (a partner portal is later work); the send is blocked until Finovate supplies the real marketing-pack / training / referral links.",
      },
      {
        name: "WF-06 · Training & activation",
        status: "live",
        steps: [
          "Day 5 — training invitation",
          "Day 7 — personal check-in task",
          "Activation drip (Day 2 tips → Day 30 review)",
          "Watch for the first referral",
          "Stop the chase on the first referral",
        ],
        nSteps: 5,
        note: "Gets a new partner active — training, a personal check-in and a light drip. The slow first-referral encouragement is split out into WF-06b.",
      },
      {
        name: "WF-06b · First-referral nurture (6-month)",
        status: "live",
        steps: [
          "Start 2 weeks after activation (separate from the Day 2–30 welcome/training touches)",
          "A slow, spaced check-in encouraging the first referral",
          "Runs until the first referral is submitted OR 6 months elapse — whichever first",
          "On first referral → exit immediately (handled by WF-07)",
          "Never treats a co-applicant as a referral; doesn't touch service/document flows",
        ],
        nSteps: 5,
        note: "The owner's slow first-referral encouragement (8 Nov decision): starts two weeks post-activation and runs up to six months, ending the moment a first referral is submitted. Distinct from the welcome/training drip.",
      },
      {
        name: "WF-07 · Partner engagement & reactivation",
        status: "live",
        steps: [
          "On referral → stamp first/last referral dates + set Engaged",
          "Remove the partner from the first-referral nurture (WF-06b)",
          "Keep first/last referral dates + referral count current",
          "Long-quiet partners → a light, owner-approved re-engage touch",
        ],
        nSteps: 4,
        note: "Tracks partner referrals and engagement; a first referral exits the nurture and marks the partner Engaged. (No fixed 90-day inactivity rule — owner decision, 8 Nov.)",
      },
      {
        name: "Referred customer → Lead Gen handoff (joiner)",
        status: "live",
        steps: [
          "Partner submits a referral (auto-stamped to the partner from their unique link)",
          "Route into the common New-enquiry-capture intake — match or create the client's Contact (never duplicate)",
          "Mint the Deal reference + open the 0 Lead Gen opportunity · stamp source-partner-referral",
          "Link the deal to the referring partner (attribution kept separate from the client's own source)",
        ],
        nSteps: 4,
        note: "The joining automation that puts a partner's referral through the SAME consumer intake as every other lead (one process, deduped, Deal reference minted) — attributed to the partner for their engagement counters, without inferring the client's marketing consent from the partner.",
      },
    ],
  },
  {
    folder: "2 Sales 💬",
    live: 4,
    draft: 0,
    workflows: [
      {
        name: "Consult booking & reminders",
        status: "live",
        steps: [
          "Confirm the consult (SMS + email)",
          "Reminder −24 hours",
          "SMS reminder −1 hour",
          "Cancel → offer a rebook",
          "No-show → short rebook sequence",
        ],
        nSteps: 5,
        note: "Confirms and reminds for the sales consult (relative to the appointment) and rebooks cancels and no-shows — the simple no-show reducer.",
      },
      {
        name: "Sales stage progression",
        status: "live",
        steps: [
          "New Opportunity → send the first consult invite",
          "Finance Requirements → information-gathering note",
          "Quote / Proposal Sent → proposal + follow-up task",
          "Proceeding → notify + hand to the Application joiner",
          "Lost → tag + send to 6 Reactivation",
        ],
        nSteps: 5,
        note: "The core stage engine — as the deal-writer moves the card the customer is updated automatically at each stage.",
      },
      {
        name: "Sales → Application handoff (joiner)",
        status: "live",
        steps: [
          "On Proceeding → create the Application deal in 3 Application",
          "Carry the Deal reference + captured detail",
          "Set the stage to Application Received",
          "Notify the processing team",
        ],
        nSteps: 4,
        note: "The joining automation that opens the application deal when a sale proceeds, so the card flows into 3 Application without re-keying.",
      },
      {
        name: "Quote follow-up nurture",
        status: "live",
        steps: [
          "Day-2 follow-up email",
          "Day-4 SMS",
          "Day-7 final nudge",
          "Stop on reply or proceeding",
        ],
        nSteps: 4,
        note: "Keeps a sent quote warm with a short follow-up ladder that stops as soon as the client responds or proceeds.",
      },
    ],
  },
  {
    folder: "3 Application 📝",
    live: 5,
    draft: 0,
    workflows: [
      {
        name: "Application received & Credit Guide",
        status: "live",
        steps: [
          "Fires on the Finance Application form OR the Sales → Application move",
          "Write the application details to the record",
          "Confirm receipt (email + SMS)",
          "Send the assigned broker's Credit Guide (NCCP) — once per application (guarded; no double-send on the dual trigger)",
          "Raise an application-details review task",
        ],
        nSteps: 5,
        note: "Ingests a completed Finance Application (or a broker-led move), writes the application data, confirms receipt and sends the compliant Credit Guide once per application (a sent-flag guards against the dual trigger) — no back-office links sent to the customer.",
      },
      {
        name: "Document collection",
        status: "live",
        steps: [
          "Send the secure document request",
          "Raise a 'chase documents' owner task",
          "One light reminder after 2 days if still outstanding",
          "Owner moves the stage on when the file is complete",
        ],
        nSteps: 4,
        note: "Requests outstanding documents and keeps one light, human-controlled reminder running — the owner closes it by moving the stage.",
      },
      {
        name: "Submit to lender (Ambition Cloud)",
        status: "live",
        steps: [
          "Broker lodges the deal in Ambition Cloud (manual)",
          "The 'Submitted to Lender' move → 'application lodged' update to the client",
          "Notify the team",
        ],
        nSteps: 3,
        note: "Lodgement with the lender is a manual broker action; the stage move is the trigger that updates the applicant and the team.",
      },
      {
        name: "Approval outcome",
        status: "live",
        steps: [
          "Conditional → 'good news, a few conditions' update",
          "Approved → congratulate + hand to the Settlement joiner",
          "Declined / hold → care email + send to 6 Reactivation",
        ],
        nSteps: 3,
        note: "Updates the customer on the lender's decision and advances the card — approved to Settlements, declined to Reactivation.",
      },
      {
        name: "Approved → Settlement handoff (joiner)",
        status: "live",
        steps: [
          "On Approved → create the Settlement deal in 4 Settlements",
          "Carry the approved amount + lender",
          "Set the stage to Approved — To Settle",
          "Notify the settlements owner",
        ],
        nSteps: 4,
        note: "The joining automation that opens the settlement deal the moment finance is approved, so nothing stalls between approval and settlement.",
      },
    ],
  },
  {
    folder: "4 Settlements 💰",
    live: 4,
    draft: 0,
    workflows: [
      {
        name: "Settlement progression",
        status: "live",
        steps: [
          "Finance docs issued → 'your documents are ready'",
          "Docs signed & returned → confirm + readiness task",
          "Settlement booked → 'settlement scheduled' + −2-day check",
        ],
        nSteps: 3,
        note: "Walks the customer through settlement with a milestone message at each stage and a readiness check before the date.",
      },
      {
        name: "Settlement booked → ops readiness (joiner)",
        status: "live",
        steps: [
          "On Settlement Booked → raise the readiness checklist tasks",
          "Verify signed docs + lender confirmation",
          "−2-day final readiness check",
          "Flag any blocker to the owner",
        ],
        nSteps: 4,
        note: "The internal joining automation that fires on Settlement Booked and runs the ops readiness checklist so the settlement date is never missed.",
      },
      {
        name: "Settled & funded → handover",
        status: "live",
        steps: [
          "Congratulations (SMS + email)",
          "Mark the opportunity Won with its value",
          "Stamp the settlement date + Finance end date",
          "Create the client's card in 5 Client Care (General / Active Clients)",
          "Raise the commission / outcome task",
        ],
        nSteps: 5,
        note: "On settlement, congratulates the client, records the won value, stamps the finance end date for the upgrade cycle, and opens their Client Care card so the relationship continues.",
      },
      {
        name: "Settlement stalled watch",
        status: "live",
        steps: [
          "Flag cards held beyond the expected window",
          "Raise an owner task",
          "Send the client a light 'we're on it' check-in",
        ],
        nSteps: 3,
        note: "Catches settlements that stall and prompts the owner plus a reassuring client check-in.",
      },
    ],
  },
  {
    folder: "5 Client Care & Advocacy 🌟",
    live: 6,
    draft: 0,
    workflows: [
      {
        name: "30-day post-settlement check-in",
        status: "live",
        steps: [
          "Wait 30 days from settlement",
          "Send a check-in (email + SMS)",
          "Raise a personal call task for the owner",
        ],
        nSteps: 3,
        note: "A warm 30-day check-in after settlement, with a personal call task so the relationship stays human.",
      },
      {
        name: "Birthday & anniversary",
        status: "live",
        steps: [
          "Birthday → SMS + email",
          "12-month finance anniversary → check-in touch",
          "'Anything new?' upgrade prompt",
        ],
        nSteps: 3,
        note: "Keeps clients close with birthday and finance-anniversary touches that also open the door to the next asset.",
      },
      {
        name: "Annual review & upgrade cycle",
        status: "live",
        steps: [
          "−90 days before the Finance end date → owner review task",
          "Send a 'time to review or upgrade?' touch",
          "Interested → hand to the Upgrade joiner",
        ],
        nSteps: 3,
        note: "The asset-finance repeat-business driver — fires off the Finance end date as the finance term nears its end and prompts an upgrade.",
      },
      {
        name: "Upgrade interested → Sales handoff (joiner)",
        status: "live",
        steps: [
          "Client signals upgrade interest (reply / stage)",
          "Create a new Sales opportunity in 2 Sales",
          "Carry their history + asset detail",
          "Assign the deal-writer",
        ],
        nSteps: 4,
        note: "The joining automation that turns an upgrade signal into a fresh Sales opportunity — repeat business flows back into the spine automatically.",
      },
      {
        name: "Review request",
        status: "live",
        steps: [
          "Ask every eligible client — public review link in the first ask",
          "One reminder if no response",
          "Unhappy reply → also raise a private service-recovery task",
          "Stop once a review is left",
        ],
        nSteps: 4,
        note: "A compliant review ask — the public link goes to every eligible client (no gating); an unhappy reply only adds a service-recovery task, it never withholds the link.",
      },
      {
        name: "Client referral & advocacy",
        status: "live",
        steps: [
          "~14 days post-settlement → eligibility check",
          "Send the refer-a-friend ask + referral link",
          "Successful referral → notify the client",
          "Raise an internal task to send the reward (manual)",
        ],
        nSteps: 4,
        note: "Turns happy clients into advocates with a refer-a-friend ask; rewards are paid by a human, never auto-sent.",
      },
    ],
  },
  {
    folder: "6 Reactivation 🔄",
    live: 3,
    draft: 0,
    workflows: [
      {
        name: "Dormant lead re-engagement",
        status: "live",
        steps: [
          "Dormant ~60–90 days → a lean 3–4 touch SMS / email ladder",
          "Stop the instant they reply",
          "Replied 'Done / Yes' → follow-up + Completed",
          "Not Interested → tag past + stop (no DND)",
        ],
        nSteps: 4,
        note: "A short re-engagement ladder for dormant leads that stops on any reply and syncs the outcome — opt-out (DND) stays owned by the Consent guard.",
      },
      {
        name: "Reactivation won → spine re-entry (joiner)",
        status: "live",
        steps: [
          "A reactivated lead converts",
          "Create a fresh Sales / Application deal on-spine",
          "Carry the Deal reference",
          "So value + settlement track in the main spine",
        ],
        nSteps: 4,
        note: "The joining automation that puts a revived lead back onto the main spine, so its value and settlement are tracked properly instead of off to the side.",
      },
      {
        name: "Past-customer win-back",
        status: "live",
        steps: [
          "Target settled clients who paid out / went elsewhere",
          "Send a light win-back touch",
          "Interested → route back to 2 Sales",
        ],
        nSteps: 3,
        note: "Wins back past customers whose finance has ended (the tail of the upgrade cycle), routing interest into a fresh Sales opportunity.",
      },
    ],
  },
  {
    folder: "99 Other ⚙️",
    live: 6,
    draft: 0,
    workflows: [
      {
        name: "Consent & opt-out guard",
        status: "live",
        steps: [
          "Trigger: STOP / Unsubscribe / opt-out link",
          "Set DND on all channels",
          "Archive + remove from all workflows",
          "Alert the owner",
        ],
        nSteps: 4,
        note: "The compliance baseline — an opt-out sets DND everywhere, pulls the contact from every flow, and is final (Spam Act). The only automation that owns DND.",
      },
      {
        name: "Inbound reply → notify owner",
        status: "live",
        steps: [
          "Trigger on any inbound reply",
          "Notify the assigned owner",
          "Surface the conversation to action",
        ],
        nSteps: 3,
        note: "One shared helper that routes any inbound reply to the right owner — replaces several overlapping 'notify team' flows.",
      },
      {
        name: "Stage-change owner alerts (joiner)",
        status: "live",
        steps: [
          "Fires on key stage changes (new · approved · settled · lost)",
          "Notify the assigned owner in real time",
          "Keep the board + dashboards honest",
          "Internal only — no customer comms",
        ],
        nSteps: 4,
        note: "The owner's daily driver — a single alert layer across the spine so nothing important moves without the owner knowing.",
      },
      {
        name: "DOB reformat (AU)",
        status: "live",
        steps: [
          "Trigger when a Date of birth is captured or changed",
          "Reformat the date to DD-MM-YYYY",
          "Write it to the DOB (lender format) field",
        ],
        nSteps: 3,
        note: "A tiny AU data-hygiene utility that writes a lender-ready date into a dedicated field (never the standard DOB).",
      },
      {
        name: "Missed-call text-back",
        status: "live",
        steps: [
          "Trigger on a missed inbound call",
          "Auto-SMS 'sorry we missed you, we'll call back'",
          "Raise a callback task",
          "Tag for follow-up",
        ],
        nSteps: 4,
        note: "Catches missed calls with an instant text-back and a callback task so no enquiry slips.",
      },
      {
        name: "Invalid number & email-bounce handling",
        status: "live",
        steps: [
          "Trigger on an SMS error or email bounce",
          "Flag the bad contact detail",
          "Skip the broken channel",
          "Alert the owner",
        ],
        nSteps: 4,
        note: "Keeps the database clean by flagging invalid mobiles and bounced emails and skipping the broken channel.",
      },
    ],
  },
];

export const PROPOSED_WF_TOTALS = {
  workflows: PROPOSED_WORKFLOWS.reduce((n, f) => n + f.workflows.length, 0),
  live: PROPOSED_WORKFLOWS.reduce((n, f) => n + f.workflows.filter((w) => w.status === "live").length, 0),
  draft: PROPOSED_WORKFLOWS.reduce((n, f) => n + f.workflows.filter((w) => w.status === "draft").length, 0),
  folders: PROPOSED_WORKFLOWS.length,
};
