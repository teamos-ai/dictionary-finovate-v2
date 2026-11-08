> **Latest owner decisions — 8 November 2026:** Read [OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md). Eight Opportunity headers are now approved. Financial snapshots belong on the Opportunity. Build the entire agreed ecosystem, then activate automation progressively. Second-applicant invitations go directly to their own email/mobile supplied by applicant 1. Co-applicants are not referrals and earn no referral reward; payments are restricted to officially enrolled partners. Form/PDF feasibility remains to be verified. Earlier five-header and deferred-build instructions are superseded.

<!-- OWNER-UPDATE-2026-11-07 -->
> **Latest owner direction — 7 November 2026:** Read [OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md) and [asset-finance research](/Users/tumai-os/Documents/ChatGPT/Finovate/context/ASSET-FINANCE-APPLICATION-RESEARCH-2026-11-07.md) before acting on older instructions below. Jamie primarily moves stages; each person/partner has their own Contact and application details belong to the Opportunity. Existing custom objects are preserved pending mapping, not an approved mandatory target. The five-versus-eight Opportunity layout is reopened for form-led research. Joint-applicant PDF handling and launch timing remain open. Reconciliation, duplicate-trigger cleanup, temporary-tag exit rules, once-only checks and common referral intake are authorised. Use asset-finance terminology. This update takes precedence over conflicting older planning text; historical evidence remains unchanged.
<!-- END OWNER-UPDATE-2026-11-07 -->

# Finovate — Proposed-State Automation Database

**The automation layer of the Finance OS proposed state.** The clear, defined source of truth for
every proposed automation, organised on the spine. Grounded in three sources, kept deliberately
**simple**, and **refined by a 6-agent audit** (see the changelog at the end):

1. **Leah's Broker Onboarding Blueprint** (v1.0, 9 Oct 2026) → the entire `1 Referrals 🤝` folder.
2. **Finovate's own current GHL workflows** (the good ones migrated, the complexity stripped).
3. **The OS A.I automation library** (the reference doc) → adapted *patterns only*, never copied.

**Count:** 41 automations across 8 folders, every one shown as a single **New proposed** status.
Status: proposed — Tumai finalises. Last updated 2026-11-06 (rev 2).

> **Rev 2 (6 Nov):** +8 joining / stage-update automations (33 → 41) — the glue that moves a card from
> one pipeline into the next on a stage change: Lead → Sales, Sales → Application, Approved → Settlement,
> Upgrade → Sales, Reactivation → spine re-entry, plus the referred-customer, ops-readiness and
> owner-stage-change-alert joiners. Live/draft is replaced by one **New proposed** token across the
> preview, node board and dictionary, and the fullscreen board now reads 0 Lead Gen (top) → 99 Other
> (bottom). (Same revision, outside the automation layer: the New Spine is redesigned as square tiles and
> moved under Our impact solutions; the Referrer & Seller custom-field objects are removed; a Your Forms
> catalogue section is added.) The built data in `src/data/proposedWorkflows.ts` is authoritative; the
> per-folder entries below predate the joiners.

> **Rev 3 (7 Nov) — owner decisions reconciled.** Applied the 7 Nov owner decisions (see
> `OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md` and `RECONCILIATION-REGISTER-2026-11-07.md`, both in
> the shared `~/Documents/ChatGPT/Finovate/context/` folder): asset-finance terminology in proposed
> stage/step labels; an explicit **once-only guard** on the dual-triggered Credit Guide; the
> **referred-customer joiner** routed through the common consumer intake (dedupe + Deal reference +
> partner attribution); a temporary-tag add/read/remove lifecycle defined; and doc-vs-data drift fixed
> (DOB reformat, Client Care handover stage). Object model, 5-vs-8 Opportunity layout, create-vs-move
> topology, joint-applicant/PDF and launch timing remain **open owner decisions** — register §10.

---

## Philosophy (why it's built this way)

The spine exists so the **owner can stay in the pipelines managing deals** while automation does the
heavy lifting. Two engines run the whole system:

- **Ingest engine** — a lead/application lands, is tagged by source, drops into a pipeline, and its
  card + record are written automatically (incl. the enduring **Deal reference** that ties the
  Enquiry and Application to one deal). The owner never re-keys data.
- **Stage engine** — when the deal-writer **moves an opportunity from one stage to the next**, that
  move fires the right email/SMS to the customer and advances the journey. **The card move IS the trigger.**

Every automation follows one recipe: **one client message + one owned task (with a due date) +
(optionally) one internal notification per stage.** No 60-step monsters, no AI call-bots, no
Google-Sheet round-trips — GoHighLevel is the source of truth, so the card is the record.

### The spine (every automation lives under exactly one folder)
`0 Lead Gen & Qualify 🧲` · `1 Referrals 🤝` · `2 Sales 💬` · `3 Application 📝` ·
`4 Settlements 💰` · `5 Client Care & Advocacy 🌟` · `6 Reactivation 🔄` · `99 Other ⚙️` (shared/system only).

### How to read an entry
**Trigger · Steps · Comms · Moves · Sets (tags/fields) · Status** (`live` = launch set · `draft` = phase-2).

---

## 0 Lead Gen & Qualify 🧲  (3 live · 1 draft)

**New enquiry capture — `live`.** Finance Enquiry submitted (or referred/manual). Matches/creates the
contact (never duplicate), **mints the Deal reference, writes the captured enquiry detail onto the
record**, stamps source + **marketing consent**, drops the card in → New Enquiry, acknowledges
instantly (SMS *or* email), assigns a "Call the lead" task. *Sets:* `source-*`, `lead-new`,
`form-enquiry-submitted`, `consent-marketing`, Deal reference, Enquiry date. The ingestion workhorse.

**Lead qualification & routing — `live`.** As the card moves: Lead Captured → call task · Call Booked →
confirm + reminder · Discovery Completed → next-steps email · Qualified → 2 Sales · Unqualified → nurture.

**Webinar registration & reminders — `draft` (phase-2).** Confirm + 1-day/1-hour reminders; attended →
qualify, no-show → replay. Deferred until a real webinar cadence (event + attendance source) exists.

**Warm lead nurture — `live`.** Value drip that stops on reply/booking; exits on qualify.

## 1 Referrals 🤝 — Leah's Broker Onboarding Blueprint  (7 live)

The broker **referral-partner** programme. Core principle (never broken): **an enquiry is not an
application, and an application is not approval**. Pipeline `pp-1-referrals`; tags `partner-*`; record =
the **Referrer** object (Partner Identity · Onboarding · Onboarding Checklist · Engagement · Commission).

**WF-01 · Broker enquiry capture — `live`.** Enquiry form / manual. Match (no duplicate) → create/update
Referrer (Prospect/Enquiry) → Email 1 ack → Leah/Jamie task → **no documents** → hand to WF-02 only on a
real application.

**WF-02 · Broker application & checklist — `live`.** Application submitted. Convert the same contact →
open/update the onboarding opportunity → capture identity → **initialise the 8-item checklist** → receipt
→ WF-03.

**WF-03 · Document chase & reminders — `live`.** The secure upload page shows the **live** outstanding
list (never a stale embedded list); Email 2 links to it → wait 2 days → first reminder → wait 3 days →
final reminder → Leah/Jamie task + hold review. One chase at a time (guard tag); **stop on
approve/decline/hold**; Verified items never re-requested; Rejected states the reason.

**WF-04 · Approval & exceptions — `live`.** All 8 Verified → set **Approval status = Under Review (field)**
→ manual reviewer task (nominated staff) → human decision → Approved fires WF-05; record approver/date or
reason. Never auto-approve on an upload.

**WF-05 · Partner welcome — `live`.** Check the "welcomed" guard → send **once** → set Referrer Partner ·
Active · portal access → Email 3 (marketing pack + portal + training) → WF-06.

**WF-06 · Training & activation — `live`.** Day 5 training · Day 7 check-in task · activation drip (Day 2
tips → Day 30 review) · watch for the first referral · **stop the chase on first referral.**

**WF-07 · Partner engagement & reactivation — `live`.** On referral → stamp dates + Engaged, stop the
chase; the **referred customer becomes a new Contact in 0 Lead Gen**. On 90-day inactivity → Dormant +
light re-engage. (Partner reactivation stays here — distinct from folder 6 consumer reactivation.)

## 2 Sales 💬  (2 live · 1 draft)

**Consult booking & reminders — `live`.** Confirm (SMS + email) · −24h reminder · −1h SMS · cancel →
rebook · no-show → short rebook. *(The −10-minute SMS was cut — 3 touches, not 4.)*

**Sales stage progression — `live`  (the core stage engine).** **New Opportunity → assign the deal-writer
+ send the first consult invite** (absorbs the old "New sales opportunity intake"). Then: Finance Requirements →
info note · Quote/Proposal Sent → proposal + follow-up task · Proceeding → 3 Application + notify · Lost →
tag + 6 Reactivation.

**Quote follow-up nurture — `draft` (phase-2).** Day-2/4/7 chase on a sent quote. At launch the owner's
follow-up task covers it.

## 3 Application 📝  (4 live)

**Application received & Credit Guide — `live`.** **Fires on the Finance Application form submission OR
the Sales → Application move** → writes the application detail → confirms receipt (email + SMS) → sends
the **assigned broker's Credit Guide** (NCCP) → application-details review task. *(No back-office/Ambition link is sent to
the customer.)*

**Document collection — `live`.** Secure document request → "chase documents" owner task → one light
reminder after 2 days → the owner closes it by moving the stage.

**Submit to lender (Ambition Cloud) — `live`.** Lodgement in Ambition is a **manual broker action**; the
"Submitted to Lender" stage move is the trigger → send the applicant the "application lodged" update →
notify the team. *(No claim of an automated push until a bridge is scoped.)*

**Approval outcome — `live`.** Conditional → "a few conditions" update · Approved → congratulate + 4
Settlements · Declined/hold → care email + 6 Reactivation.

## 4 Settlements 💰  (2 live · 1 draft)

**Settlement progression — `live`.** Loan docs issued → "ready" · Docs signed → confirm + readiness task ·
Settlement booked → "scheduled" + −2-day check.

**Settled & funded → handover — `live`.** Congratulations → mark Won with value → stamp **settlement date
+ Finance end date** → **create the client's card in 5 Client Care (General / Active Clients)** (closes the 4→5
handoff) → commission/outcome task.

**Settlement stalled watch — `draft` (phase-2).** Flags cards held beyond the window → owner task + a light
client check-in.

## 5 Client Care & Advocacy 🌟  (4 live · 1 draft)

**30-day post-settlement check-in — `live`.** Wait 30 days → check-in (email + SMS) → personal call task.

**Birthday & anniversary — `live`.** Birthday SMS/email · 12-month anniversary touch · "anything new?" prompt.

**Annual review & upgrade cycle — `live`.** **−90 days before the Finance end date** → owner review task →
"time to review or upgrade?" touch → interested → new 2 Sales opportunity. The asset-finance repeat-business
driver.

**Review request — `live`  (compliant).** The **public review link goes to every eligible client in the
first ask** (no gating); one reminder; an **unhappy reply only *adds* a private service-recovery task** — it
never withholds the link; stop once a review is left.

**Client referral & advocacy — `draft` (phase-2).** ~14-day post-settlement refer-a-friend ask + link;
successful referral → notify client + a **manual** reward task (no auto-payout).

## 6 Reactivation 🔄  (1 live · 1 draft)

**Dormant lead re-engagement — `live`.** Dormant ~60–90 days → a lean 3–4 touch ladder → **stop on any
reply**; Replied "Done/Yes" → follow-up + Completed; **Not Interested → tag past + stop (no DND)**.
(Absorbs the old "Reactivation outcome sync"; DND stays owned by the Consent guard.)

**Past-customer win-back — `draft` (phase-2).** Win back clients whose finance has ended (the tail of the
upgrade cycle) → route interest to 2 Sales.

## 99 Other ⚙️  (3 live · 2 draft)

**Consent & opt-out guard — `live`.** STOP/Unsubscribe/opt-out → DND all channels → archive + remove from
all workflows → alert owner. **The only automation that owns DND**; opt-out is final (Spam Act).

**Inbound reply → notify owner — `live`.** Any inbound reply → notify the assigned owner → surface it.

**DOB reformat (AU) — `live`.** Triggers when a Date of birth is captured or changed → reformat to
DD-MM-YYYY → write the **DOB (lender format)** field. (Never overwrites the standard DOB; no tag dependency.)

**Missed-call text-back — `draft` (phase-2).** Missed call → instant text-back + callback task.

**Invalid number & email-bounce handling — `draft` (phase-2).** SMS error / email bounce → flag + skip the
broken channel + alert owner.

---

## What we deliberately did NOT build (kept simple)

AI voice & chat / call-recording bots · courses / community / membership · e-commerce / store nurture ·
email warm-up · construction / progress-claim finance · a separate "Complex Deals" pipeline (its
principles folded into 3 Application) · automated referral payouts (kept manual) · Google-Sheet
round-trips (GHL is the record).

## Home-loan language removed (asset finance, not mortgage broking)
`refinance` → governed asset tag · pipeline `Refinanced Away` → `Lost to Competitor / Win-Back` ·
Client Care `Rate Watch / Repricing / Fixed Rate Expiry` → the **end-of-term upgrade** cycle ·
field `Mortgage balance` → `Property loan balance` · stage `Loan Docs Issued` → `Finance Docs Issued` ·
stage `Loan Nearing End` → `Finance Nearing End` (7 Nov). Kept (correct): `product-chattel-mortgage`,
"Settlements" (= funding), "Credit Guide", "commission".

## Compliance (built into the design)
1. **Reviews:** ask **all** eligible clients; the public link is in the first ask (no gating). Complaints
   → private service recovery.
2. **Consent:** stamped at intake; every send gated by `consent-marketing`; opt-out final; DND owned only
   by the Consent guard.
3. **Partner bank details:** header-only bank extracts; a change to payout details needs independent manual
   verification (see build caveat BC-6).
4. **No automated payouts** — referral rewards are manual + a notification.

---

## Audit outcomes — applied (6-agent review, 6 Nov 2026)

The build was audited for fit (tags, fields, forms, pipelines, journey), workability and over-engineering.
Applied in this revision:

- **Merged 2 redundant flows** → −2 automations (35 → 33): *New sales opportunity intake* folded into
  *Sales stage progression* (same qualify→Sales transition); *Reactivation outcome sync* folded into
  *Dormant lead re-engagement* (the reply tail of one ladder).
- **Drafted 3 speculative flows** (live → phase-2): *Webinar reminders*, *Quote follow-up nurture*,
  *Client referral & advocacy*. Live count 31 → **26**.
- **Cut** the consult **−10-minute SMS** (4 touches → 3).
- **Closed the 4→5 dead-end:** *Settled & funded* now **creates the Client Care card**.
- **Fixed review-gating:** the public link now goes to every eligible client (was steering happy clients
  only — a Google/ACCC breach).
- **Fixed the Ambition over-claim:** lodgement is a manual broker action; no "push the deal"; no
  back-office "application link" sent to the customer.
- **Fixed DND over-reach:** "Not Interested" now tags + stops (DND reserved for real opt-out).
- **Added 2 fields that blocked live automations:** `Finance end date` (drives the upgrade cycle) and
  `DOB (lender format)` (the DOB-reformat target). Custom fields 186 → **188**.
- **Added consent-stamping** at intake (the gate was documented but unstamped).
- **Recoloured** the mis-coloured "Lost to Competitor / Win-Back" stage (was green).
- **Ingestion strengthened:** *New enquiry capture* now mints the Deal reference + writes the captured
  detail; *Application received* fires on the form submission as well as the manual move.

## Build caveats for the GHL team (surfaced, not blocking the proposal)

These are real GoHighLevel build-time notes to honour when this is actually built — they do not change the
proposed design the client sees:

- **BC-1 · Triggers must bind to specific form/survey IDs**, never raw "Contact Created" (≈15.8k existing
  contacts + automation-created contacts would mass-send). Turn re-entry OFF on intake.
- **BC-2 · WF-03 outstanding list** must be a live upload-page view or one re-assembled text field — GHL
  can't enumerate "still-Missing fields" in an email body.
- **BC-3 · Guard every "once" send** (WF-05 welcome, stage emails) with a sent-flag; GHL re-fires on
  re-entry / stage re-move.
- **BC-4 · `allowDuplicateOpportunity = ON`** is required for the Deal-reference Find/Update (currently OFF).
- **BC-5 · Credit Guide** needs a per-broker guide URL + a fallback if empty (NCCP risk if wrong/blank).
- **BC-6 · Bank-detail change** → add a verification hold task (fraud control; not yet a workflow).
- **BC-7 · Inactivity / end-of-term** fire off Custom Date Reminders on `Last activity` / `Finance end
  date` (GHL has no "inactive for N days" trigger).
- **BC-8 · Custom-object (Referrer) workflow actions** must be on the account's GHL plan.
- **BC-9 · Opt-out** may not pull contacts out of in-flight wait steps — test mid-wait.

## Open decisions for Tumai
> **7 Nov:** the owner decisions and the full open-decisions list now live in
> `RECONCILIATION-REGISTER-2026-11-07.md` §10 (shared context). The build-level items below are unchanged.
1. Confirm the referral **portal / marketing-pack / training** links (Email 3 merge fields).
2. Confirm the Ambition Cloud **lodgement contract** + whether a secure **document-upload portal** is
   needed for `3 Application`.
3. **Applicant 2** (joint enquiries): capture + link a second applicant record (Jamie confirms depth).
4. Keep On-Hold/Declined + Documents-Outstanding as tags/fields (recommended) or add visible stages.
5. **Pipeline tidy (optional):** the audit flagged `5 Client Care` as over-staged (12 stages, few
   automation-driven) and some "middle" stages elsewhere as manual-only. They're left intact because the
   owner works deals manually in the pipeline — trim later if you want leaner boards.
6. **Tag/field libraries:** the audit noted some governed tags/fields aren't yet referenced by an
   automation. They're kept (segmentation/reporting value + your "robust" brief); revisit if you want them
   pruned to only what automations use.
