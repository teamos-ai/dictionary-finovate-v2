# Decisions (don't re-litigate)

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
