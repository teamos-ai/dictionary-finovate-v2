# Next Actions (read first to resume)

**State:** Polish batch **v2** (7 items) is BUILT, VERIFIED, **PUSHED (`31bb855`) + DEPLOYED**. Single-page audit site,
`npm run dev` → :5297. `tsc` clean, console clean, both planes verified in a fresh tab. Live at
**https://dictionary-finovate-v2.vercel.app** (prod deploy `dpl_vZsy…` READY). Git-connected → a push auto-deploys.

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
