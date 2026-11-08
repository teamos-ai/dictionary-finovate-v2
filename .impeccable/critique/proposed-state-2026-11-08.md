---
target: Proposed State (after plane)
date: 2026-11-08
method: dual-agent (A design-review · B detector)
total_score: 28
max_score: 40
na_heuristics: ""
p0_count: 0
p1_count: 1
p2_count: 3
p3_count: 1
---

# /impeccable critique — Proposed State (28/40, Good)

## Heuristics
1 Visibility of System Status — 2 — nav scrollspy false active (clicks don't scroll)
2 Match System/Real World — 4 — real GHL + asset-finance language + "Hey Jamie"
3 User Control & Freedom — 3 — Esc/close present; dead back-to-top logo
4 Consistency & Standards — 3 — 41≠42 count; legal-pad vs clean plane; emoji
5 Error Prevention — 3 — read-only; "Demo only" forms modal
6 Recognition over Recall — 3 — Custom Fields left-dict desyncs from object tab
7 Flexibility & Efficiency — 1 — nav is the accelerator and it's broken
8 Aesthetic & Minimalist — 3 — washed-out folder labels; 8-9px dashboard text
9 Error Recovery — 3 — CTA degrades gracefully
10 Help & Documentation — 3 — good contextual micro-help

## Design specificity: AUTHORED FOR THIS PRODUCT
Detector: 3 cosmetic findings in GlassFolder.tsx (1 false positive stroke-width transition; 2 = one intentional overshoot ease on the + glyph). Nothing structural.

## Priority issues
- [P1] Dead navigation — nav clicks change the hash but don't scroll (logo + hero chevron affected). Fix: intercept nav clicks -> getElementById(key).scrollIntoView({behavior:'smooth'}) + preventDefault (as Overview's jump() does). -> harden
- [P2] 41 != 42 — nav.ts:80 hardcodes "Workflows · 41" vs data-derived 42 (WF-06b added). Fix: derive from PROPOSED_WF_TOTALS.workflows. -> harden
- [P2] Mobile nav clips at 375px — no hamburger; toggle eats the top row. -> layout
- [P2] Washed-out Overview folder labels (Tags/Pipelines/Workflows) — low contrast on gradient art. -> clarify
- [P3] Emoji tonality across spine/pipeline/kanban/map — consumer-ish for finance B2B; prefer the Icon set. -> quieter

## Minor
Custom Fields left-dict doesn't sync with object tab; Referrals 05-08 numbering unexplained; identical hero subhead both planes; legal-pad cards owner-approved (coherence tension); no left-accent-bar violation on Proposed.
