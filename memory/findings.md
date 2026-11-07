<!-- OWNER-UPDATE-2026-11-07 -->
> **Latest owner direction — 7 November 2026:** Read [OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md) and [asset-finance research](/Users/tumai-os/Documents/ChatGPT/Finovate/context/ASSET-FINANCE-APPLICATION-RESEARCH-2026-11-07.md) before acting on older instructions below. Jamie primarily moves stages; each person/partner has their own Contact and application details belong to the Opportunity. Existing custom objects are preserved pending mapping, not an approved mandatory target. The five-versus-eight Opportunity layout is reopened for form-led research. Joint-applicant PDF handling and launch timing remain open. Reconciliation, duplicate-trigger cleanup, temporary-tag exit rules, once-only checks and common referral intake are authorised. Use asset-finance terminology. This update takes precedence over conflicting older planning text; historical evidence remains unchanged.
<!-- END OWNER-UPDATE-2026-11-07 -->

# Findings

## The real audit data (from `../audit-finovate/dictionary/public/library.json`)
- **723 items total.** By object: contact 220 · custom_object 226 · custom_value 86 · tag 64 ·
  pipeline 51 (= stages across 8 pipelines) · workflow 69 · prefix 7.
- **Status split: built 646 (exists today) · recommended 77 (proposed Finance OS layer).**
- Before→after by object (built → +recommended):
  - contact 192 → +28  (the +28 build the two-track relationship model; `Relationship Type` is "the spine")
  - tag 44 → +20  (44 are ad-hoc/ungoverned, e.g. "ai bot"; automations key off the tag NAME = fragile)
  - custom_value 81 → +5
  - pipeline 34 → +17 stages  (the +17 = the two proposed pipelines' stages)
  - workflow 62 → +7
  - custom_object 226 → +0  (the one-way Ambition Cloud mirror; recommendation retires reliance on it)
  - prefix 7 → +0
- **8 pipelines** (6 live + 2 proposed): live = Lead Generation(7), AmbitionCloud(2), GMR(2),
  Reactivation(6), Referral(8), Review(9). proposed = **Broker Onboarding(9)**, **Asset Finance — Deal Pipeline(8)**.

## The audit narrative (honest, grounded — no invented claims)
- Finovate's GHL is a mature **B2C consumer-finance engine** fed one-way from **Ambition Cloud**.
- The 226 custom-object fields are a **deal-mirror pushed one-way**, NOT a partner-onboarding system.
- A broker-onboarding blueprint they had in mind is **~0–10% actually built**.
- The proposed layer (77 recommended items) = the **A/C hybrid**: contacts + tags + fields + one
  purpose-built pipeline, retiring reliance on the Ambition custom objects. This is the "after".

## Data shape (`src/types.ts`, ported verbatim)
- `Library{ meta{name,subtitle,counts,pipelines[],palette?,factFind?}, objectLabels, categories, items[] }`
- `Item{ id, object, name, fieldKey?, mergeTag?, type?, options?, category, source, status, note?, icon?, color?, contactRef?, opportunityRef?, position? }`
- `status ∈ built|recommended|live|gap` — only `built` + `recommended` appear in this dataset.

## Gotchas / reuse notes
- Reuse the OLD repo's **single clean `tsconfig.json`** (target ES2020, bundler resolution, noEmit).
  The from-scratch Stage-2 build had a `tsconfig.node.json` with `composite:true`+`noEmit:true` that
  Vercel rejects (TS6310). Do NOT recreate that.
- Old `src/data.ts` has a good `loadLibrary()` (fetch `${BASE_URL}library.json`) + `rank()` search —
  port trimmed (drop the localStorage edit/overlay machinery; not needed for a decision artefact).
- Old assets available: `public/old-finovate.png` (real GHL screenshot, 1.6MB) — usable as "proof"
  depth on the BEFORE plane; `public/finance-os-logo.png`.
- Don't auto-layout 723 nodes in the System Map — curate a legible zoned graph with real counts.
