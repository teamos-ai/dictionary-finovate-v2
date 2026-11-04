# Build Spec — the "Survey" rebuild (Furrow × Finance OS)

The decision-artefact, v2. Tumai picked **Split Ledger**, then redefined it into a **centred, website-style,
multi-page audit** with the Furrow (Hallmark) cartographic theme recoloured to Finance OS blue. This file is the
contract. Grounding sources (read 2026-11-04): `../audit-finovate/report/stage3-blueprint-and-architecture.md`,
cloned repos in scratchpad (`finovate-recommendation`, `db-finovate`, `finance-os-design-system`, `hallmark`),
research reports in `scratchpad/research/01-04`. Render source of truth = `public/library.json` (723 items).

## North Star (unchanged)
Finovate watches their current CRM, flips the **magic button**, and sees the Finance OS ecosystem they need —
and says yes during the $990 audit. Honest: every number/name traces to the audit data; proposals are marked proposed.

## THEME — "Survey": warm surveyor's paper + Atlas Blue, Finance-OS fonts/components, Furrow effects
- **Substrate (constant both planes):** warm paper `--paper ≈ #F5F3EE`, cards `#FCFBF8`, wells `#ECE8DF`, ink `#14161B`.
  Warm hairline rules. This carries the "mapping / planning your ecosystem" soul Tumai loves.
- **The magic button = the one variable** (`document.documentElement.dataset.plane`, default **before**):
  - BEFORE (Current GHL): accent desaturates to tired slate-grey (`#8A8F9C`), contour map greys, "new" items hidden.
  - AFTER (Finance OS): accent = **Atlas Blue #33488F** (+ ramp #EEF2F9/#ADB6D2/#8591BC/#5C6DA5/#33488F/#1F2B56), map
    recolours blue, +55 proposed items appear and glow. State green `#0E6B49`, danger `#A81E23`, amber `#D99A3E` (one moment).
- **Fonts:** Spline Sans (display 600, headings + numerals) + Anonymous Pro (body + all data/merge-tags/labels/contour
  values). Matches Finance OS DS *and* Furrow's display+mono role split. Mono-only-for-data rule.
- **Shape:** radius 2/4/6/8 — **8px hard cap, no pills/full rounds** (Finance OS law). **No ribbons / left-edge rails** —
  emphasis = elevation, full border, scale, or a CENTERED top badge. Shadows sm/md/lg + the Furrow **ink-ring** card
  (`box-shadow: 0 0 0 1px ink, <lift>`) for GHL record cards. Notebook grid-paper (`8px` + `40px`) on preview panels.

## LAYOUT — centred, website-style
- **Sticky "neatline" nav** (Furrow `header.bar`): 3-col grid, **centred nav** of exactly 5: Contacts · Custom Values ·
  Tags · Lines · Workflows. Right cluster = the **magic toggle** + the Finance OS **logo top-right** (Tumai asked). Left =
  context label "Finovate — GoHighLevel Audit · holding TZ9G7…". Sticky + ink hairline + faint neatline `::after`.
- **Hero** (home `#/`): full-bleed **contour-map canvas** (grey→blue by plane) + **loupe** following the cursor (inspect
  your ecosystem) + index-contour value labels. **Centred** hero text (mono eyebrow, Spline Sans headline, sub, the magic
  toggle as CTA, scroll cue). Ported from Furrow `map.js` → `src/map/contourMap.ts` (noise→fbm→marching-squares `trace`→
  chaikin→contours+labels+grain+folds + the vector-re-render loupe). Drop farm features; keep abstract topography. Recolour
  via an accent param; re-render on plane flip. Honor reduced-motion + IntersectionObserver (off-screen = idle).
- **Pages** = centred container (~1200–1280px). Centred page header (mono eyebrow + Spline Sans title + sub), then a
  **centred 50/50 split**: LEFT = `Dictionary` (searchable, click-to-reveal) for that area · RIGHT = the **GHL preview
  panel**. Toggle flips both. Reuse `Dictionary.tsx`, `Icon.tsx`, the `ecosystem.ts` model.
- **Bottom CTA band** (Furrow offer band, recoloured, every page or home): "Next step" — a **framed VIDEO SLOT**
  (placeholder; Tumai drops the file into `public/`, styled as an ink-ring record card, 16:9, play button) + next-steps CTAs
  (Book the build call / Approve the build / View the invoice). Contour fragment behind. Centred.

## THE 5 GHL PREVIEW PANELS (crown jewels — interactive, before→after)
1. **Contacts** → GHL contact-record mockup: folder rail + field groups; **interactive dropdown** on `Relationship Type`
   (Prospect/Referrer Partner/Client/Other) etc. BEFORE = scattered free-text broker fields (Broker Name, Referred By…)
   grey. AFTER = two-track model, folder "Partner Onboarding — Classification" (12) + "Document Checklist" (12) + "Asset
   Finance — Deal" (4) glowing; Relationship Type = the spine.
2. **Custom Values** → GHL values table (Name | merge-tag, copy). BEFORE = 59 empty "Review URL:" templates + ~23 real
   (grey). AFTER = 5 new links glow (Broker Application / Secure Upload / Referral Portal / Training / Marketing Pack),
   59 templates struck as retired.
3. **Tags** → creative interactive taxonomy. Groups: **Onboarding-stage** (partner-prospect→-engaged, +on-hold), **Lead
   source** (source-website/-manual), **Asset type** (asset-type-motor-vehicle/-equipment/-yellow-goods/-marine), **Product**
   (product-chattel-mortgage/-finance-lease/-novated-lease), **Deal status** (deal-pre-approved/-settled, repeat-customer),
   + 44 existing. BEFORE = flat "tag soup" (warn: automations key off the name → typo breaks a flow). AFTER = governed
   groups, 20 new glow; hover a tag → what fires off it.
4. **Lines (Pipelines)** → GHL **kanban** mockup (like the GHL screenshots) + pipeline tabs. BEFORE = 6 live (Lead Gen,
   AmbitionCloud, GMR, Reactivation, Referral, Review) — no deal/broker flow. AFTER = + **Broker Onboarding** (8 stages
   01 New Enquiry→08 On Hold/Declined) + **Asset Finance — Deal** (8 stages 01 New Enquiry→08 Repeat & Review), real stage
   colours, sample cards, each stage annotated with its linked tag + workflow. Ground to their 6 verticals (car, motorbike,
   caravan, boat, personal, commercial) via the asset-type/product tags.
5. **Workflows** → GHL **workflow-map** (isometric node graph; evolve `SystemMap.tsx`). BEFORE = 62 existing as a tangled
   grey cluster, name-triggered (fragile). AFTER = the **7 proposed WF-01→07** orchestrated as a flow (Enquiry→Application→
   Documents→Approval→Welcome→Activation→Engagement), each node → its pipeline stage + tags + fields; click a node → its
   trigger/action/stop (from `scratchpad/research/01-recommendation.md §5`).

## KEY DATA (from library.json + recommendation)
- Counts today→proposed: contact fields 192→+28 · custom_value 81(~23 real/58 empty)→+5/−59 · tag 44→+20 · pipeline 6→+2 ·
  workflow 62→+7. Scale: 15,555 contacts · 8,691 opps (6,811 Ambition, 78%).
- Blueprint 5 distinctions (spine): Enquiry≠Application · Received≠Verified · Verification≠Approval · Partner≠Deal ·
  Approval≠Activation≠Engagement. 8-item doc checklist (bank statement = header-only·sensitive). WF-01…07 (see research 01).
- Business: Finovate Pty Ltd, Gold Coast, **ACL 556321**, credit assistance (not a lender). 6 verticals: car (flagship),
  motorbike, caravan, boat/marine, personal, commercial. Second business = **referral-partner / broker programme** (Leah
  Renwick, Growth Manager; Jamie Stumer, Director) — the blueprint target; ~170-partner target. NEVER invent figures
  (no settlement volumes/partner counts/rates beyond the data). Audit artefact ≠ consumer marketing, so the db-finovate
  claims-guardrails don't bind here, but the "no invented facts" rule does.

## Build order / status
1. tokens.css (theme engine) · contourMap.ts (hero) · shell+hero+nav+toggle+CTA skeleton — **foundation**.
2. Contacts page + preview (reference) → then Tags, Lines, Workflows, Custom Values (may fan out agents off the reference).
3. Imagery via Higgsfield only if a panel needs it (most are CSS/React). Polish (make-interfaces-feel-better). Verify in browser.
4. Commit → Vercel only on Tumai's explicit OK. Nothing pushed yet.
Retire: the 3-variation switcher (SplitLedger/SystemMap/AuditScorecard) → fold into the multi-page structure (SystemMap→Workflows).
