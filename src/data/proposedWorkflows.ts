/* ============================================================================
 * proposedWorkflows.ts — the PROPOSED automation ecosystem (after plane),
 * authored directly on the 8-folder spine. Drives all three render surfaces on
 * the `after` plane: the inline map (CurrentAutomationMap), the fullscreen node
 * board (AutomationFlowBoard) and the dictionary (WorkflowDictionary).
 *
 * Grounded in: Leah's Broker Onboarding Blueprint (→ 1 Referrals, WF-01→07),
 * Finovate's current GHL flows (the good ones migrated, complexity stripped),
 * and the OS A.I library's stage-router pattern (one client message + one owned
 * task per stage). Kept deliberately SIMPLE. Refined after a 6-agent audit:
 * merged 2 redundant flows, drafted 3 speculative ones, closed the 4→5 handover,
 * and fixed the review-gating / Ambition / DND over-reach. Full spec + rationale
 * + build caveats: docs/proposed-state-automations.md. Proposed — Tumai finalises.
 * ========================================================================== */
import type { CurrentWfFolder } from "./currentWorkflows";

export const PROPOSED_WORKFLOWS: CurrentWfFolder[] = [
  {
    folder: "0 Lead Gen & Qualify 🧲",
    live: 3,
    draft: 1,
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
        name: "Webinar registration & reminders",
        status: "draft",
        steps: [
          "Confirm + add to the pipeline",
          "Reminder 1 day before",
          "Reminder 1 hour before",
          "Attended → tag + route to qualify",
          "No-show → send the replay",
        ],
        nSteps: 5,
        note: "Phase 2 — confirms webinar registrations and runs reminders. Drafted until a real webinar cadence (event + attendance source) is in place.",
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
    live: 7,
    draft: 0,
    workflows: [
      {
        name: "WF-01 · Broker enquiry capture",
        status: "live",
        steps: [
          "Match existing contact (never duplicate / reset history)",
          "Create or update the Referrer record · set Prospect / Enquiry",
          "Email 1 — enquiry acknowledgement",
          "Assign a Leah/Jamie follow-up task",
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
          "Open or update the broker-onboarding opportunity",
          "Capture identity (ABN, ACL, aggregator, logo)",
          "Initialise the 8-item onboarding checklist",
          "Send the receipt → hand to WF-03",
        ],
        nSteps: 5,
        note: "On a broker application, opens the onboarding opportunity (on the Referrer object) and initialises the 8-item document checklist.",
      },
      {
        name: "WF-03 · Document chase & reminders",
        status: "live",
        steps: [
          "Secure upload page shows the live outstanding list (never stale)",
          "Email 2 links to it — wait 2 days → recheck → first reminder",
          "Wait 3 days → recheck → final reminder",
          "Still missing → Leah/Jamie task + hold review",
          "One chase at a time (guard tag) · stop on approve/decline/hold",
        ],
        nSteps: 5,
        note: "Chases outstanding onboarding documents via a live upload page, with one reminder branch at a time, and stops cleanly once complete, approved or held.",
      },
      {
        name: "WF-04 · Approval & exceptions",
        status: "live",
        steps: [
          "All 8 verified → set Approval status = Under Review (field)",
          "Create a manual reviewer task (nominated staff only)",
          "Human decision: Approved / More info / Hold / Declined",
          "Approved → fire WF-05",
          "Record approver, date, or the reason",
        ],
        nSteps: 5,
        note: "The human approval gate — a partner is never auto-approved on an upload; a nominated person makes the call and it is logged.",
      },
      {
        name: "WF-05 · Partner welcome",
        status: "live",
        steps: [
          "Check the 'welcomed' guard → send only once",
          "Set Referrer Partner · Active · portal access",
          "Email 3 — welcome (marketing pack + portal + training)",
          "Hand to WF-06",
        ],
        nSteps: 4,
        note: "On approval, activates the partner and sends the welcome once (guarded) — marketing pack, portal and training links included.",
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
        note: "Gets a new partner active — training, a personal check-in and a light drip — and stops the moment they submit their first referral.",
      },
      {
        name: "WF-07 · Partner engagement & reactivation",
        status: "live",
        steps: [
          "On referral → stamp dates + set Engaged",
          "Stop the first-referral chase",
          "Referred customer → new lead in 0 Lead Gen",
          "On inactivity (90 days) → set Dormant + light re-engage",
        ],
        nSteps: 4,
        note: "Tracks partner referrals and engagement; a referred customer becomes a new lead, and quiet partners get a light re-engagement.",
      },
    ],
  },
  {
    folder: "2 Sales 💬",
    live: 2,
    draft: 1,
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
          "New Opportunity → assign the deal-writer + first consult invite",
          "Needs & Fact Find → information-gathering note",
          "Quote / Proposal Sent → proposal + follow-up task",
          "Proceeding → move to 3 Application + notify",
          "Lost → tag + send to 6 Reactivation",
        ],
        nSteps: 5,
        note: "The core stage engine — opens the opportunity on qualify, then as the deal-writer moves the card the customer is updated automatically and the deal advances.",
      },
      {
        name: "Quote follow-up nurture",
        status: "draft",
        steps: [
          "Day-2 follow-up email",
          "Day-4 SMS",
          "Day-7 final nudge",
          "Stop on reply or proceeding",
        ],
        nSteps: 4,
        note: "Phase 2 — an automated chase on a sent quote. At launch the owner's follow-up task covers this; promote when you want it automated.",
      },
    ],
  },
  {
    folder: "3 Application 📝",
    live: 4,
    draft: 0,
    workflows: [
      {
        name: "Application received & Credit Guide",
        status: "live",
        steps: [
          "Fires on the Finance Application form OR the Sales → Application move",
          "Write the application details to the record",
          "Confirm receipt (email + SMS)",
          "Send the assigned broker's Credit Guide (NCCP)",
          "Raise a fact-find task",
        ],
        nSteps: 5,
        note: "Ingests a completed Finance Application (or a broker-led move), writes the application data, confirms receipt and sends the compliant Credit Guide — no back-office links sent to the customer.",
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
          "Approved → congratulate + move to 4 Settlements",
          "Declined / hold → care email + send to 6 Reactivation",
        ],
        nSteps: 3,
        note: "Updates the customer on the lender's decision and advances the card — approved to Settlements, declined to Reactivation.",
      },
    ],
  },
  {
    folder: "4 Settlements 💰",
    live: 2,
    draft: 1,
    workflows: [
      {
        name: "Settlement progression",
        status: "live",
        steps: [
          "Loan docs issued → 'your documents are ready'",
          "Docs signed & returned → confirm + readiness task",
          "Settlement booked → 'settlement scheduled' + −2-day check",
        ],
        nSteps: 3,
        note: "Walks the customer through settlement with a milestone message at each stage and a readiness check before the date.",
      },
      {
        name: "Settled & funded → handover",
        status: "live",
        steps: [
          "Congratulations (SMS + email)",
          "Mark the opportunity Won with its value",
          "Stamp the settlement date + Finance end date",
          "Create the client's card in 5 Client Care (Active Client)",
          "Raise the commission / outcome task",
        ],
        nSteps: 5,
        note: "On settlement, congratulates the client, records the won value, stamps the finance end date for the upgrade cycle, and opens their Client Care card so the relationship continues.",
      },
      {
        name: "Settlement stalled watch",
        status: "draft",
        steps: [
          "Flag cards held beyond the expected window",
          "Raise an owner task",
          "Send the client a light 'we're on it' check-in",
        ],
        nSteps: 3,
        note: "Phase 2 — catches settlements that stall and prompts the owner plus a reassuring client check-in.",
      },
    ],
  },
  {
    folder: "5 Client Care & Advocacy 🌟",
    live: 4,
    draft: 1,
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
          "Interested → open a new 2 Sales opportunity",
        ],
        nSteps: 3,
        note: "The asset-finance repeat-business driver — fires off the Finance end date as a loan nears its end, prompts an upgrade and routes interest back to Sales.",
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
        status: "draft",
        steps: [
          "~14 days post-settlement → eligibility check",
          "Send the refer-a-friend ask + referral link",
          "Successful referral → notify the client",
          "Raise an internal task to send the reward (manual)",
        ],
        nSteps: 4,
        note: "Phase 2 — turns happy clients into advocates with a refer-a-friend ask; rewards are paid by a human, never auto-sent.",
      },
    ],
  },
  {
    folder: "6 Reactivation 🔄",
    live: 1,
    draft: 1,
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
        name: "Past-customer win-back",
        status: "draft",
        steps: [
          "Target settled clients who paid out / went elsewhere",
          "Send a light win-back touch",
          "Interested → route back to 2 Sales",
        ],
        nSteps: 3,
        note: "Phase 2 — wins back past customers whose finance has ended (the tail of the upgrade cycle), routing interest into a fresh Sales opportunity.",
      },
    ],
  },
  {
    folder: "99 Other ⚙️",
    live: 3,
    draft: 2,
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
        name: "DOB reformat (AU)",
        status: "live",
        steps: [
          "Trigger on the dob-reformat tag",
          "Reformat the date to DD-MM-YYYY",
          "Write it to the DOB (lender format) field",
          "Remove the tag",
        ],
        nSteps: 4,
        note: "A tiny AU data-hygiene utility that writes a lender-ready date into a dedicated field (never the standard DOB).",
      },
      {
        name: "Missed-call text-back",
        status: "draft",
        steps: [
          "Trigger on a missed inbound call",
          "Auto-SMS 'sorry we missed you, we'll call back'",
          "Raise a callback task",
          "Tag for follow-up",
        ],
        nSteps: 4,
        note: "Phase 2 — catches missed calls with an instant text-back and a callback task so no enquiry slips.",
      },
      {
        name: "Invalid number & email-bounce handling",
        status: "draft",
        steps: [
          "Trigger on an SMS error or email bounce",
          "Flag the bad contact detail",
          "Skip the broken channel",
          "Alert the owner",
        ],
        nSteps: 4,
        note: "Phase 2 — keeps the database clean by flagging invalid mobiles and bounced emails and skipping the broken channel.",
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
