> **Latest partner decisions:** Read [confirmed partner decisions](/Users/tumai-os/Documents/ChatGPT/Finovate/context/PARTNER-DECISIONS-2026-11-08.md). Leah’s eight stages approved, with human review involving Leah/Jamie; referral form first, portal later; Queensland business days; first-referral nurture after two weeks with exit on first referral. Nurture duration confirmed as six months; stop earlier on first referral. Commission terms and welcome assets remain with Finovate.

> **Partner blueprint plan — 8 November 2026:** [Claude execution plan](/Users/tumai-os/Documents/ChatGPT/Finovate/context/CLAUDE-PARTNER-BLUEPRINT-IMPLEMENTATION-PLAN-2026-11-08.md) covers Leah’s complete blueprint plus the owner’s partner intake, human approval, Contact fields, tags, dynamic Smart Lists, deal attribution/commission tracking and current missing-item reminders. Plan prepared for owner review and subsequent Claude kickoff; no implementation or activation is claimed.

> **Pipeline discussion note — 8 November 2026:** Sales and Application may be combined and shortened after Jamie reviews his actual customer journey. Existing stages are the expanded reference option, not final operating requirements. No merge or renumbering is approved yet. Application timing, cross-pipeline card movement and joint-applicant lodgement readiness await the client conversation. See [latest owner handoff](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md).

> **Latest owner decisions — 8 November 2026:** Read [OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-FORM-AUDIT-2026-11-08.md). Eight Opportunity headers are now approved. Financial snapshots belong on the Opportunity. Build the entire agreed ecosystem, then activate automation progressively. Second-applicant invitations go directly to their own email/mobile supplied by applicant 1. Co-applicants are not referrals and earn no referral reward; payments are restricted to officially enrolled partners. Form/PDF feasibility remains to be verified. Earlier five-header and deferred-build instructions are superseded.

<!-- OWNER-UPDATE-2026-11-07 -->
> **Latest owner direction — 7 November 2026:** Read [OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md](/Users/tumai-os/Documents/ChatGPT/Finovate/context/OWNER-DECISIONS-AND-RECONCILIATION-2026-11-07.md) and [asset-finance research](/Users/tumai-os/Documents/ChatGPT/Finovate/context/ASSET-FINANCE-APPLICATION-RESEARCH-2026-11-07.md) before acting on older instructions below. Jamie primarily moves stages; each person/partner has their own Contact and application details belong to the Opportunity. Existing custom objects are preserved pending mapping, not an approved mandatory target. The five-versus-eight Opportunity layout is reopened for form-led research. Joint-applicant PDF handling and launch timing remain open. Reconciliation, duplicate-trigger cleanup, temporary-tag exit rules, once-only checks and common referral intake are authorised. Use asset-finance terminology. This update takes precedence over conflicting older planning text; historical evidence remains unchanged.
<!-- END OWNER-UPDATE-2026-11-07 -->

# Next Actions (read first to resume)

**▶ 8 NOV — OWNER DECISIONS ACTIONED + MINI-AUDIT DELIVERED (this session):** 8 Opportunity headers approved → blessed in
`proposedCustomFields.ts` (already had them, 82 fields) + `ImpactSolutions.tsx` row 4 chevron 5→8; verified live, tsc/console
clean, Current plane untouched. Delivered `~/Documents/ChatGPT/Finovate/context/MINI-AUDIT-APPLICATION-INGESTION.md` (field→8-
header register, 2nd-applicant feasibility, 41-automation readiness, sandbox checks, §8 open owner questions). **Next:** (a)
commit+push this pass + the 8-Nov banner on Tumai's OK (push auto-deploys); (b) Tumai resolves the §8 open owner questions
(per-applicant financials on Opportunity vs linked object; household-vs-per-applicant expenses + HEM home; 3rd-applicant /
guarantor / director model; PDF save+send recipient; the Sales/Application pipeline-merge that gates transition automations +
folder numbering); (c) field-level recommendations in the mini-audit are proposals — apply only on his sign-off. Do NOT
merge/renumber pipelines; do NOT change the Current/`before` plane.

**State:** Round 8 polish + #3 resolution + booking link are BUILT + tsc-clean + **fresh-tab verified both planes (clean
console)** + **PUSHED + DEPLOYED** — latest **`d7dfc92`**, live at **https://dictionary-finovate-v2.vercel.app**. `npm run dev` → :5297.

**▶ 7 NOV — OWNER DECISIONS RECONCILED (proposed-state audit completion pass, this session):** executed the 7 Nov owner
decisions. Wrote `~/Documents/ChatGPT/Finovate/context/RECONCILIATION-REGISTER-2026-11-07.md` (field→destination matrix for all
6 forms, transition register, tag lifecycle, once-only + consent + referral reconciliation, audit resolution register, open
decisions, 11 sandbox scenarios). Applied authorised edits to the `after` plane only: asset-finance terminology, Credit-Guide
once-guard, referral joiner → common intake, and `docs/proposed-state-automations.md` drift fixes + rev-3 changelog. Codex's
uncommitted edits preserved; tsc + build clean; **not committed/pushed** (awaiting Tumai's OK). **Still open (owner):** object
model, 5-vs-8 Opportunity layout, create-vs-move topology, joint-applicant/PDF, partner-record home, expenses/HEM home, launch
timing — register §10.

**▶ NEXT FOCUS — validate the CURRENT-STATE data before it's finalised in the audit (Tumai, 2026-11-05):** the UI/design is
shipped + stable; the open work is now DATA accuracy, not layout. Two inputs are coming first: (1) **Tumai is being interviewed
by Codex** to answer some key questions; (2) **an AI agent will go back through the live GHL CRM** to verify the current-state
setup is actually configured correctly. **We hold both results, then reconcile them into the audit's current-state data**
(`public/library.json` + the preview panels). **Do NOT finalise/trust the current-state numbers or content until that CRM
verification lands.** Single next step: wait for the Codex answers + the CRM-agent findings, then update the current-state data.

**#3 RESOLVED — Tumai chose A (`d7dfc92`):** Current automation inline panel now shows the SAME paper macro map as Proposed
(WorkflowsPreview `plane==="before"` → `<InfinityBoard mode="inline" />`); paper (Current) vs blue (Proposed). Honesty kept per
his "keep the current state audit true and somewhat honest": Current still carries its "Current workflows · N live · N groups"
tally + the amber "fragile tag names — a typo stops the journey" caveat (map = journey STRUCTURE, not a claim it's automated
today). Dead tangle code (`hashInt`/`WEB_PATHS`) removed; `.wpv-tangle*` CSS now orphaned (left, harmless).
**Booking button** → https://start.onestaaack.ai/widget/booking/1bXsWmjEyOigmMazr7HG (was `.../bookings/lets-chat-os`).

**Round 8 (2026-11-05) — done (`b03d5c2`):** Tumai's polish pass, verified both planes.
(1) **Footer** solid plane-aware fill — `.foot { background: var(--paper) }` (shell.css) → paper-brown on Current, white on
Proposed; no grid/warm bleed (strip was transparent over the fixed bg-stage). (2) **Search focus box gone** — scoped global
`:focus-visible` off text inputs (`:not(input):not(textarea)`, tokens.css) + removed the Values/Tags `:focus-within` box-shadow
rings; buttons/links keep their ring. (3) **Automation paper theming** — `:root[data-plane="before"]` override in
infinity-board.css paper-themes the macro map + full-screen board on Current (were always white/blue); Proposed stays blue.
(4) **Automation preview simplified** — removed `.wpv-after-foot` grey note, the `+N new` badge (workflows), and the zoom-%
panel from the INLINE board (`.ib-zoom` gated to `mode==="overlay"`; full-screen keeps it; scroll-zoom + `.ib-hint` kept).
(5) **Status sub-lines removed** — `.hero-cue` (Hero.tsx) + `.page-flag` (AreaPage.tsx → all 5 section heads). (6) **Pipelines**
— removed the `+N new` badge (`!isPipeline`) + `.lpv-foot` meta line. (7) **Hero bg bug FIXED** — rewrote App.tsx bg-spy from
latch-on-enter (lowest DOM section won) to a visible-Set + top-most-section pick (direction-independent); verified jump-to-top →
"hero", fold → "plain", grid only on #values/#tags/#lines.

**Round 7 (2026-11-05) — done (`bd2eb6f`):**

**Round 7 (2026-11-05) — done (`bd2eb6f`):** Tumai's final layout pass.
(1) **Below the fold = one plain backdrop** — Contact Fields + "Your CRM, as it runs today" on a single plain colour (paper
on Current / white on Proposed) all the way down; the **grid starts BELOW** Contact Fields (`BG_MAP`: .overview + #contacts →
"plain"; #values onward → "grid"). (2) **Hero gradual fade** — one soft ~280px `.hero::after` gradient into the plain fold
(replaced the `.overview` gradient). (3) **Deal Pipelines = GHL-real** — RANDOM EXAMPLE names only (12-deal `POOL`, never real
data); **real profile photos** on every card (`public/img/avatars/avatar-{1-9}.jpg`, name-hash assigned, never blank); **no
vscroll** (`overflow-y:hidden`, counts capped); **auto h-scroll** slow left↔right ping-pong, pauses on hover (raf loop). (4)
**Automations = inline macro map** — `InfinityBoard mode="inline"` INSIDE the Workflows preview (7 nodes WF-01→07, white/blue
blueprint, no banner colours); Full screen → detail board. `FLOW` moved into `InfinityBoard.tsx` (circular-import fix). (5)
**Next step = ONE button** — CTA → "Book a build call" → https://start.onestaaack.ai/widget/bookings/lets-chat-os.
**Verified:** tsc clean; fresh-tab DOM probes both planes + clean console (fake names, photos never blank, no vscroll, 534px
hscroll room, 8 coloured stage headers on Proposed, inline board 7 nodes, single CTA → booking URL). Deploy READY.

**APPROACH LOCKED:** Tumai — "stay on the same setup." `data-plane` stays; deepen per-state contrast via design, no re-plumb.
**Still owed:** a visible-pane eyeball of round 7 on the live URL (pane was hidden → DOM-verified, not screenshot); plus the
brand images for the overview glass folders when Tumai sends them.

**Round 6 (2026-11-05) — done:** (1) hero→white **fold fade** (`.overview` gradient, rhythm.css). (2) **3-stage folder clicks**
— open (fan files) → 2nd click navigates (GlassFolder `onActivate` + Overview `jump`). (3) **dictionary white/blue** (`--tui-*`
recolour in drawer.css; index cards stay warm `--fq-paper`). (4) **website images** — 12 from `~/Desktop/scrape-finovate/assets`
→ `public/img/customers/scrape-*.jpg`, interleaved in CustomerMarquee. (5) **all expandable sections collapsed by default**
(tags/contacts/custom-fields/workflows). (6) **Deal Pipelines = exact GHL kanban** (`LinesPreview` rebuilt): coloured stage
headers (stage.color tint + emoji + "N opportunities · AU$total"); cards = Business name / Source / **Loan type** / Value (AU$)
+ **owner avatar** (initials circle) + GHL action-icon row (phone/chat/tag●/notes●/task/calendar). Placeholder deal `POOL` —
data swaps later, **layout LOCKED**. New icons: phone, chat, task.

**Round 4 (2026-11-05) — done:** (1) **CustomerMarquee** left→right brand-photo scroller (9 imgs in `public/img/customers/`;
**Finovate 7.png was missing from Downloads**) replacing the SectionBand galleries in App.tsx. (2) **Contacts = GHL
contact-details accordion** (`.cpv-fold*`, masthead + All-fields/DND/Actions tabs + search; live Relationship Type dropdown
kept). (3) **Workflows = ONE container** — inline Trigger/Action/Stop on click (side `.wpv-detail` aside removed); full board
behind Full screen; workflow bg plain WHITE both states. (4) **Tags** — GHL tag icon on every pill. (5) **Wasted bottom space
fixed** — dropped `max-height:560px` caps (→ 100%), right-sized `--panel-h` (70vh) + solo/stack (82vh, flex:none), workflow
rail `justify-content:space-between`. (6) softer blue grid.

**OWED / NEXT:**
- ✅ **Custom Fields (#2) DONE** (`1170421`) — built with the data we have (Tumai's call): GHL object tabs (All / Contact /
  Applicant / Application / Seller / Referrer / Broker) + a folder-grouped field list (name · type · key); before/after lives on
  the Contact tab (192→220, +28 new). `CustomFieldsPreview.tsx` + `preview-fields.css`; area `objectKey` → `custom_object`.
  No opportunity/company field data was captured in the audit — add from GHL later if wanted.
- **Visual pass** on all round-4/5 rebuilds (pane was hidden → structural + tsc only). Eyeball both planes on the live URL.
- **Deeper soft-blue** per-component polish on the proposed plane (grid softened; surfaces already white/blue from round 3).
- Tumai is also sending brand images/gradients for the overview GLASS FOLDERS (round 3) — swap in when they arrive.

**Round 3 (2026-11-05) — all 4 done in code:**
1. ✅ Removed EVERY coloured LEFT-ACCENT banner (preview-contacts/values `inset 2–3px 0 0` bars + preview-tags `border-left`).
   **Rule: never use a left-accent bar again** — global memory `no-left-accent-banner`. State now = tinted bg / full border / shadow.
2. ✅ Dictionary category tabs = full COLOUR system (`hueFor()` in `DictionaryDrawer.tsx`, `.fq-tab` coloured chip in
   `drawer.css`) showing the FULL category name — dropped the 180px + ellipsis cut-off; stations now 0.03/0.24/0.46.
3. ✅ Previews bigger (`--panel-h` → `clamp(560px,80vh,900px)`; solo/stack previews `clamp(620px,86vh,1040px)` + `flex:none`);
   Workflows area PLAIN WHITE, no grid (BG_MAP `#workflows`→`"plain"`; rhythm.css plain + after-plane rules reordered so the
   proposed-plane white wins the specificity tie, workflow grid stays off via the 0,4,0 rule).
4. ✅ Overview = 5 on-brand GLASS FOLDERS (`GlassFolder.tsx` — Tumai's component, art engine intact; `BRAND_AFTER` Atlas-Blue
   recipes + tired `GREY` for before; files = real section items; width measured 5-across; `key={a.key+plane}` → recolour +
   re-assemble on plane switch). `.overview-folders` flex row in shell.css.

**OWED:** a visible-pane visual pass on BOTH planes (white/blue + plain-white-workflow backgrounds, folder + tag look);
folder VARIATIONS to run past Tumai; he's sending brand images/gradients to drop into the folders (swap into GlassFolder
`image=` or the recipes when they arrive).

**Polish batch v2 (2026-11-05) — all done:**
1. ✅ "Lines" → "Pipelines" everywhere (nav label, copy, previews). Nav/anchor KEY stays `lines`.
2. ✅ Switcher labels → "Current State" / "Proposed State" (`PlaneToggle.tsx`).
3. ✅ Dynamic header: hero `Your Current Ecosystem` / `The Proposed Ecosystem` (`Hero.tsx`); overview title
   `Your CRM, as it runs today.` / `…rebuilt in five layers.` (`Overview.tsx`). Old "Your whole CRM — today, and rebuilt." gone.
4. ✅ Viewport: `--maxw` 1240→**1560** (`tokens.css`), nav-in uses it, nav logo 38px ≈ switcher 39px; split widened; dictionary
   field names sit on one line.
5. ✅ Pipelines = **full-width preview, NO dictionary** (`.solo` branch in `AreaPage.tsx`; CSS in `shell.css`/`container.css`).
6. ✅ Workflows = **full-width preview + "Full screen" launcher → `InfinityBoard.tsx`** (pan/zoom, flow selector, click-to-expand
   nodes, pipeline-stage lane, blueprint theme; `FLOW` + `FlowNode` now EXPORTED from `WorkflowsPreview.tsx`) + dictionary
   **stacked full-width below** (`.stack`/`.stack-dict`). CSS = `styles/infinity-board.css` (imported in `main.tsx`).
   STRUCTURE-first per Tumai: Broker Onboarding flow is real (WF-01→07); Asset Finance is an empty "soon" lane to map later.
7. ✅ Proposed State = **WHITE bg + BLUE grid** blueprint. `rhythm.css` after-plane overrides (`:root[data-plane="after"] .bg-stage/
   .bg-grid`) sit LAST to win the (0,3,0) tie with the data-bg rules; `tokens.css` `:root[data-plane="after"]` cools the paper
   surfaces to white/blue; `Hero.tsx` now passes `paper`/`paper2` to `setColors` so the hero survey map flips white too.

**OPEN — design calls for Tumai:**
- The tactile **dictionary drawer stays GREY** on the white/blue proposed plane (kept its "exactly like the example" identity —
  reads as a grey card-index on a blueprint desk). Say if you want a white/blue drawer variant on the `after` plane.
- **InfinityBoard** is a working shell — fill Asset Finance (+ any more flows) and richer node detail when ready.
- Minor: a few folder names in `ContactsPreview`'s folder rail still ellipsis-truncate (realistic, but can widen if you want).

**SHIPPED (2026-11-05):** repo + Vercel are live.
- GitHub (private): https://github.com/teamos-ai/dictionary-finovate-v2 (branch `main`).
- Vercel (Team OS / onestaaack, **git-connected → auto-deploys on push**): **https://dictionary-finovate-v2.vercel.app**.
- Loop: edit here → `git commit` → `git push` → Vercel auto-deploys. `.vercel/` + `.env.local` (OIDC token) gitignored.
- Vercel MCP `create_git_project` 403s — use the **CLI** (`vercel`, authed as onestaaack) for Vercel ops.

**Dead code (deletable):** `components/Dictionary.tsx` + `.dict-*` rules in `variations.css` (unused).

**Don't:** commit/push/deploy without Tumai's OK. Don't touch `../audit-finovate/`.
