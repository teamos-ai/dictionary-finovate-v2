// AUTO-GENERATED from the frozen read-only verification dossier
//   ~/Documents/ChatGPT/Finovate/verification-2026-11-05/CURRENT-STATE-FLOW-BUILDS.md
// Real Finovate GoHighLevel automation structure (2026-11-05). Do not hand-edit;
// regenerate via scratchpad/gen-current-workflows.py. Current (before) plane only.

export type WfStatus = "live" | "draft";
export interface CurrentWorkflow {
  name: string;
  status: WfStatus;
  nSteps: number;
  steps: string[];
  note: string;
}
export interface CurrentWfFolder {
  folder: string;
  live: number;
  draft: number;
  workflows: CurrentWorkflow[];
}

export const CURRENT_WORKFLOWS: CurrentWfFolder[] = [
  {
    "folder": "0.1 – Webinar Automations",
    "live": 6,
    "draft": 3,
    "workflows": [
      {
        "name": "April Newsletter",
        "status": "live",
        "nSteps": 4,
        "steps": [
          "Drip Mode",
          "Email",
          "Wait 30 days",
          "Wait"
        ],
        "note": "Broadcast campaign / newsletter. Sends gated by consent (Spam Act). Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "Debt consolidation EDM to Finovate Database",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Wait",
          "Drip Mode",
          "Debt consolidation EDM Email"
        ],
        "note": "Broadcast campaign / newsletter. Sends gated by consent (Spam Act). Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "Email Clicked -> Notify team",
        "status": "draft",
        "nSteps": 1,
        "steps": [
          "Internal Notification"
        ],
        "note": "Internal trigger / team notification. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "Email Opened -> Notify team",
        "status": "draft",
        "nSteps": 1,
        "steps": [
          "Internal Notification"
        ],
        "note": "Internal trigger / team notification. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "June Email to List",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Wait",
          "Drip mode",
          "Email"
        ],
        "note": "Broadcast campaign / newsletter. Sends gated by consent (Spam Act). Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "Lead responded to email -> notify team",
        "status": "live",
        "nSteps": 1,
        "steps": [
          "Internal Notification"
        ],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "unsub -> add tag ->enable dnd",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Add unsubscribed Tag",
          "Enable DND",
          "Remove from all Workflow"
        ],
        "note": "Unsubscribe / DND handling. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "Unsub -> Notify team",
        "status": "live",
        "nSteps": 1,
        "steps": [
          "Internal Notification"
        ],
        "note": "Unsubscribe / DND handling. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "Webinar Email to Lists",
        "status": "draft",
        "nSteps": 9,
        "steps": [
          "Drip Mode",
          "Email 1",
          "Wait 7 days",
          "Email 2",
          "Wait 7 days",
          "Drip Mode",
          "Email 3",
          "Wait",
          "Wait 7 days"
        ],
        "note": "Broadcast campaign / newsletter. Sends gated by consent (Spam Act). Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "0.1. Ai Appt Workflow",
    "live": 0,
    "draft": 5,
    "workflows": [
      {
        "name": "2. Ai Appointment Booking Bot - Finovate",
        "status": "draft",
        "nSteps": 29,
        "steps": [
          "Create Or Update Opportunity",
          "Appointment Booking Conversation AI Bot",
          "Modify Contact Engagement Score",
          "Modify Contact Engagement Score",
          "Modify Contact Engagement Score",
          "Wait",
          "Remove from Workflow",
          "Internal Notification",
          "Remove from Workflow",
          "Wait 2 min",
          "Time Out",
          "conversation AI",
          "Wait",
          "Wait",
          "Go To",
          "Appointment Was Booked"
        ],
        "note": "Discovery-call booking and reminders. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "Customer Replied without (Ai Tag)",
        "status": "draft",
        "nSteps": 4,
        "steps": [
          "yes",
          "Update Conversation AI Bot and Status",
          "No Ai",
          "None"
        ],
        "note": "Internal trigger / team notification. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "No Book - 5 Days",
        "status": "draft",
        "nSteps": 2,
        "steps": [
          "Wait",
          "Internal Notification"
        ],
        "note": "Discovery-call booking and reminders. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "Reactivation Reach out SMS ->Tag",
        "status": "draft",
        "nSteps": 2,
        "steps": [
          "SMS",
          "Add Tag"
        ],
        "note": "Dormant-lead reactivation. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "Turn on Reactivation Ai",
        "status": "draft",
        "nSteps": 1,
        "steps": [
          "Update Conversation AI Bot and Status"
        ],
        "note": "Dormant-lead reactivation. Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "1. INBOUND COMMUNICATION",
    "live": 1,
    "draft": 2,
    "workflows": [
      {
        "name": "INCOMING GMB MESSAGE",
        "status": "draft",
        "nSteps": 0,
        "steps": [],
        "note": "Part of the review-generation / reputation engine. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "NEW INCOMING MESSAGE",
        "status": "draft",
        "nSteps": 1,
        "steps": [
          "Internal Notification - Support"
        ],
        "note": "Internal trigger / team notification. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "UNSUBSCRIBE - SMS",
        "status": "live",
        "nSteps": 2,
        "steps": [
          "Enable DND - SMS",
          "Tag - DND"
        ],
        "note": "Unsubscribe / DND handling. Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "2. LEAD GENERATION (PAID SOCIALS)",
    "live": 6,
    "draft": 4,
    "workflows": [
      {
        "name": "1.1 OPT-IN",
        "status": "draft",
        "nSteps": 11,
        "steps": [
          "Add Tag 'Opt-In'",
          "Update contact field - UTM",
          "Update Pipeline - Opt In",
          "yes",
          "Go To",
          "Update contact - URL Source",
          "Yes",
          "No",
          "Webhook - Lead Sheet",
          "CAPI - Subscribe",
          "Add to Workflow - OPT IN NURTURE"
        ],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "1.2 OPT IN NURTURE",
        "status": "draft",
        "nSteps": 0,
        "steps": [],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "2.1 LEAD",
        "status": "live",
        "nSteps": 18,
        "steps": [
          "Remove from - Opt In Nurture",
          "Update contact field",
          "Update Pipeline - New Lead",
          "yes",
          "Go To",
          "Update contact - Source URL",
          "Yes",
          "None",
          "Email To Sean",
          "Email To Client - Jamie",
          "SMS To Client - Jamie",
          "Add Tag 'Lead'",
          "Remove Tag 'Opt-In'",
          "Webhook - Lead Sheet",
          "Lookup Row - Google Sheet",
          "Update Spreadsheet Row using Lookup"
        ],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "2.2 LEAD NURTURE",
        "status": "live",
        "nSteps": 16,
        "steps": [
          "Wait 15 Min",
          "Wait 1 Day",
          "SMS 1: 15min after Lead",
          "Add Tag",
          "Email 1: 15 min after Lead",
          "Wait 1 Day",
          "SMS 2: 1 day after Lead and haven’t scheduled",
          "Email 2: 1 day after Lead and haven’t scheduled",
          "Wait 1 Days",
          "SMS 3: 2 days after Lead and haven’t scheduled",
          "Email 3: 2 days after Lead and haven’t scheduled",
          "Wait 1 Day",
          "SMS 4: 3 days after Lead and haven’t scheduled",
          "yes",
          "Haven't booked call",
          "Booked Call"
        ],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "3. DISCOVERY CALL",
        "status": "live",
        "nSteps": 7,
        "steps": [
          "Remove from Nurture & Reactivation Workflows",
          "Update Pipeline - Discovery Call",
          "Email To Client - Jamie",
          "Email To Sean",
          "SMS To Client - Jamie",
          "Lookup // Spreadsheet Row",
          "Update Spreadsheet Row using Lookup"
        ],
        "note": "Discovery-call booking and reminders. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "4. DISCOVERY CALL NUTURE",
        "status": "live",
        "nSteps": 11,
        "steps": [
          "Add Tag 'appointment booked'",
          "Remove from Lead Nurture",
          "EMAIL #1: Booking Confirmation",
          "Wait 48 Hours Before Appointment",
          "EMAIL #2: 48 Hours Before",
          "Wait 24 Hours Before Appointment",
          "EMAIL #3: 24 Hours Before",
          "Wait 2 Hours Before Appointment",
          "EMAIL #4: 2 Hours Before",
          "Wait 15 Minutes Before Appointment",
          "EMAIL #5: 15 Minutes Before"
        ],
        "note": "Discovery-call booking and reminders. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "5. PROPOSAL PENDING",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Remove from Nurture & Reactivation Workflows",
          "Lookup // contact_id (A) // {{contact.id}}",
          "Update Spreadsheet Row using Lookup"
        ],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "6. CLIENT WON",
        "status": "draft",
        "nSteps": 3,
        "steps": [
          "Remove from Nurture & Reactivation Workflows",
          "Lookup // contact_id (A) // {{contact.id}}",
          "Update Spreadsheet Row using Lookup"
        ],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "8. LOST/ABANDON",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Remove from Nurture & Reactivation Workflows",
          "Lookup Lead Sheet",
          "Update Spreadsheet Row using Lookup"
        ],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "9. DEAD LEAD REACTIVATION",
        "status": "draft",
        "nSteps": 11,
        "steps": [
          "Email #1",
          "Remove from Workflow",
          "Email #2",
          "Remove from Workflow",
          "Email #3",
          "wait",
          "wait",
          "wait",
          "timeout",
          "wait",
          "timeout"
        ],
        "note": "Dormant-lead reactivation. Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "3. PIPELINE MANAGEMENT",
    "live": 8,
    "draft": 0,
    "workflows": [
      {
        "name": "1. AMBITION CLOUD - CLIENT SETTLED",
        "status": "live",
        "nSteps": 6,
        "steps": [
          "Email #1 - Day Of Settlement",
          "SMS #1 - Day Of Settlement",
          "Wait 33 Days",
          "Email #2 - 33 Days After Settlement",
          "SMS #2 - 33 Days After Settlement",
          "Remove from Workflow"
        ],
        "note": "Bridges leads/deals to/from Ambition Cloud (one-way push). Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "3. 12-MONTH ANNIVERSARY",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "SMS",
          "Email",
          "Remove from Workflow"
        ],
        "note": "Consumer lifecycle touch (birthday / anniversary / upgrade / loan-expiry). Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "4. 33-MONTH UPGRADE CHECK-IN",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "SMS",
          "Email",
          "Remove from Workflow"
        ],
        "note": "Consumer lifecycle touch (birthday / anniversary / upgrade / loan-expiry). Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "5. 90 DAY LOAN EXPIRY (VEHICLE)",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "SMS: 90 Days to Loan Expiry",
          "Email: 90 Days To Loan Expiry",
          "Remove from Workflow"
        ],
        "note": ""
      },
      {
        "name": "6. BIRTHDAY",
        "status": "live",
        "nSteps": 6,
        "steps": [
          "yes",
          "Birthday Email",
          "Settled Clients",
          "Birthday SMS",
          "None",
          "Remove from Workflow"
        ],
        "note": "Consumer lifecycle touch (birthday / anniversary / upgrade / loan-expiry). Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "CHRISTMAS 2024 SMS",
        "status": "live",
        "nSteps": 1,
        "steps": [
          "SMS"
        ],
        "note": "Broadcast campaign / newsletter. Sends gated by consent (Spam Act). Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "CUSTOMER REPLIED",
        "status": "live",
        "nSteps": 1,
        "steps": [
          "Internal Notification"
        ],
        "note": "Internal trigger / team notification. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "FEB DEBT CONSOLIDATION",
        "status": "live",
        "nSteps": 7,
        "steps": [
          "Debt Consolidate Email",
          "Internal Notification",
          "Remove from Workflow",
          "wait",
          "Remove from Workflow",
          "wait",
          "timeout"
        ],
        "note": "Broadcast campaign / newsletter. Sends gated by consent (Spam Act). Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "4. CALENDARS",
    "live": 1,
    "draft": 1,
    "workflows": [
      {
        "name": "#1 APPOINTMENT CONFIRMATION + REMINDER",
        "status": "draft",
        "nSteps": 10,
        "steps": [
          "Confirmation Email",
          "Confirmation SMS",
          "24 Hours before The appointment",
          "24 hr Reminder Email",
          "1 Hour before the appointment",
          "1hr Reminder Email",
          "1hr Reminder SMS",
          "Wait 5 mins before",
          "5 Min Reminder Email",
          "5 Min Reminder SMS"
        ],
        "note": "Discovery-call booking and reminders. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "1. BOOKING CANCELLED",
        "status": "live",
        "nSteps": 1,
        "steps": [
          "Internal Notification"
        ],
        "note": "Discovery-call booking and reminders. Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "5. COLD EMAIL CAMPAIGN",
    "live": 1,
    "draft": 0,
    "workflows": [
      {
        "name": "1. CAR SALES YARD - COLD EMAIL",
        "status": "live",
        "nSteps": 15,
        "steps": [
          "EMAIL 01",
          "Notification - Jamie",
          "EMAIL 02",
          "Notification - Jamie",
          "Remove from Workflow",
          "wait",
          "Notification - Jack",
          "wait",
          "Notification - Jack",
          "wait",
          "Remove from Workflow",
          "timeout",
          "wait",
          "Remove from Workflow",
          "timeout"
        ],
        "note": "Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "6. Reactivation",
    "live": 3,
    "draft": 2,
    "workflows": [
      {
        "name": "1) List Reactivation - Finovate",
        "status": "draft",
        "nSteps": 60,
        "steps": [
          "Wait 1 hour",
          "Wait",
          "Create Or Update Opportunity",
          "yes",
          "Drip Mode",
          "Create Or Update Opportunity",
          "Drip Mode",
          "yes",
          "Drip Mode",
          "Create Or Update Opportunity",
          "Drip Mode",
          "yes",
          "Drip Mode",
          "Create Or Update Opportunity",
          "Add Tag",
          "Drip Mode"
        ],
        "note": "Dormant-lead reactivation. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "2) Replied 'YES' --> SMS Follow-up",
        "status": "live",
        "nSteps": 47,
        "steps": [
          "Wait 2 days",
          "yes",
          "Create Or Update Opportunity",
          "Wait 1 min",
          "SMS 2",
          "yes",
          "Create Or Update Opportunity",
          "Wait 1 min",
          "SMS 3",
          "yes",
          "Create Or Update Opportunity",
          "Wait 1 min",
          "SMS 4",
          "yes",
          "Create Or Update Opportunity",
          "Create Or Update Opportunity"
        ],
        "note": "Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "3) No Reply -> Reactivation lead -> send to ai",
        "status": "draft",
        "nSteps": 2,
        "steps": [
          "Drip Mode",
          "Add to Workflow"
        ],
        "note": "Dormant-lead reactivation. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "4) Update CRM ->WON",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Create Or Update Opportunity",
          "Enable/Disable DND",
          "Remove from Workflow"
        ],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "5) Not Interested - Update CRM",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Create Or Update Opportunity",
          "Enable DND",
          "Remove from Workflow"
        ],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "REFERRALS",
    "live": 5,
    "draft": 0,
    "workflows": [
      {
        "name": "Customer Replied - Unsubscribe",
        "status": "live",
        "nSteps": 6,
        "steps": [
          "yes",
          "Remove from Referral Campaign Workflow",
          "Internal Notification - Clients",
          "Unsubscribe or Stop",
          "None",
          "Add Task"
        ],
        "note": "Unsubscribe / DND handling. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "STEP 01 - REFERRAL REQUEST",
        "status": "live",
        "nSteps": 34,
        "steps": [
          "Referral - SMS 1",
          "Remove from Workflow",
          "Referral - SMS 2",
          "Remove from Workflow",
          "Referral - SMS 3",
          "Remove from Workflow",
          "Create Or Update Opportunity - Lost",
          "Referral - Email 1",
          "Referral - Email 2",
          "Referral - Email 3",
          "Remove Tag - 3rd SMS & Email",
          "Update Pipeline - 1st SMS & Email",
          "Update Pipeline - 2nd SMS & Email",
          "Update Pipeline - 3rd SMS & Email",
          "Note - No Referral",
          "Add Tag - 1st SMS & Email"
        ],
        "note": "B2C \"refer-a-friend\" — a CUSTOMER referral flow, distinct from B2B partner onboarding. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "STEP 02 - NEW REFERRAL NUTURE",
        "status": "live",
        "nSteps": 11,
        "steps": [
          "Wait 1 Minute For Contact To Be Added To GHL",
          "Update contact field - Contact Source",
          "Remove from STEP 01 - REFERRAL REQUEST",
          "Email 1 - New Referral Lead",
          "SMS 1 To New Referral Lead",
          "Email Notification  - To Business About Referral",
          "SMS Notification - To Business About Referral",
          "Internal Notification - To Business About Referral",
          "Email Notification - To Customer About Referral",
          "Update Opportunity - New Lead Referral",
          "Add Task - Past Customer Has Referred"
        ],
        "note": "B2C \"refer-a-friend\" — a CUSTOMER referral flow, distinct from B2B partner onboarding. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "STEP 03 - REFERRAL OFFER CLAIM",
        "status": "live",
        "nSteps": 9,
        "steps": [
          "Wait 1 Minute For Contact To Be Added To GHL",
          "Email 1 - New Referral Submission",
          "SMS 1 - New Referral Submission",
          "Update Pipeline - New Referral Form Complete",
          "Email Notification - To Business About Referral",
          "Internal Notification - To Business About Referral",
          "SMS Notification - To Business About Referral",
          "Email Notification - To Customer About Referral",
          "Add Task"
        ],
        "note": "B2C \"refer-a-friend\" — a CUSTOMER referral flow, distinct from B2B partner onboarding. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "STEP 04 - REFERRAL BOOKED JOB",
        "status": "live",
        "nSteps": 5,
        "steps": [
          "Email Notification - To Customer About Referral",
          "SMS Notification - To Business About Referral",
          "Internal Notification - To Business About Referral",
          "Email Notification To Business About Referral",
          "Add Task - Send Referral Gift"
        ],
        "note": "B2C \"refer-a-friend\" — a CUSTOMER referral flow, distinct from B2B partner onboarding. Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "REVIEWS",
    "live": 3,
    "draft": 0,
    "workflows": [
      {
        "name": "1-Send review request + Reminders",
        "status": "live",
        "nSteps": 11,
        "steps": [
          "Wait 1 day",
          "Drip mode",
          "Email-1",
          "SMS 1",
          "Wait 4 days",
          "Email 2",
          "SMS 2",
          "Wait 4 days",
          "Email 3",
          "SMS",
          "Wait 4 days"
        ],
        "note": "Part of the review-generation / reputation engine. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "2-New GMB Review received",
        "status": "live",
        "nSteps": 6,
        "steps": [
          "Find Contact",
          "Remove from Workflow",
          "Contact Found",
          "Wait 5 mints",
          "Contact Not Found",
          "SMS"
        ],
        "note": "Part of the review-generation / reputation engine. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "3-Leave us a bad review",
        "status": "live",
        "nSteps": 7,
        "steps": [
          "Remove from Workflow",
          "Wait 5 mints",
          "yes",
          "Internal Notification",
          "rating below the 3-stars?",
          "SMS",
          "None"
        ],
        "note": "Part of the review-generation / reputation engine. Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "Updated Review Automation",
    "live": 3,
    "draft": 1,
    "workflows": [
      {
        "name": "[Triggers] - Direct Feedback Internal Notification > Thank You Email",
        "status": "live",
        "nSteps": 7,
        "steps": [
          "Internal Notification - Direct Feedback",
          "Internal Notification - Email",
          "Update Pipeline - Direct Feedback",
          "Note From Direct Feedback",
          "Wait 2 Min",
          "Email Thanking Them For Feedback",
          "Remove from Workflow"
        ],
        "note": "Part of the review-generation / reputation engine. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "[Triggers] - SMS DND Validation Error",
        "status": "live",
        "nSteps": 2,
        "steps": [
          "Add Tag - Invalid Mobile Phone",
          "DND Note"
        ],
        "note": "Unsubscribe / DND handling. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "[Triggers] - Trigger Link Clicked > Remove From All Review Flows",
        "status": "live",
        "nSteps": 15,
        "steps": [
          "yes",
          "Add Tag - Review Link Clicked",
          "Add Tag - Review Contact Form Clicked",
          "Review Link Clicked",
          "Remove Tag - SMS & Email Request Tags",
          "None",
          "Remove Tag - SMS & Email Request Tags",
          "Update Opportunity - Clicked Review Link",
          "Update Opportunity - Clicked Direct Feedback Link",
          "Remove from Flow #1",
          "Remove from Flow #1",
          "Remove from Flow #2",
          "Remove from Flow #2",
          "Remove from Flow #3",
          "Remove from Flow #3"
        ],
        "note": "Part of the review-generation / reputation engine. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "#1 GOOGLE REVIEW FLOW",
        "status": "draft",
        "nSteps": 22,
        "steps": [
          "1st SMS Review Request",
          "1st Email Review Request",
          "Update Pipeline - 1st SMS & Email",
          "Add Tag - 1st SMS & Email",
          "Wait 2 Days",
          "2nd SMS Review Request",
          "2nd Email Review Request",
          "Update Pipeline - 2nd Email & SMS Sent",
          "Remove Tag - 1st SMS & Email",
          "Add Tag - 2nd SMS & Email Attempt",
          "Wait 5 Days",
          "Final Email Reminder",
          "Final SMS Reminder",
          "Update Pipeline - 3rd Email & SMS Sent",
          "Remove Tag - 2nd SMS & Email",
          "Add Tag - 3rd SMS & Email"
        ],
        "note": "Part of the review-generation / reputation engine. Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "(root – no folder)",
    "live": 1,
    "draft": 0,
    "workflows": [
      {
        "name": "test emails to team",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Wait",
          "Email",
          "Email"
        ],
        "note": "Internal trigger / team notification. Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "9. GMR PARTNERSHIP",
    "live": 3,
    "draft": 0,
    "workflows": [
      {
        "name": "#1 QUALIFIED OPT IN",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Confirmation Email",
          "Add Tag \"Opt-In\"",
          "Update Pipeline - Opt In"
        ],
        "note": "Top-of-funnel acquisition and nurture. Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "#2  LEAD > AMBITIOUS CLOUD",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Webhook",
          "Add Tag 'Lead'",
          "Remove Tag 'Opt-In'"
        ],
        "note": ""
      },
      {
        "name": "#3 CONFIRMATION EMAIL / AMBITION CLOUD LINK",
        "status": "live",
        "nSteps": 3,
        "steps": [
          "Confirmation/Unique Link",
          "Confirmation SMS",
          "Remove Tag"
        ],
        "note": "Bridges leads/deals to/from Ambition Cloud (one-way push). Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "Reports",
    "live": 0,
    "draft": 1,
    "workflows": [
      {
        "name": "New Workflow : 1756267981773",
        "status": "draft",
        "nSteps": 0,
        "steps": [],
        "note": "Internal trigger / team notification. Effectiveness unverified — step logic and run history were not read."
      }
    ]
  },
  {
    "folder": "AMBITION CLOUD",
    "live": 2,
    "draft": 0,
    "workflows": [
      {
        "name": "AMBITION CLOUD FILTERING",
        "status": "live",
        "nSteps": 6,
        "steps": [
          "yes",
          "CLIENT SETTLED",
          "CLOSED NOT SETTLED",
          "Client Settled",
          "Closed Not Settled",
          "None"
        ],
        "note": "Bridges leads/deals to/from Ambition Cloud (one-way push). Effectiveness unverified — step logic and run history were not read."
      },
      {
        "name": "Update Settlement Date Field",
        "status": "live",
        "nSteps": 1,
        "steps": [
          "Update contact field"
        ],
        "note": "Effectiveness unverified — step logic and run history were not read."
      }
    ]
  }
];

export const CURRENT_WF_TOTALS = {"workflows": 62, "live": 43, "draft": 19, "folders": 15};
