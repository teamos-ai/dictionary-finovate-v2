> **Latest owner decisions — 8 November 2026:** Read [OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md). Eight Opportunity headers are now approved. Financial snapshots belong on the Opportunity. Build the entire agreed ecosystem, then activate automation progressively. Second-applicant invitations go directly to their own email/mobile supplied by applicant 1. Co-applicants are not referrals and earn no referral reward; payments are restricted to officially enrolled partners. Form/PDF feasibility remains to be verified. Earlier five-header and deferred-build instructions are superseded.

<!-- OWNER-UPDATE-2026-11-07 -->
> **Latest owner direction — 7 November 2026:** Read [OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md) and [asset-finance research](/Users/tumai-os/Documents/ChatGPT/Finovate/context/ASSET-FINANCE-APPLICATION-RESEARCH-2026-11-07.md) before acting on older instructions below. Jamie primarily moves stages; each person/partner has their own Contact and application details belong to the Opportunity. Existing custom objects are preserved pending mapping, not an approved mandatory target. The five-versus-eight Opportunity layout is reopened for form-led research. Joint-applicant PDF handling and launch timing remain open. Reconciliation, duplicate-trigger cleanup, temporary-tag exit rules, once-only checks and common referral intake are authorised. Use asset-finance terminology. This update takes precedence over conflicting older planning text; historical evidence remains unchanged.
<!-- END OWNER-UPDATE-2026-11-07 -->

# finovate-dictionary-ecosystem

<!-- Project Constitution. One per folder. Read before touching code.
     Keep under ~200 lines. Voice/tone is NOT here — that lives in ~/.claude/CLAUDE.md. -->

## How to drive this project (commands)

- `/brainstorm` — read `memory/`, catch up, then think it through (one question at a time).
- `/save` — checkpoint: update progress, decisions, next-actions + the Current State block below.
- `/handoff` — write a portable brief to paste into ChatGPT or another agent.

## 1. What this folder is

A **presentation layer** for the Finovate GoHighLevel audit. It takes the real 723-entry
dictionary (every custom field, object, value, tag, pipeline, workflow in their CRM) and turns
it into a **before → after ecosystem experience** a client watches during the audit. It is a
re-think of the older `audit-finovate/dictionary` (repo `teamos-ai/dictionary-finovate`), whose
search-first layout couldn't show a buyer the *shape* of their current system vs the proposed one.

This repo holds **three layout variations** of that experience. Tumai picks one; then we build
the real data depth into the winner and retire the other two.

## 2. The Goal (North Star)

**Finovate sees the gap and says yes to the Finance OS build — during the audit.**
This is a **decision artefact**, not a reference tool. The before/after transform does the
selling; the 723-entry catalogue is the *proof behind* it (depth on a click), not the opener.
"Done" for THIS phase = three distinct, verified layouts running locally for Tumai to choose from.

## 3. Stack

Vite 5 · React 18 · TypeScript · framer-motion 11 · **plain CSS** (no Tailwind) · no backend.
Data is a static `public/library.json` fetched at runtime. Deploys to Vercel (after sign-off).

- Install: `npm install`
- Run: `npm run dev` → http://localhost:5297  (launch config: `finovate-ecosystem`)
- Build: `npm run build`   ·   Preview: `npm run preview`

One app, three variations, switched by a segmented control + hash route (`#/split`, `#/map`,
`#/scorecard`). All three share one data model, one token system, one before/after engine.

## 4. Data Schema  (define before coding)

- **Input:** `public/library.json` — the `Library` shape ported verbatim from the old dictionary
  (`meta{counts,pipelines,palette}`, `objectLabels`, `categories`, `items: Item[]`). Each `Item`
  has `object`, `name`, `fieldKey`, `mergeTag`, `category`, `status`, `note`, relational refs.
- **Before/after axis:** `status` — `built`/`live` = exists in their CRM *today*; `recommended`/`gap`
  = the proposed Finance OS layer (shown only on the AFTER plane, glowing as "new").
- **Derived model:** `src/ecosystem.ts` turns items into (a) per-object nav counts + before→after
  deltas, (b) a curated, legible **ecosystem graph** (zones · nodes · edges, labelled with real
  counts), (c) a per-object **scorecard** (before→after, qualitative headline + real numbers).
  We curate the graph (don't auto-plot 723 nodes = noise); every label/number traces to real data.
- **Output / Payload:** a desktop-first, mobile-responsive web app on Vercel. No writes anywhere.

## 5. Decisions (don't re-litigate)

- **North Star = decision artefact** (locked with Tumai, 2026-11-04). Reference depth is subordinate.
- **Build all three variations** (A Split Ledger · B System Map · C Audit Scorecard) in one app.
- **Lead with the ecosystem, not a search box** — the old search-first opening is why it couldn't
  help a buyer decide. Search is depth-on-demand here.
- **Reuse the real 723-entry `library.json`** (not invented samples) + the proven Vite config
  (single clean `tsconfig`, avoids the old from-scratch Vercel `tsconfig.node` bug).
- **No invented claims.** Every before/after number traces to the audit data.
- **Finance OS DNA** for AFTER (Atlas Blue `#33488F`, Spline Sans + Anonymous Pro, soft shadows,
  small radii); desaturated/tired greys for BEFORE. Default load = BEFORE.
- **Stop at "pick a layout."** Full data build + deploy need Tumai's go.

## 6. Memory Map  (what lives where)
- `memory/task_plan.md` — the Blueprint + phase checklist
- `memory/findings.md` — the real audit numbers + data/structure gotchas
- `memory/progress.md` — what's done, errors hit, verifications run
- `memory/decisions.md` — architecture choices + the reason
- `memory/next-actions.md` — current focus / next step (**read first** to resume)

## 7. References
- Old dictionary (lineage + data source): `../audit-finovate/dictionary/` · repo `teamos-ai/dictionary-finovate` · https://dictionary-finovate.vercel.app
- Audit engagement: `../audit-finovate/` (CHECKPOINT.md, findings/, report/)
- Context handoff doc: `~/Desktop/finovate-dictionary-context.md`
- Base-app lineage: `teamos-ai/cf-finance-os`

---
## ▶ Current State  — the handoff (update this when you stop)
- **What it is now:** v3 — a **single-page scroll** audit site in the **"Survey" theme** (Furrow cartography recoloured
  to Atlas Blue). Nav = anchor jumps + scrollspy + deep-link; the magic button recolours the whole page grey↔Atlas Blue.
  Real **OS logo** (nav/favicon/footer); architect **grid** threaded through the scroll. See `memory/build-spec.md`.
- **The 5 interactive GHL panels are BUILT, wired & verified** (both planes): `ContactsPreview` (live Relationship-Type
  dropdown), `ValuesPreview`, `TagsPreview`, `LinesPreview` kanban, `WorkflowsPreview` WF-01→07 flow. Dispatched by
  `AreaPreview` in `src/pages/AreaPage.tsx`; CSS in `src/main.tsx` (`preview-*.css`). **`tsc` clean, console clean.**
- **Polish pass DONE (2026-11-04 eve):** Lines proposed-lines-first on `after` (`tabRank`); CTA auto-plays
  `public/walkthrough.mp4` when present, client-safe placeholder until then; Contacts dropdown given `:active` press
  feedback to match siblings. `tsc` clean, console clean, all re-verified in-browser both planes.
- **Next (await Tumai):** drop `walkthrough.mp4` into `public/` (plays automatically); then commit → GitHub → Vercel on his OK.
- **Don't:** commit/push/deploy without Tumai's OK. Don't touch `../audit-finovate/`.
- **Grounding:** `scratchpad/research/01-04`. Render source = `public/library.json`. Fonts = Spline Sans + Anonymous Pro.
- **Dictionary = TACTILE CARD-INDEX DRAWER** now (`DictionaryDrawer.tsx` + `drawer.css`; Geist Mono via Google
  Fonts; matches Tumai's supplied FaqDrawer reference; deliberately off-theme grey, his explicit call). Right panel
  stays the live GHL screen. (Superseded the A/B/C/D container variations.) See `memory/next-actions.md`.
- **Rhythm/flow DONE** (point 1 + 6/7): a fixed background stage cross-fades tone + grid per section (data-bg via a
  bg-spy), the hard divider line is gone, and an expanding image-gallery transition band sits between each data section
  (client's gen-* + scrape imagery, framed). **All 7 redesign points now addressed.** See `memory/next-actions.md`.
- **SHIPPED (2026-11-05):** GitHub (private) **teamos-ai/dictionary-finovate-v2** + Vercel (Team OS, git-connected) live at
  **https://dictionary-finovate-v2.vercel.app** — push to `main` auto-deploys. (Vercel ops via the CLI, not the MCP — it 403s.)
- **Polish batch v2 DONE + PUSHED + DEPLOYED (2026-11-05, commit `31bb855`):** (1) all "Lines"→"Pipelines" copy; (2) switcher "Current State"/
  "Proposed State"; (3) dynamic header — hero `Your Current Ecosystem`/`The Proposed Ecosystem`, overview `Your CRM, as it
  runs today.`/`…rebuilt in five layers.`; (4) `--maxw` 1240→1560, nav logo 38px ≈ switcher 39px, split widened; (5) Pipelines
  = full-width preview, NO dictionary (`.solo` branch in AreaPage); (6) Workflows = full-width preview + "Full screen" launcher
  → **`InfinityBoard`** (pan/zoom/flow-selector/node-click, blueprint theme; `FLOW` now exported from WorkflowsPreview) +
  dictionary stacked full-width below (`.stack`/`.stack-dict`); (7) Proposed State = WHITE bg + BLUE grid (rhythm.css after-plane
  overrides win the data-bg tie by source order) + white/blue surfaces (`:root[data-plane="after"]` paper tokens) + the hero
  survey map flips to white (`Hero.tsx` now passes `paper`/`paper2` to `setColors`). tsc clean, console clean, both planes verified.
- **OPEN (design calls for Tumai):** the tactile **dictionary drawer stays GREY** on the white/blue proposed plane (kept its
  "exactly like the example" identity — a grey card-index on a blueprint desk); say if you want a white/blue drawer variant on
  `after`. Item-6 InfinityBoard is STRUCTURE-first: Broker Onboarding flow is real (WF-01→07), Asset Finance is an empty "soon"
  lane to be mapped later. Minor: a few folder names in ContactsPreview's folder rail still ellipsis-truncate.
- **Design round 3 PUSHED + DEPLOYED (2026-11-05, `9450cab`; final VISUAL pass still owed — see below):** (1) removed EVERY coloured
  left-accent banner — the `inset 2–3px 0 0 <accent>` bars in preview-contacts/values + the `border-left` accents in
  preview-tags; state now shown by tinted bg / full border / shadow. **Design rule: never use a left-accent bar again**
  (see global memory `no-left-accent-banner`). (2) Dictionary category tabs = a **full colour system** — `hueFor()` in
  DictionaryDrawer gives each category its own hue; drawer.css `.fq-tab` is a coloured chip with the FULL name (no more
  180px ellipsis cut-off; stations now 0.03/0.24/0.46). (3) Previews much bigger — `--panel-h` → `clamp(560px,80vh,900px)`,
  solo/stack previews `clamp(620px,86vh,1040px)` with `flex:none` (fills most of a 16:10); the **Workflows area is plain
  white, no grid** (BG_MAP `#workflows`→`"plain"`; rhythm.css `data-bg="plain"` + after-plane override) so the full-screen
  board's grid reads as "stepping into" a drafting surface. (4) Overview rebuilt as **5 on-brand GLASS FOLDERS**
  (`GlassFolder.tsx` — the component Tumai supplied, art engine intact; Atlas-Blue `BRAND_AFTER` recipes + a tired `GREY`
  for before; files = real section items; width measured to 5-across; `key={a.key+plane}` so they re-assemble + recolour on
  switch). tsc clean; structural checks pass (5 folders render art-ready, tags coloured + full, previews 812px, banners gone).
- **VISUAL verify still owed:** the Browser pane was hidden (background page → IntersectionObserver + CSS transitions
  throttled), so the white/blue + plain-white-workflow backgrounds and the folder/tag aesthetics weren't screenshot-checked.
  Do a visible-pane pass (both planes) before trusting the look. Folder VARIATIONS: Tumai asked to "run it past me" + is
  sending brand images/gradients to drop into the folders (swap into `image=` / the recipes when they arrive).
- **Design round 4 — GHL-fidelity previews PUSHED + DEPLOYED (2026-11-05, `c49d381`; visual pass still owed):**
  (1) **Customer image scroller** — `CustomerMarquee.tsx` + `customer-marquee.css`: a left→right marquee of the client's own
  brand photos (9 of the 10 — **"Finovate 7.png" was missing from Downloads**; optimised to `public/img/customers/customer-*.jpg`),
  replacing the old SectionBand galleries in `App.tsx` (4 instances, phase-offset). (2) **Contacts = GHL contact-details
  accordion** — masthead + All-fields/DND/Actions tabs + search + single-column folder accordion (`.cpv-fold*`), keeps the live
  Relationship Type dropdown; stacked GHL field rows. (3) **Workflows = ONE container** — the connected flow with INLINE
  Trigger/Action/Stop on click (removed the side `.wpv-detail` aside); full board stays behind Full screen; the workflow area
  background is plain WHITE in both states (`rhythm.css` data-bg="plain" → #fff). (4) **Tags** — every pill now carries the GHL
  tag icon (`hueFor` colour system from round 3 retained). (5) **Wasted bottom space fixed** — dropped the `max-height:560px`
  caps on tags/values/lines/workflows roots (→ `height:100%`), right-sized `--panel-h` (clamp 70vh) + solo/stack (82vh) with
  `flex:none`, workflow rail spreads to the edges (`justify-content:space-between`). (6) softer blue grid on the proposed plane.
  tsc clean; structurally verified both planes (no console errors; marquee/accordion/rail/tag-icons all render).
- **Custom Fields (#2) DONE (2026-11-05, `1170421`):** Tumai said build with the data we have. `CustomFieldsPreview.tsx` +
  `preview-fields.css` = the GHL "Custom fields" settings look: object tabs (All / Contact / Applicant / Application / Seller /
  Referrer / Broker) + a folder-grouped field list (name · type · key). Built over `contact` (220, +28 new → the before/after
  lives on the Contact tab) + `custom_object` (226, the 5 custom objects; all built). Section renamed Custom Values → Custom
  Fields; area `objectKey` → `custom_object` (nav, AreaPage dispatch, Overview BRAND_AFTER/SEEDS/UNIT, drawer label all follow).
  `custom_value` (86) is no longer surfaced (per "focus on fields"). NOTE: no opportunity/company field data existed in the
  audit — tabs are the real objects we have; capture those from GHL later if wanted. Verified both planes, no console errors.
- **STILL OPEN:** (a) **visual pass** on all round-4/5 rebuilds (pane was hidden → structural + tsc only; eyeball the live URL).
  (b) deeper **soft-blue** per-component polish (grid softened; surfaces already white/blue). (c) Tumai's **brand images** for
  the overview glass folders (round 3) — swap in when they arrive. (d) ContactsPreview shows placeholder field VALUES (the
  audit captured field definitions, not a contact's real data) — fine, but note if he wants it looking "filled".
- **Design round 6 PUSHED + DEPLOYED (2026-11-05, `72349d3`):** (1) **Hero fold fade** — `.overview` fades the hero bg into
  plain white (warm `--paper` on before) via a ~300px gradient (rhythm.css). (2) **3-stage folders** — GlassFolder `onActivate`:
  click opens (files fan), a 2nd click navigates to the section (Overview passes `jump`). (3) **Dictionary recoloured** — the
  `--tui-*` tokens in `drawer.css` are now a white + light-blue filing cabinet; the index cards stay warm paper (`--fq-paper`,
  + sign kept). (4) **Website images** — 12 finance-category photos from `~/Desktop/scrape-finovate/assets` optimised to
  `public/img/customers/scrape-*.jpg`, interleaved into CustomerMarquee. (5) **All expandable sections collapse by default** —
  tag clusters, contact folders, custom-field folders, workflow steps (state inits flipped to closed). (6) **Deal Pipelines =
  exact GHL kanban** — `LinesPreview` rebuilt: coloured stage headers (stage.color tint on after + emoji + "N opportunities ·
  AU$total"), cards with Business name / Source / **Loan type** / Value (AU$) + **owner avatar** (initials circle; no real
  photos in data) + GHL action-icon row (phone/chat/tag●/notes●/task/calendar). Placeholder deal data (POOL) — swapped later;
  **layout locked**. Added phone/chat/task icons. tsc clean; both planes structurally verified (no console errors).
- **STILL OPEN:** visual pass (pane hidden → structural + tsc only); Tumai's brand images for the overview glass folders;
  opportunity/company custom-field data if he wants those tabs. Owner avatars are initials circles (swap for real photos later).
- **Dictionary now themes PER STATE (2026-11-05, `6de66af`):** Current = original warm-paper/grey cabinet; Proposed =
  white/blue cabinet + yellow legal-pad cards. `drawer.css` base tokens = current; `:root[data-plane="after"] .fq` override =
  proposed (composite shadows re-resolve via the vars). This is the TEMPLATE for the next ask ↓.
- **APPROACH LOCKED (Tumai, 2026-11-05):** "stay on the same setup based on your recommendation." The `data-plane` architecture
  stays — one `library.json` filtered by `status` (built=Current, +recommended=Proposed) drives both data and design; no
  re-plumb. We deepen the per-state contrast through design, not re-architecture.
- **Design round 7 PUSHED + DEPLOYED (2026-11-05, `bd2eb6f`):** Tumai's "final design changes."
  (1) **Below the fold = one plain backdrop** — "Your Contact Fields" + "Your CRM, as it runs today" sit on a single plain
  colour (paper on Current, white on Proposed) all the way down; the **grid background begins below** the Contact Fields
  section (`BG_MAP` in App.tsx: .overview + #contacts → "plain"; #values onward → "grid"; rhythm.css `data-bg="plain"`).
  (2) **Hero gradual fade** — one soft ~280px bottom gradient from the contour map into the plain fold colour (`.hero::after`
  in rhythm.css; replaced the old `.overview` gradient) for a seamless, not-too-fast transition.
  (3) **Deal Pipelines = GHL fidelity** — `LinesPreview` rebuilt: RANDOM EXAMPLE names only (12-deal POOL, never real data);
  every card carries a **real corporate profile photo** (`public/img/avatars/avatar-{1-9}.jpg`, sips-optimised from
  `~/Desktop/corporate-profiles 2 copy`, assigned by name-hash → never a blank owner); **vertical scroll removed**
  (board `overflow-y:hidden`, counts capped to fit one view); **horizontal auto-scroll** — slow left↔right ping-pong,
  pauses on hover/pointer (raf loop in LinesPreview); coloured GHL stage headers (stage tint on Proposed) + action-icon row.
  (4) **Automations = inline macro map** — the node-map now renders INSIDE the Workflows preview (`InfinityBoard mode="inline"`,
  7 nodes WF-01→07, white+blue blueprint, no banner/ribbon colours); **Full screen** still opens the pan/zoom detail board.
  `FLOW`/`FlowNode` moved into `InfinityBoard.tsx` to break a circular import.
  (5) **Next step = one button** — `CTA` collapsed to a single "Book a build call" →
  https://start.onestaaack.ai/widget/bookings/lets-chat-os (read-only-audit fine print kept).
  **Verified:** tsc clean; fresh-tab DOM probes both planes + clean console — fake names, photos never blank, no vscroll,
  hscroll room (534px), 8 coloured stage headers on Proposed, inline board 7 nodes, single CTA → booking URL. Deploy READY.
- **STILL OPEN:** (a) the pane was hidden so the auto-scroll ping-pong, the hero gradual fade and the below-fold plain→grid
  hand-off are confirmed structurally (DOM) but not eyeballed — do a visible-pane look on the live URL. (b) Tumai's brand
  images for the overview glass folders (round 3) — swap into GlassFolder recipes when they arrive. (c) no opportunity/company
  custom-field data in the audit (Custom Fields tabs are the real objects we have) — capture from GHL later if wanted.
  (d) ContactsPreview shows placeholder field VALUES (audit captured definitions, not a contact's data).
- **Design round 8 PUSHED + DEPLOYED (2026-11-05, `b03d5c2`):** Tumai's polish pass — verified both planes (tsc + console clean, fresh-tab DOM probes).
  (1) **Footer** — `.foot` now has its own solid plane-aware fill (`background: var(--paper)` in shell.css) → full paper-brown on
  Current, full white on Proposed; no grid/warm tone bleeds through (the strip was render-transparent over the fixed bg-stage).
  (2) **Search focus box** — scoped the global `:focus-visible` ring away from text inputs (`:not(input):not(textarea)`, tokens.css)
  + dropped the coloured `:focus-within` box-shadow rings on Values + Tags search; clicking a search field no longer draws a box
  over the text. Buttons/links/folders keep their keyboard focus ring.
  (3) **Automation theming** — added a `:root[data-plane="before"]` override in infinity-board.css so the macro map + full-screen
  board render in warm paper + graphite grid on Current (were hard-coded white/blue always); Proposed stays blue. Verified: Current
  full-screen overlay bg now paper (#F5F3EC), nodes paper-2.
  (4) **Automation preview simplified** — removed the grey `.wpv-after-foot` note, the `+N new` badge (workflows), and the zoom-%
  panel from the INLINE preview (gated `.ib-zoom` to `mode==="overlay"`; full-screen keeps it; scroll-to-zoom + `.ib-hint` kept).
  (5) **Status sub-lines removed** — deleted `.hero-cue` (Hero.tsx) + `.page-flag` (AreaPage.tsx, one deletion clears all 5 section
  heads): no more "Showing the current/proposed state" / "You're looking at…" lines.
  (6) **Pipelines** — removed the `+N new` header badge (AreaPage condition `!isPipeline`) and the `.lpv-foot` "N stages · … ·
  example cards, auto-scrolling" line.
  (7) **Hero bg bug FIXED** — rewrote the bg-spy IntersectionObserver (App.tsx): it was latching on enter-events (last entry in the
  batch won = lowest DOM section), so scrolling up / jumping to top left data-bg stuck on "grid". Now tracks a visible Set and picks
  the TOP-MOST section in the centre band (direction-independent). Verified: jump-to-top → "hero", fold → "plain", grid only on
  #values/#tags/#lines.
- **#3 RESOLVED — Tumai chose A (2026-11-05, `d7dfc92`):** the Current automation inline panel now renders the SAME paper-themed
  macro map as Proposed (WorkflowsPreview `plane==="before"` branch → `<InfinityBoard mode="inline" />`), differentiated by paper
  (Current) vs blue (Proposed). **Honesty guardrail kept** per his "keep the current state audit true and somewhat honest": the
  Current panel still shows its "Current workflows · {N} live · {N} groups" tally + the amber "many triggered by fragile tag names —
  a typo quietly stops the journey" caveat, so the map reads as the journey's STRUCTURE, not a claim the clean automation runs today.
  Removed the now-dead tangle code (`hashInt` + `WEB_PATHS`); the `.wpv-tangle*` CSS in preview-workflows.css is now orphaned (left
  in place, harmless). Verified both planes: Current board paper #F5F3EC + honest copy, Proposed board white/blue (override doesn't
  leak), 7 nodes each.
- **Booking button (2026-11-05, `d7dfc92`):** the CTA now points to **https://start.onestaaack.ai/widget/booking/1bXsWmjEyOigmMazr7HG**
  (was `.../widget/bookings/lets-chat-os`). It is the only button in the CTA.
- **▶ Focus now:** **Proposed State build is active** (Tumai directing). Phase 1 (design+function parity) is live; now applying the
  approved **seven-pipeline spine** + **11-row solution set** to "What we see tomorrow" and "Our impact solutions". The CURRENT
  plane is now the frozen baseline — don't change it. Architecture decisions live in the dossier context folder (see Next step).
- **▶ CRM verification (2026-11-05):** read-only live-GHL pass done. Frozen read-only dossier at
  `~/Documents/ChatGPT/Finovate/verification-2026-11-05/` (CURRENT-STATE-VERIFICATION / -DEEP-CAPTURE / -FLOW-BUILDS,
  OWNER-MANUAL-REVIEW-NOTES, CLI-FIREBASE-CONNECTION-BRIEFING, 22 owner screenshots, config snapshots). Source-of-truth,
  `chmod a-w` — do NOT edit. Full method/findings in memory `[[audit-finovate-engagement]]`.
- **▶ Data moved into Current (commit `fad294b`, PUSHED + DEPLOYED):** deduped custom_object 226→199 (27 duplicate
  `custom_objects.application.*` fieldKeys); rewrote each section's Current `subBefore` to the real findings + added
  plane-aware `eyebrowBefore` (192 / 199 / 44 / 6·34 / 62·43-19); new Current-only `RealityCheck` ("What we see today" — empty
  cockpit, data health, automation chaos, pipeline usage) + `BiggestConcerns` ("Our biggest concerns" — GHL red-flag chart,
  8 obstacles). Both gated `plane==="before"` with their own nav links + BG_MAP. `tsc` clean; both planes verified in-browser;
  **Proposed untouched** (no reality/concerns on `after`; eyebrows + `subAfter` unchanged).
- **▶ Workflows Current rebuild SHIPPED (2026-11-06, `ded6fbf`, PUSHED + DEPLOYED):** the Current-plane Workflows preview now
  shows the REAL GHL automation reality (not the WF-01→07 macro map) — `CurrentAutomation.tsx` + `src/data/currentWorkflows.ts`
  (generated from the frozen FLOW-BUILDS dossier) + `current-automation.css`: 15 folders, 62 workflows, each badged
  Published/Unpublished, drill into each one's Definition + "What's built today" + its Flow (step list); NO pipelines, NO
  asset-finance/WF-01→07 on Current. Searchable dictionary stacked below; **Full screen** opens the whole folder structure as a
  deep-dive overlay (`CurrentAutomation mode="full"`, not InfinityBoard). **Proposed untouched** — `after` still renders the
  WF-01→07 InfinityBoard macro board (DOM-verified: wpvAfter true, caInline false, subAfter + "Workflows · 69" eyebrow intact).
  Plus polish: nav balanced for the 7 Current links (`auto/1fr/auto` grid in shell.css, centered, no toggle overlap); the "Our
  biggest concerns" card centered (biggest-concerns.css). tsc clean; verified in-browser (drill-down, full-screen, nav, concerns).
- **▶ Current-state v2 SHIPPED (2026-11-06, `af8d514`, PUSHED + DEPLOYED):** Tumai's 8-item Current revision.
  (1) **Workflows preview = node map** — `CurrentAutomationMap.tsx` + `current-automation-map.css`: pan/zoom canvas, 15 folder
  nodes → drill to a folder's automations (grouping rail, live/draft dots, Published/Unpublished) → click one → its steps as a
  numbered connected flow; inline + Full-screen overlay. (2) **Automation detail moved INTO the dictionary** —
  `WorkflowDictionary.tsx` (reuses `.fq-*` drawer design): one card per automation — folder tab, status chip, definition, steps.
  (3) **Contacts preview = faithful GHL record** — `ContactRecordGHL.tsx` + `contact-record.css` + `data/contactRecord.ts`:
  avatar photo, real GHL folder order (Contact…Mortgage Broker Contacts), filled sample values (demo contact "Jordan Ellison";
  secondary folders use representative real fields). (4) **Contacts dictionary regrouped under GHL folders** via `ghlFolderOf`
  (AreaPage `contactDict`). (5) **Warnings removed** (Tags/Lines/Values before-plane notes; Contacts+Workflows via rebuild).
  (6) **Nav links removed**: "What we see" + "Concerns" (the sections still render in the scroll). (7) **Subtitles trimmed**
  (hero, overview-before plane-aware, all 5 `subBefore`). (8) **Marquee slowed** 70s→130s. `CurrentAutomation.tsx` +
  `current-automation.css` are now SUPERSEDED/dead (left in place). tsc + build clean, no console errors; live bundle ==
  local build (`index-CL6u--hV.js`). **Proposed untouched** (DOM-verified: no cam/crx on `after`; InfinityBoard + all 5 `subAfter` intact).
- **▶ Current-state v3 SHIPPED (2026-11-06, `8962ee2`, PUSHED + DEPLOYED):** feedback on v2.
  (1) **Workflows Full screen = draggable ReactFlow graph** — NEW `AutomationFlowBoard.tsx` + `automation-flow-board.css`
  (added dep **`@xyflow/react`** 12.12.1): a GoHighLevel hub wired to all 15 folder nodes; click a folder to fan out its
  automations as connected nodes; drag any node, pan, scroll-zoom, Controls + MiniMap, paper theme. Replaces the old
  `CurrentAutomationMap mode="full"` overlay as the full-screen launcher (AreaPage).
  (2) **Inline workflow map decluttered** — `CurrentAutomationMap` is now inline-only: removed the zoom controls + pan/canvas
  transform (normal-flow, responsive folder grid); still a clean folder → automation → step drill; "Full screen" is the CTA.
  (3) **Contact panel squash FIXED** — `.crx-fold { flex: none }` (the flex column was shrinking collapsed folders into hairlines);
  removed the `.crx-foot` "Created by…" line.
  tsc + build clean (ReactFlow adds ~weight → one chunk-size warning, acceptable). **Proposed untouched** (DOM-verified:
  `plane=after` still InfinityBoard inline, no cam/crx/afb, `subAfter` intact).
- **▶ Polish SHIPPED (2026-11-06, `968882c` + `a778e6d`, PUSHED + DEPLOYED):** (a) **Proposed below-fold = pure white** —
  `rhythm.css` after-plane grid no longer forced on every section; it follows the per-section rhythm, so hero/fold stay white
  (hero fades into white) and the blue grid appears only on the data sections (#values/#tags/#lines). (b) **Contact panel loads
  all folders collapsed** — `ContactRecordGHL` `OPEN_BY_DEFAULT` now empty (viewer expands manually). Verified in-browser; paper untouched.
- **▶ Empty-dashboard SHIPPED (2026-11-06, `f3c987e`, PUSHED + DEPLOYED):** added the client's empty GoHighLevel dashboard to
  RealityCheck ("What we see today"), above the 4 panels. NEW `EmptyDashboard.tsx` + `empty-dashboard.css` — a faithful static port
  of Tumai's Figma Make export (`~/Downloads/Finovate Empty Dashboard.zip`), SCOPED under `.edash` so its generic class names
  (.card/.main/.sidebar/.search/.nav) don't collide (transform: `scratchpad/scope_css.py`). Framed as a browser "screenshot"
  (chrome `app.innovaladvisory.com.au · Dashboard`) reading all zeros; responsive scale via ResizeObserver (design width 1180);
  hand-drawn red "no data available" arrow (Caveat font). Current plane only (RealityCheck gated to before). tsc + build clean.
  NOTE: sizeable add (~1k lines scoped CSS) → could lazy-load later.
- **▶ Empty-board REFINED (2026-11-06, `13cc631`, PUSHED + DEPLOYED):** board is now a **16:9** rectangle (`.rc-board`
  aspect-ratio viewport, top-anchored, scaled to width) floating in its own space; sidebar recoloured to one clean **navy** (was
  reading brown); the red pointer moved **outside the board** to the right side ("No data available due to ecosystem set up.",
  drops below on narrow screens); more spacing — folders→"What we see today" header (`.reality` top 54→104), below the board
  (`.rc-board-outer` margin), and section rhythm (`.area-section` 60→84, `.concerns` 40→80, both planes).
- **▶ Concerns + Leah + workflow-map rework SHIPPED (2026-11-06, `13da1e7`, PUSHED + DEPLOYED):**
  (1) **"Our biggest concerns" → 12 flags** (`BiggestConcerns.tsx`): added forms-run-on-WordPress-not-GHL, client-history-typed-by-hand-
  into-Notes, 15,814-contacts-smart-lists-that-don't-make-sense, tags-point-to-a-webinar-funnel-with-no-build; softened the unverified
  "tag spelling stops the journey" → "44 ad-hoc tags with no tagging system" (same softening in RealityCheck's Automation panel, since
  workflow triggers were never captured). (2) **Empty dashboard** (`EmptyDashboard.tsx` / `empty-dashboard.css`): "Good morning, Leah"
  (avatar LR); sidebar locked navy in every state incl. hover (`!important`); red pointer redrawn as one clean single curved arrow.
  (3) **Full-screen workflow map** (`AutomationFlowBoard.tsx` / `automation-flow-board.css`): rebuilt on **dagre** (added dep
  **`@dagrejs/dagre`**) — **Expand all / Collapse all**, the whole tree (hub → folders → automations → steps) auto-laid-out LR, drill
  any automation to its numbered arrow-connected steps + definition. Current plane only; tsc + build clean.
- **▶ Proposed State SHIPPED so far (2026-11-06, PUSHED + DEPLOYED):** Phase-1 parity — "What we see tomorrow" (real
  `ProposedBoard` pipeline dashboard scoped `.pdash` + green "Real-time data for business decisions" pointer, `FutureDashboard`),
  "Our impact solutions" (green), Contacts + Workflows parity (same engines as Current, themed blue). Then the **seven-pipeline
  spine content update** (this change): tomorrow's 4 panels → source-of-truth / governed contact model / automation folders mirror
  the 7 pipelines + 99·Other / "Seven purpose-built pipelines" 7-seg bar; solutions → the approved **11-row** table
  (`ImpactSolutions.tsx`, chevron detail on rows 2/4/9; two-track + WF-01→07 rows removed; count derived).
- **▶ Architecture source of truth:** the 6-Nov conversation handoff lives (read-only) at `~/Documents/ChatGPT/Finovate/context/` —
  `CLAUDE-CODE-HANDOFF.md`, `ECOSYSTEM-DECISIONS.md`, `PROPOSED-STATE-SPINE.md`, `PROPOSED-OPPORTUNITY-SPINE.md`,
  `IMPACT-SOLUTIONS-UPDATE.md`. Seven pipelines = 0 Lead Gen & Qualify · 1 Referrals · 2 Sales · 3 Application · 4 Settlements ·
  5 Client Care & Advocacy · 6 Reactivation (+99 Other for automations). Two forms (Finance Enquiry / Finance Application) feed one
  opportunity. Opportunity: Purpose · Asset Purchase · Employment & Income · Assets & Liabilities · Expenses. Contact: Contact ·
  Referrer · Engagement Score · Reviews · General Info · Additional Info. GHL = source of truth; apps lodged via Ambition.
  **(8 Nov update — Opportunity spine is now the 8 APPROVED headers: Purpose · Asset Purchase · Applicants · Employment &
  Income · Expenses · Assets · Liabilities · Deal & Status = 82 fields; financial data is an Opportunity-level snapshot.)**
- **▶ Next step (await Tumai):** bring in the real proposed DATA — iterate the ProposedBoard dashboard; detailed pipeline stages,
  fields and opportunity/contact detail per the approved spine. Spine/forms/opportunity NAMES are decided; stages/mappings remain open.
- **Don't:** push/deploy without Tumai's OK; **change the CURRENT/`before` plane** (now the frozen approved baseline); edit the
  frozen verification dossier or the `~/Documents/ChatGPT/Finovate/` context files; touch `../audit-finovate/`.
- **▶ Proposed Contacts six-section redesign (2026-11-06):** "Your Contact Fields" reworked to the approved six-section contact model
  (Contact · Referrer · Engagement Score · Reviews · General Info · Additional Info; application data stays on the opportunity).
  Preview panel = clean record via parametrised `ContactRecordGHL(PROPOSED_CONTACT_RECORD)` (placeholder photo + 6 collapsed folders);
  dictionary = new `ContactDictionary` (6 expandable yellow sections + field definitions, `src/data/proposedContact.ts`). Contacts
  `subAfter`/`eyebrow` updated off the two-track framing. Current plane untouched.
- **▶ Proposed Deal Pipelines seven-spine (2026-11-06):** "Your Deal Pipelines" rebuilt to the seven-pipeline spine as the selector
  tabs, each with a PROPOSED stage design (`src/data/proposedPipelines.ts`) + a floating green scribble arrow (`.lpv-note`).
  Grounded per source: Referrals = Leah's blueprint; Reactivation = current pipeline verbatim; Lead Gen/Sales = reference screenshots
  (Sales re-engineered) + webinar play; Client Care = reference; Application/Settlements = current-state + asset-finance knowledge.
  `LinesPreview` normalised (before = live library pipelines, after = PROPOSED_PIPELINES). Stages are proposed — Tumai finalises;
  a finance-customer stages doc can refine Application/Settlements.
- **▶ Proposed custom-field + tag ecosystems (2026-11-06):** Custom Fields → `proposedCustomFields.ts` (98 fields: Contact 6-section,
  Opportunity 5-spine + Deal & Status, Referrer, Seller; CustomFieldsPreview after rebuilt). Tags → `proposedTags.ts` (44 canonical
  tags, 9 clusters, deduped from the 64 soup; TagsPreview after regrouped). Dictionaries + nav.ts copy wired. Pipelines scribble deleted.
- **▶ Your Forms now embeds the LIVE interactive forms (2026-11-06):** the six "Your Forms" cards (Proposed plane) open a modal that
  **iframes the REAL finovate-forms app** — built with `--base=/forms/` and **vendored into `public/forms/`** (ships with THIS deploy;
  no second app, no second URL), deep-linked `/forms/index.html?form=<key>&embed=1`. Keys match 1:1 (enquiry / application / contact /
  broker-enquiry / broker-application / referral). `embed=1` drops that app's top bar + hero so only the form shows inside the modal;
  "Open full screen" opens it standalone. Only `YourForms.tsx` + `your-forms.css` changed here (+ new `public/forms/**`); **Current plane
  untouched** (YourForms is gated `plane==="after"`). vercel.json `rewrites` serve the static `/forms/*` files before the SPA fallback.
  **To refresh the forms:** in `../finovate-forms` run `npx vite build --base=/forms/`, then copy its `dist/` into `public/forms/`.
  tsc + prod build clean; verified in-browser both planes — the embedded form is genuinely interactive (steps + CL-01 conditional live).
- **▶ 8 NOV — owner decisions actioned (this session):** the 8 approved Opportunity headers (Purpose · Asset Purchase · Applicants
  · Employment & Income · Expenses · Assets · Liabilities · Deal & Status = 82 fields) were already in `proposedCustomFields.ts` —
  blessed the stale comment + reconciled `ImpactSolutions.tsx` row 4 (5→8 headers); verified live (Opportunity tab = 8 folders /
  82 fields), tsc/console clean, Current plane untouched. Ran a 6-agent application-ingestion **mini-audit** →
  `~/Documents/ChatGPT/Finovate/context/MINI-AUDIT-APPLICATION-INGESTION.md` (field→8-header register, 2nd-applicant GHL
  feasibility, 41-automation readiness, sandbox checks, §8 open owner questions). Financial snapshot lives on the Opportunity
  (objects retained *pending mapping*, not authoritative). **Build everything, activate progressively. Co-applicant ≠ referral.
  Pipelines NOT final** — no merge/renumber yet (Sales/Application merge awaits Jamie). NO opportunity fields added/removed
  (field changes are proposals). 8-Nov banner preserved. **Nothing pushed — await Tumai's OK.**
- **Last updated:** 2026-11-08 by Claude — 8-Nov owner decisions actioned: 8 Opportunity headers blessed in code +
  ImpactSolutions row 4 (5→8), verified live; application-ingestion mini-audit delivered to the context folder. tsc/console
  clean, Current plane untouched. **commit/push/deploy pending Tumai's OK.**
