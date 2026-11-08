> **Latest owner decisions — 8 November 2026:** Read [OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md). Eight Opportunity headers are now approved. Financial snapshots belong on the Opportunity. Build the entire agreed ecosystem, then activate automation progressively. Second-applicant invitations go directly to their own email/mobile supplied by applicant 1. Co-applicants are not referrals and earn no referral reward; payments are restricted to officially enrolled partners. Form/PDF feasibility remains to be verified. Earlier five-header and deferred-build instructions are superseded.

<!-- OWNER-UPDATE-2026-11-07 -->
> **Latest owner direction — 7 November 2026:** Read [OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md) and [asset-finance research](/Users/tumai-os/Documents/ChatGPT/Finovate/context/ASSET-FINANCE-APPLICATION-RESEARCH-2026-11-07.md) before acting on older instructions below. Jamie primarily moves stages; each person/partner has their own Contact and application details belong to the Opportunity. Existing custom objects are preserved pending mapping, not an approved mandatory target. The five-versus-eight Opportunity layout is reopened for form-led research. Joint-applicant PDF handling and launch timing remain open. Reconciliation, duplicate-trigger cleanup, temporary-tag exit rules, once-only checks and common referral intake are authorised. Use asset-finance terminology. This update takes precedence over conflicting older planning text; historical evidence remains unchanged.
<!-- END OWNER-UPDATE-2026-11-07 -->

# Progress

## 2026-11-08 (8 Nov owner decisions actioned + application-ingestion mini-audit)
Executed the 8 Nov owner decisions (`OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md`).
- **8 Opportunity headers blessed.** `proposedCustomFields.ts` already carried the exact 8 approved headers (82 fields), built
  ahead of sign-off; reconciled its stale "approved spine is 5 headers / awaits sign-off" comment to the 8-Nov approval + re-
  described Applicant/Application as retained-pending-mapping (NOT the authoritative financial store, owner §2).
- **`ImpactSolutions.tsx` row 4** chevron 5→8 headers. **Verified live** (Proposed plane: Opportunity tab = 8 folders / 82
  fields; chevron shows 8). `tsc` + console clean; Current/`before` plane untouched. NO opportunity fields added/removed.
- **Deliverable:** ran a 6-agent application-ingestion mini-audit (4 parallel reviews → reconcile → adversarial challenge; 0
  errors) → `~/Documents/ChatGPT/Finovate/context/MINI-AUDIT-APPLICATION-INGESTION.md` (field→8-header register, 2nd-applicant
  GHL feasibility, 41-automation readiness ladder, sandbox checks, open owner questions). Challenge corrected 7 claims (PDF
  *send* is sandbox-required not verified; Applicant object is NOT the authoritative store; Additional-Contacts needs live-GHL
  confirm). PDF *generate+save* confirmed via a live fetch of GHL article 155000008303.
- Codex's 8-Nov owner-direction banner (CLAUDE.md + 3 memory files + docs/proposed-state-automations.md) preserved; to be
  committed with this pass. **Nothing committed/pushed yet — await Tumai's OK** (push auto-deploys).

## 2026-11-07 (Owner decisions reconciled — audit completion pass)
Executed the 7 Nov owner decisions (OWNER-DECISIONS-AND-RECONCILIATION + ASSET-FINANCE-APPLICATION-RESEARCH).
- **Deliverable:** wrote `~/Documents/ChatGPT/Finovate/context/RECONCILIATION-REGISTER-2026-11-07.md` — the
  field→branch→destination matrix (all 6 intake routes, owner-facing Contact/Opportunity reframe), the
  conditional-logic/clearing table, the transition register (actor·event·stage·lookup·action), the
  temporary-tag add/read/remove lifecycle, the once-only register, the consent/permission split, the common
  referral intake, the audit **resolution register** (each U/B/C/D finding → status), the remaining owner
  decisions, and the 11 untested sandbox scenarios. Updates the 7 Nov audit; does not erase it.
- **Applied edits (proposed/`after` plane only):** asset-finance terminology (pipelines "Loan Docs
  Issued"→"Finance Docs Issued", "Loan Nearing End"→"Finance Nearing End"; workflow step + note); explicit
  **once-guard** on the dual-triggered Credit Guide (NCCP); **referral joiner** routed through the common
  New-enquiry-capture intake (dedupe + Deal reference + partner attribution, no inferred marketing consent);
  `docs/proposed-state-automations.md` drift fixed (DOB-reformat field trigger, Client Care "General /
  Active Clients") + rev-3 changelog + terminology line.
- **Preserved** all Codex/owner uncommitted edits in both repos (dict `9229435`, forms `0d46f7b`). No live
  CRM change. tsc + build verified. **Not committed/pushed** (awaiting Tumai's OK).
- **Flagged, not changed** (owner decisions): object model, 5-vs-8 Opportunity layout, create-vs-move
  topology, joint-applicant/PDF, single partner-record home, expenses/HEM home, launch timing — register §10.

## 2026-11-06 (Proposed custom-field + tag ecosystems; scribble deleted)
- **Pipelines scribble**: deleted (JSX + `.pl-*` css removed) per Tumai.
- **Custom Fields** (`proposedCustomFields.ts`): governed ecosystem — 98 fields in 4 objects: Contact (6 sections), Opportunity
  (the 5 approved spine sections Purpose · Asset Purchase · Employment & Income · Assets & Liabilities · Expenses + Deal & Status),
  Referrer, Seller. Consolidates the current 63 Applicant + 98 Application (modelled twice) into one deal spine. CustomFieldsPreview
  (after) rebuilt to render objects→sections with types; values dictionary fed PROPOSED_CUSTOM_FIELD_ITEMS. Types are a proposed design.
- **Tags** (`proposedTags.ts`): governed, deduplicated taxonomy — 44 canonical tags in 9 clusters (source · lifecycle · deal ·
  partner · asset · product · automation flow · consent · webinar). Collapses the 64-tag soup: unsubcribed/unsubscribed → one,
  the email/sms 1st/2nd/3rd attempt sets → flow-review-requested / flow-referral-sequence, new lead variants → lead-new. TagsPreview
  (after) regrouped to these clusters (match by category, hint = tag note, "N new" pill removed); tags dictionary fed PROPOSED_TAGS.
- nav.ts values/tags subAfter + eyebrow moved off the two-track / "20 new tags" framing. Current plane untouched (soup + library
  objects unchanged). tsc + build clean; both planes verified in-browser. Proposed — Tumai finalises exact fields/tags/routing.

## 2026-11-06 (Contacts dict reverted to fq drawer + pipelines scribble moved to the gutter)
- **Contacts dictionary**: reverted the six-section accordion (ContactDictionary, now deleted with its css) back to the standard
  `DictionaryDrawer` (fq card-index) used everywhere else, so it matches the page theme + the preview height (`--panel-h`, both 665px).
  Fed it `PROPOSED_CONTACT_DICT_ITEMS` (proposedContact.ts) — the six-section fields as fq cards: section = coloured subject tab,
  definition = card note. Search + drawer-front "Dictionary · Contact fields" as normal.
- **Pipelines scribble**: moved OFF the preview card into the right gutter (new full-width `.pl-outer`; `.pl-scribble` absolute
  right:16/top:92, points LEFT at the tabs). Only shows ≥1820px (where the 1560px max-width card leaves gutter room); hidden below
  to avoid ever overlapping the board. Verified at 1880: scribble.left 1699 > card.right 1673 (off-card); board clean.

## 2026-11-06 ("New" stickers removed site-wide)
Tumai: remove all "New" stickers, never add them again. Removed every live render (AreaPage +N-new pill; DictionaryDrawer fq-new +
"N new" count; ContactDictionary section pill; LinesPreview tab pill; CustomFieldsPreview 3 pills; TagsPreview "N new" count). Added
`src/styles/hide-new-stickers.css` — a defensive kill-switch (`display:none !important`) on every "New" badge class (pill-new,
lpv-newpill, fq-new, chip--new, vpv-badge, dict-count-new, cfp-folder-new, cfp-field-pill, cdx-sec-pill), imported last in main.tsx,
so none can ever reappear (covers the old `variations/` too). Verified both planes: 0 sticker elements. Policy: do not add "New" badges.

## 2026-11-06 (Proposed State — seven-pipeline Deal Pipelines)
Rebuilt the Proposed "Your Deal Pipelines" preview to the seven-pipeline spine as the selector tabs, each with a proposed stage
design, plus a floating green scribble arrow ("Numbered, organised & simplified…") pointing at the tabs.
- **New data** `src/data/proposedPipelines.ts`: 7 pipelines (0 Lead Gen & Qualify … 6 Reactivation), GHL-style numbered+emoji
  stages with colours. Grounded per source: **Referrals** from Leah's blueprint email (register→onboard→activate→refer→engage,
  surface brokers who haven't referred); **Reactivation** kept IDENTICAL to the current pipeline's stages; **Lead Gen** + **Sales**
  adapted from the reference screenshots (Sales re-engineered from calendar-booking statuses into a real funnel) + a webinar play
  (Webinar Registered/Attended under Lead Gen); **Client Care** = the reference advocacy engine; **Application** + **Settlements**
  from current-state + asset-finance process knowledge.
- `LinesPreview.tsx` normalised: before = library live pipelines; after = PROPOSED_PIPELINES (seven) + the `.lpv-note` scribble
  (preview-lines.css). nav.ts pipelines eyebrow/subAfter moved to the seven-pipeline spine.
- Verified both planes: after = 7 tabs with the designed stages + scribble; before = the 6 live pipelines, no scribble, unchanged.
  Stages are a PROPOSED design (Tumai finalises; a finance-customer stages doc can refine Application/Settlements). tsc + build clean.

## 2026-11-06 (Proposed State — Contacts six-section redesign)
Reworked the Proposed "Your Contact Fields" to the approved six-section contact model (Contact · Referrer · Engagement Score ·
Reviews · General Info · Additional Info), per Tumai's instruction. Application data deliberately kept off the contact (it lives
on the opportunity).
- **New data** `src/data/proposedContact.ts`: the six sections, each with curated fields + plain-English definitions + illustrative
  values (sample contact Jordan Ellison, avatar-3.jpg). Grounded in the real current fields, simplified; Tumai finalises detail.
- **Preview panel** (right): now the clean record — parametrised `ContactRecordGHL(record=PROPOSED_CONTACT_RECORD)` → placeholder
  photo + six collapsed section folders. Replaced the old interactive `cpv` accordion (ContactsPreview now just dispatches).
- **Dictionary** (left): new `ContactDictionary.tsx` + `contact-dictionary.css` — exactly six expandable YELLOW section cards
  (blue "New" pill), each opening to its fields + definitions. Replaced the flat fq card list for proposed contacts.
- Header consistency: contacts `subAfter` "two-track model / Relationship Type spine" → "Six governed sections…"; eyebrow
  "220 fields" → "6 sections" (two-track framing was removed from the approved architecture).
- Verified both planes: proposed shows photo + 6 collapsed folders (right) and 6 yellow expandable sections w/ defs (left); Current
  plane untouched (20-folder record + fq dict, "192 fields today"). tsc + build clean. Committed + pushed.

## 2026-11-06 (Proposed State — seven-pipeline spine content update)
Applied the 6-Nov conversation handoff (`~/Documents/ChatGPT/Finovate/context/`: CLAUDE-CODE-HANDOFF, ECOSYSTEM-DECISIONS,
PROPOSED-STATE-SPINE, PROPOSED-OPPORTUNITY-SPINE, IMPACT-SOLUTIONS-UPDATE) to the two Proposed sections:
- **"What we see tomorrow"** (`WhatWeSeeTomorrow.tsx`): dashboard kept; the four panels updated off the superseded architecture —
  Data model → GHL source-of-truth (apps via Ambition) / governed contact model / structured fields / custom values (dropped the
  two-track model + 28-fields/Relationship-Type-spine); Automation → "Orchestrated on one spine", folders mirror the 7 pipelines +
  99·Other, tag taxonomy (dropped WF-01→07); Pipelines → "Seven purpose-built pipelines" with a 7-segment blue bar + the numbered spine.
- **"Our impact solutions"** (`ImpactSolutions.tsx`): rebuilt to the approved **11-row** table (was 12). Merged Asset-Finance +
  deal-tracking into one "Every deal tracked across seven purpose-built pipelines" row; removed "two-track model" and "Seven governed
  workflows (WF-01→07)"; kept the webinar row (explicit exception). Added a collapsed **chevron** detail on rows 2 (the spine), 4
  (opportunity headers) and 9 (contact headers). Count derived from the list. Green treatment retained; H1 accent stays blue.
- CSS: `biggest-concerns.css` chevron/detail styles scoped to `.concerns--solutions`; pipelines panel uses inline blue-shade segments.
- Verified in-browser (both planes): 11 rows + working chevrons, panel copy correct, no horizontal overflow; Current plane untouched.
  tsc + build clean. **Commit + deploy pending Tumai's OK.**

## 2026-11-05 (polish rounds 7–8 + #3 + booking) — shipped + deployed
- **Round 7 (`bd2eb6f`):** below-fold plain backdrop (grid starts under Contact Fields); one hero gradual fade; Deal Pipelines
  rebuilt to GHL fidelity (RANDOM example names only, real profile photos per card from `~/Desktop/corporate-profiles 2 copy` →
  `public/img/avatars/`, no vertical scroll, auto left↔right scroll); automation macro map moved INLINE into the Workflows preview;
  CTA collapsed to a single "Book a build call" button. Verified both planes (tsc + fresh-tab DOM probes, console clean).
- **Round 8 (`b03d5c2`) — 7 polish fixes.** Change-sites located via a 7-agent read-only discovery workflow (`wf_74a354d4-8cb`,
  ~1.08M tokens), then implemented solo (files overlapped, so parallel edits weren't safe):
  (1) footer solid plane-aware fill (`.foot { background: var(--paper) }` → paper on Current, white on Proposed);
  (2) search focus-box removed site-wide (scoped global `:focus-visible` off text inputs + dropped the Values/Tags container rings);
  (3) automation board paper-themed on Current (`:root[data-plane="before"]` override; Proposed stays blue);
  (4) automation preview simplified (removed grey foot note, `+N new` badge on workflows, inline zoom panel — kept in full-screen);
  (5) removed every "Showing the … state" sub-line (`.hero-cue` + `.page-flag` → all 5 section heads);
  (6) Pipelines `+N new` badge + `.lpv-foot` meta line removed;
  (7) **hero bg bug FIXED** — rewrote the bg-spy from latch-on-enter (lowest DOM section won) to a visible-Set + top-most-section
  pick (direction-independent). Verified both planes incl. a scroll test: jump-to-top → `data-bg` "hero", fold → "plain".
- **#3 resolved + booking (`d7dfc92`):** Tumai chose **A** — the Current automation inline panel now renders the SAME paper macro
  map as Proposed (was the dot-tangle), honesty kept (Current retains its "N live · N groups" tally + the amber fragile-tags caveat);
  removed dead tangle code (`hashInt`/`WEB_PATHS`). CTA booking button repointed to
  `https://start.onestaaack.ai/widget/booking/1bXsWmjEyOigmMazr7HG`. Verified both planes (Current paper, Proposed blue, override
  doesn't leak), tsc + console clean.
- All pushed to `main` → Vercel auto-deploy (each verified READY); live at https://dictionary-finovate-v2.vercel.app.
- **Caveat:** the Browser pane was hidden all session, so verification was STRUCTURAL (DOM probes + tsc + console + a scroll test),
  not screenshots — the visual *feel* of the paper map + fades still wants an eyeball on the live URL.

## 2026-11-05 (later) — Polish batch v2 pushed + deployed
- 7-item batch (Pipelines rename · Current/Proposed switcher · dynamic headers · wider viewport · full-width Pipelines ·
  full-screen InfinityBoard + stacked dict · white/blue proposed theme incl. hero) committed **31bb855** + pushed to `main`.
- Vercel auto-deployed: prod deployment `dpl_vZsyFb4rtKstKy8UaL4FyKJh7Kb6` = SHA 31bb855, state READY. Production alias
  https://dictionary-finovate-v2.vercel.app returns 200 + serves the new bundle. `tsc` clean, console clean, both planes verified.

## 2026-11-05 — Shipped to GitHub + Vercel
- Created private repo **teamos-ai/dictionary-finovate-v2** (git init; fixed `.gitignore` so node_modules/dist/.tmp/.env/.vercel
  stay out — verified 66 files, ~3MB, no secrets; build green) and pushed `main`.
- Vercel: MCP `create_git_project` returned 403 (MCP token lacks create on Team OS), so used the CLI (authed as `onestaaack`).
  `vercel link` created project **dictionary-finovate-v2** under Team OS (`team_6IknKh98BNuuHsEllVXur0AI`) and auto-connected
  the GitHub repo (Vite detected); `vercel --prod` → READY. Live + public at **https://dictionary-finovate-v2.vercel.app**
  (clean alias 200; console clean; hero/nav render). Git-connected → pushes auto-deploy.
- Committed a `.gitignore` tidy to keep `.vercel/` + `.env.local` (Vercel OIDC token) out of the repo; pushed (exercised the loop).

## 2026-11-04 (night) — Rhythm/flow: background stage cross-fades + image transition bands (points 1, 6, 7)
- Background STAGE: fixed `.bg-stage` (solid tone, 750ms colour cross-fade) + `.bg-grid` (notebook grid, 750ms opacity
  fade, radial-masked). A bg-spy (IntersectionObserver, viewport-centre band) sets `data-bg` on <html> per section →
  CSS cross-fades: hero/contacts/workflows=paper, overview/values/lines=grid(paper-2), tags/cta=warm(paper-3). Removed
  the hard `.area-section + .area-section` border-top line + the per-section grid + section fills (`styles/rhythm.css`).
- Transition BAND between each data section (`components/SectionBand.tsx` + `styles/section-band.css`): a ruled
  "Next · <section>" eyebrow + 3 image cards as an expanding gallery (hover → flex-grow 5, others yield; images
  saturate 0.82 at rest → full colour + slow zoom on hover). 4 bands interleaved in App.tsx's AREAS.map (Fragment).
- Images: copied ds-finovate `gen-*` (team/documents/keys/cover-navy) + scrape (car/boat/comparison) → `public/img/`
  (~570KB). The client's own brand assets, framed as exhibits + muted so their navy/teal/coral sit with Atlas Blue.
- Verified (tsc clean, console clean): 4 bands / 12 cards, images load, data-bg tracks scroll (hero→paper→grid),
  grid opacity 0↔1, stage tone paper↔paper-2↔paper-3. **Completes all 7 points of the redesign brief.**

## 2026-11-04 (night) — Dictionary → tactile CARD-INDEX DRAWER (matches the FaqDrawer reference)
- Tumai supplied a tactile card-index "FaqDrawer" component and asked for the dictionary to look EXACTLY like it.
  Built `components/DictionaryDrawer.tsx` + `styles/drawer.css`: the reference's `.fq-*` aluminium drawer system
  (recessed tray, warm Geist-Mono index cards with staggered subject tabs, drawer front with label holder + cup pull),
  adapted to (a) load Geist Mono via Google Fonts (not the ~3MB embed), (b) fill our 640px panel and SCROLL the real
  220 fields, (c) carry a search slot, (d) map each field to a card (name on the edge, category on the tab; note +
  Area/Type + copyable merge tag + "Filed under …" on the ruled face), (e) show a "New" badge on proposed fields.
  Native `<details name>` → one card open at a time.
- Wired into AreaPage (left = DictionaryDrawer; dropped the pane-tab + ink-card). Rewrote container.css to just the
  rounded left shell + the right live-GHL-screen rules. Added Geist Mono + Instrument Sans to index.html Google Fonts.
- Verified (FRESH tab; tsc clean; console clean): before plane 192 cards; after plane 220 + 28 "New" badges; open
  card shows the full ruled face + merge-tag copy; exclusivity works; heights 640/640; Geist Mono rendering.
- Deliberate: the LEFT dictionary panel departs from the Atlas-Blue theme (grey tactile drawer) per Tumai's explicit
  "exactly like the example." Right panel unchanged (live GHL screen). Old Dictionary.tsx + variations.css `.dict-*`
  now unused (deletable).
- Vite gotcha (recurred): deleting ChromePicker.tsx mid-session wedged the dev server's HMR graph (stale
  SHOW_CHROME_PICKER 404 replaying on old tabs). A dev-server restart + a FRESH browser tab cleared it.

## 2026-11-04 (eve) — Polish pass (Tumai chose "polish first")
- **Lines proposed-first:** added `tabRank` in `LinesPreview.tsx` so the `after` tab bar leads with Broker Onboarding
  (active + fully visible) then Asset Finance, then the 6 live lines (stable sort keeps live order). Verified in browser:
  tab bar order correct, Broker active; re-read stage wiring from the DOM — accurate (01→partner-prospect/WF-01,
  03→WF-02, 04→partner-docs-outstanding/WF-03, 05→WF-04, 06→partner-approved/WF-05, 07→partner-engaged/WF-06/07, 08→partner-on-hold).
- **CTA video wired:** `CTA.tsx` is now a client component that HEAD-probes `${BASE_URL}walkthrough.mp4` on mount and
  renders `<video controls playsInline preload=metadata>` only when it's served as `video/*` (so Vite's dev index.html
  fallback for a missing file doesn't show a broken player). Placeholder is now **client-safe** — caption "Your 2-minute
  Finance OS build walkthrough." (dev instruction moved to a code comment) and the play glyph is a non-interactive `<span>`,
  not a dead button. Added `.video-el` CSS; removed the misleading hover-scale on the static glyph. Verified DOM state
  (placeholder present, no video-el, span) + visual.
- **Feel pass (make-interfaces-feel-better, quick mode):** audited all 5 preview CSS files — already clean (no
  `transition: all`, exact-property transitions, `:active` press states, tabular-nums throughout, Tags stagger guarded by
  `prefers-reduced-motion`). One consistency gap closed: the Contacts dropdown (`cpv-dd-btn` + `cpv-menu-item`) had hover
  but no `:active` press feedback its siblings all have → added `transform: translateY(1px)` (+ `transform` in the
  transition list). Re-verified the signature dropdown: opens with 4 options, selecting **Client** updates the value AND
  the record header chip.
- **`tsc --noEmit` clean. Console clean** (verified in a fresh 1440×900 tab across Lines/Tags/Contacts/CTA, both planes).
- Nothing committed/deployed (awaiting Tumai's OK). Drop `walkthrough.mp4` into `public/` and the CTA plays it, no code change.

## 2026-11-04 (eve) — Single-page + 5 interactive GHL panels (multi-agent build)
- Converted to a ONE-PAGE scroll: nav items are anchor jumps (`#contacts`…`#workflows`) with smooth scroll, a
  scrollspy active-highlight, sticky-nav offset (`scroll-margin`), and a deep-link mount-scroll (in `App.tsx`).
  `AreaPage` is now `<section id={area.key} className="page area-section">`.
- Wired the real **OS logo**: `public/os-logo-square.png` (nav + favicon) + `os-logo-rect.png` (footer), from
  `~/Desktop/Organise/OS Logo Icon` / `Finance OS Logo`.
- **Architect grid** threaded behind the overview + every area section (subtle 46px grid) + the notebook grid inside panels.
- Built the **5 interactive GHL preview panels** via a 5-agent workflow (`wf_fa53db7d-356`, 1.1M tokens), each its own
  component + `preview-<key>.css` (unique class prefix, tokens only, no hardcoded colour). Integrated via an
  `AreaPreview` dispatcher in `AreaPage` + 5 CSS imports in `main.tsx`:
  - **ContactsPreview** — GHL contact record (folder rail + rows), **interactive Relationship Type dropdown**
    (Prospect/Referrer Partner/Client/Other), Document-Checklist status chips; before = scattered free-text.
  - **ValuesPreview** — GHL custom-values table; 5 new links pinned + copyable, 59 review templates collapsed/retiring.
  - **TagsPreview** — before = tag soup (detects the real `unsubcribed`/`unsubscribed` typo); after = 6 governed groups, hover = what-it-drives.
  - **LinesPreview** — GHL kanban + pipeline tabs; after adds Broker Onboarding + Asset Finance, stages wired to tag+WF, sample cards.
  - **WorkflowsPreview** — before = 62-workflow tangle by 11 categories; after = WF-01→07 connected flow + click → Trigger/Action/Stop.
- Added `src/vite-env.d.ts` (fixes `import.meta.env` types). **`tsc --noEmit` clean. Console clean** (verified in a fresh tab).
- Verified in-browser both planes: hero recolour, jump-nav, deep-link, all 5 panels, the live dropdown.

### Minor polish left (optional)
- Lines (after): tab bar lists live pipelines first, so the active Broker-Onboarding tab starts scrolled off — consider proposed-first on after.
- `walkthrough.mp4` still a placeholder in the CTA. Nothing committed/deployed (needs Tumai's OK).

## 2026-11-04 (pm) — v2 rebuild: the "Survey" website (Furrow × Finance OS)
Tumai picked Split Ledger, then redefined it (see `build-spec.md`): one centred, website-style, multi-page
audit with the Furrow cartographic theme recoloured to Atlas Blue. Research workflow (4 agents, 819k tokens)
read the recommendation / db-finovate / finance-os-design-system / Furrow repos → reports in `scratchpad/research/`.
**Built & verified the FOUNDATION:**
- `styles/tokens.css` — "Survey" theme: warm paper substrate, Atlas-Blue plane-flip (`[data-plane]`, default before),
  Spline Sans + Anonymous Pro, 8px radius cap, no-ribbons, notebook grid, shadows + ink-ring.
- `map/contourMap.ts` — ported Furrow map engine (marching-squares contours + value labels + grain + vignette +
  the vector-re-render **loupe**), recolourable grey↔blue, `@ts-nocheck` (hand-rolled canvas math).
- Shell: `nav.ts` (5 areas), `components/PlaneToggle` (the magic button, sliding knob), `components/Hero`
  (contour canvas + loupe, centred text), `components/Overview` (5 area cards; Lines shows pipeline count 6→8),
  `pages/AreaPage` (centred header + 50/50 split: `Dictionary` + preview), `components/CTA` (video slot +
  next-step actions), rewrote `App.tsx` (sticky centred neatline nav, hash routes `#/` + 5 areas, logo top-right,
  sweep flourish). Overwrote `shell.css` + `variations.css` (dict + boards restyled). Extended `Icon` (play/calendar/etc).
- Fixed: Dictionary `key` now unique (`id#i`) — library.json has duplicate ids. contourMap hides cursor on the
  canvas only (not over hero buttons).
**Verified in browser (:5297):** home grey↔blue (contour map recolours, counts 646→723, loupe tracks + magnifies),
Contacts (desktop 50/50 split + narrow stack), Tags (before warning + tag soup), Lines (6 live pipelines), CTA band.
**Console clean** (confirmed in a fresh tab; the 108 stale warnings were a buffer of the retired SplitLedger).

### Not done yet (next phase) — the RICH interactive GHL preview panels
The 5 pages currently show the **generic** `ObjectBoard` as the preview. Still to build (the crown jewels, per brief
#3/#11): Contacts GHL record + interactive `Relationship Type` dropdown · Custom Values table · creative tag
taxonomy (5 groups) · pipeline **kanban** (like the GHL screenshots) · the **workflow map** (WF-01→07). Plus wiring
`walkthrough.mp4`, polish, optional imagery. Nothing committed/deployed (needs Tumai's OK).

## 2026-11-04 (am) — Three variations built & verified (superseded by the rebuild above)
- Scaffolded project (System Pilot memory + Constitution + Data Schema). Reused the real 723-entry
  `library.json` from `../audit-finovate/dictionary` + the proven Vite config (single clean tsconfig).
- Built shared foundation: before/after token engine (`[data-plane]`), top bar + master toggle +
  persistent object nav + layout switcher, derived ecosystem model (`src/ecosystem.ts`),
  `Icon` + `Dictionary` (searchable, click-to-reveal) + `boards` (tag cloud / pipeline flow / field groups / entities).
- Built all three variations: **A Split Ledger**, **B System Map**, **C Audit Scorecard**. One app,
  hash routes (`#/split` `#/map` `#/scorecard`), one Vercel-ready build.
- Ran on :5297. Verified in browser: Vite clean, **console clean (no errors)**. Captured before+after
  for A & B, after for C, plus a mobile check (map falls back to a stacked zone list; no horizontal overflow).

## Bugs hit & fixed during verify
- npm gated esbuild's postinstall → ran `node_modules/esbuild/install.js`; esbuild 0.21.5 OK.
- `preview_start name:finovate-ecosystem` failed — the project-level `.claude/launch.json` is NOT read;
  previews read the **shared** `/1-projects/.claude/launch.json`. Added the config there (the ":5278
  shared-launch.json" gotcha from memory).
- System Map nodes sat half-offset & the right node clipped: **framer-motion's inline transform (scale)
  overrode the CSS `translate(-50%,-50%)` centering.** Fixed by composing centering into the motion
  transform (`style x/y:"-50%"`) + wrapping nodes/edges in an inset `.map-plot`. Verified all nodes fit
  via `getBoundingClientRect`.

## Not done (by design — this phase)
- Full real-data depth into the chosen winner (built AFTER Tumai picks).
- No commit / push / Vercel deploy yet (needs Tumai's go).
