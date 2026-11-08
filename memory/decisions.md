> **Latest partner decisions:** Read [confirmed partner decisions](/Users/tumai-os/Documents/ChatGPT/Finovate/context/PARTNER-DECISIONS-2026-11-08.md). Leah’s eight stages approved, with human review involving Leah/Jamie; referral form first, portal later; Queensland business days; first-referral nurture after two weeks with exit on first referral. Nurture duration confirmed as six months; stop earlier on first referral. Commission terms and welcome assets remain with Finovate.

> **Pipeline discussion note — 8 November 2026:** Sales and Application may be combined and shortened after Jamie reviews his actual customer journey. Existing stages are the expanded reference option, not final operating requirements. No merge or renumbering is approved yet. Application timing, cross-pipeline card movement and joint-applicant lodgement readiness await the client conversation. See [latest owner handoff](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md).

> **Latest owner decisions — 8 November 2026:** Read [OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md). Eight Opportunity headers are now approved. Financial snapshots belong on the Opportunity. Build the entire agreed ecosystem, then activate automation progressively. Second-applicant invitations go directly to their own email/mobile supplied by applicant 1. Co-applicants are not referrals and earn no referral reward; payments are restricted to officially enrolled partners. Form/PDF feasibility remains to be verified. Earlier five-header and deferred-build instructions are superseded.

<!-- OWNER-UPDATE-2026-11-07 -->
> **Latest owner direction — 7 November 2026:** Read [OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md) and [asset-finance research](/Users/tumai-os/Documents/ChatGPT/Finovate/context/ASSET-FINANCE-APPLICATION-RESEARCH-2026-11-07.md) before acting on older instructions below. Jamie primarily moves stages; each person/partner has their own Contact and application details belong to the Opportunity. Existing custom objects are preserved pending mapping, not an approved mandatory target. The five-versus-eight Opportunity layout is reopened for form-led research. Joint-applicant PDF handling and launch timing remain open. Reconciliation, duplicate-trigger cleanup, temporary-tag exit rules, once-only checks and common referral intake are authorised. Use asset-finance terminology. This update takes precedence over conflicting older planning text; historical evidence remains unchanged.
<!-- END OWNER-UPDATE-2026-11-07 -->

# Decisions (don't re-litigate)

- **[8 Nov 2026] Eight Opportunity headers APPROVED** (Purpose · Asset Purchase · Applicants · Employment & Income · Expenses ·
  Assets · Liabilities · Deal & Status = 82 fields) — supersedes the 5-header draft + the 5-vs-8 question. Financial data is an
  **Opportunity-level snapshot** (Applicant/Application objects retained *pending mapping*, NOT the authoritative store — owner §2).
  **Build the whole ecosystem, then activate automations progressively** (built → tested → approved-for-activation → active).
  **Second applicant = co-applicant** (direct invite to their own email/mobile), not a referral — no attribution/commission.
  **Pipelines NOT final** — Sales/Application may merge (awaiting Jamie); no merge/rename/renumber yet. *Why:* owner's
  `OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md`. Fields WITHIN the 8 headers are proposals pending the mini-audit, not approved —
  see `~/Documents/ChatGPT/Finovate/context/MINI-AUDIT-APPLICATION-INGESTION.md`.
- **North Star = decision artefact** (not reference tool). *Why:* the new brief ("clients make
  decisions during the audit") resolves the old repo's unresolved "reference vs sales" tension;
  that ambiguity is what caused the churn. Locked with Tumai 2026-11-04.
- **Build all three variations** before committing to one. *Why:* choose a deliberate structural
  direction, not react to one render — the documented anti-churn fix.
- **Lead with the ecosystem, not search.** *Why:* the old search-first opening can't show a buyer
  the *shape* of current vs proposed — the exact stated obstacle.
- **One app, three components, shared foundation.** *Why:* fair comparison (same data, tokens,
  before/after engine), one Vercel deploy, no duplicated work; the three differ only in layout.
- **Reuse real `library.json` + proven Vite config.** *Why:* convincing variations, and avoids the
  from-scratch `tsconfig.node` TS6310 Vercel bug the old Stage-2 build hit.
- **Curate the ecosystem graph (don't auto-plot 723 nodes).** *Why:* a legible system diagram with
  real counts communicates; a 723-node cloud is noise.
- **No invented claims.** *Why:* read-only audit; credibility is the sale. Every number traces to data.
- **Default plane = BEFORE.** *Why:* show them their current state first, so the toggle lands.
- **Drop the localStorage edit/overlay machinery** from the old data.ts. *Why:* not needed for a
  decision artefact; keep the code lean.
- **Architecture stays single-plane `data-plane` — no re-plumb** (Tumai, 2026-11-05). *Why:* one
  `library.json` filtered by `status` drives BOTH the data and the design; loads once, switches
  instantly, no loading/data/design failure modes. Deepen the two states via design, not re-architecture.
- **#3 — both states show the SAME automation macro map (option A); Current = paper, Proposed = blue**
  (Tumai, 2026-11-05). *Why:* he wants the two states visually consistent ("look the same way"). Honesty
  preserved by keeping the Current panel's real "N live · N groups" count + the amber fragile-tags caveat,
  so the map reads as the journey's STRUCTURE, not a claim the clean automation runs today — upholds the
  locked "no invented claims" rule.
- **Never use a coloured left-side accent banner** (2026-11-05; global memory `no-left-accent-banner`).
  *Why:* it reads as generic AI; convey state via tinted background / full border / shadow instead.
- **Owner decisions reconciled, not re-litigated (7 Nov 2026).** Target model = **Contact + Opportunity**;
  retained Applicant/Application objects are **preserved pending mapping**, not the authoritative model.
  Map each datum to its owner-facing Contact/Opportunity destination; where a platform limit genuinely needs
  a linked supporting object (per-applicant financials, the Deal-reference key, the empty HEM folder), flag
  the reason + alternative for Tumai — never silently retain a different architecture. *Why:* the owner's
  explicit instruction; the register §2.8 carries the three exceptions. Object model, 5-vs-8 layout,
  create-vs-move topology, joint/PDF, partner home, expenses home and launch timing stay **open** for Tumai.
