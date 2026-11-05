# Next Actions (read first to resume)

**State:** Design round **4** (GHL-fidelity previews) is BUILT + tsc/structural-verified + **PUSHED (`c49d381`) + DEPLOYED**
(prod `dpl_2DE5…` READY) — live at **https://dictionary-finovate-v2.vercel.app**. `npm run dev` → :5297.

**Round 4 (2026-11-05) — done:** (1) **CustomerMarquee** left→right brand-photo scroller (9 imgs in `public/img/customers/`;
**Finovate 7.png was missing from Downloads**) replacing the SectionBand galleries in App.tsx. (2) **Contacts = GHL
contact-details accordion** (`.cpv-fold*`, masthead + All-fields/DND/Actions tabs + search; live Relationship Type dropdown
kept). (3) **Workflows = ONE container** — inline Trigger/Action/Stop on click (side `.wpv-detail` aside removed); full board
behind Full screen; workflow bg plain WHITE both states. (4) **Tags** — GHL tag icon on every pill. (5) **Wasted bottom space
fixed** — dropped `max-height:560px` caps (→ 100%), right-sized `--panel-h` (70vh) + solo/stack (82vh, flex:none), workflow
rail `justify-content:space-between`. (6) softer blue grid.

**OWED / NEXT:**
- **Custom Values → Custom Fields (#2) — NOT done, data-blocked.** library.json has `contact` (220, 28 new) + `custom_object`
  (226, all built) + `custom_value` (86, 5 new); NO separate opportunity/company custom-field data. Decide with Tumai: build
  the GHL object-tab view over the objects we HAVE (Contact + 5 custom objects: Applicant/Application/Seller/Referrer/Broker),
  or capture opportunity/company fields from his GHL (he offered a login). The custom-object fields have no before/after, so
  the before/after "new" story would live on the Contact tab.
- **Visual pass** on all round-4 rebuilds (pane was hidden → structural + tsc only). Eyeball both planes on the live URL.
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
