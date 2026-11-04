# Next Actions (read first to resume)

**State:** ALL 7 points of the redesign brief are now addressed + verified. Single-page audit site, `npm run dev` → :5297.
Just shipped (point 1 + 6/7) the **rhythm/flow**: a fixed background STAGE that cross-fades its tone and fades a notebook
GRID in/out as each section crosses the viewport centre (hero→paper · overview→grid · contacts→paper · values→grid ·
tags→warm · lines→grid · workflows→paper · cta→warm); the hard divider LINE removed; and an engineered **transition BAND**
between each data section — a ruled "Next · <section>" eyebrow + the client's own imagery as an expanding gallery
(hover → the card grows). `tsc` clean, console clean (verify in a FRESH tab).

**Brief status (all done):**
1. ✅ Rhythm/flow — bg stage cross-fades + 4 image transition bands (`styles/rhythm.css`, `components/SectionBand.tsx` +
   `styles/section-band.css`, bg-spy in `App.tsx`; images in `public/img/`).
2. ✅ Same-height panels (`--panel-h` 640).
3. ✅ Dictionary = tactile card-index DRAWER (`DictionaryDrawer.tsx` + `drawer.css`, Geist Mono via Google Fonts). Right = live GHL screen.
4. ✅ H1s simplified.  5. ✅ Footer square logo.
6/7. ✅ Image bands use ds-finovate `gen-*` (team/documents/keys/cover-navy) + scrape product shots (car/boat/comparison),
   framed + muted-at-rest so Finovate's navy/teal/coral sit with our Atlas Blue.

**Deliberate off-theme:** the dictionary drawer is grey (Tumai's "exactly like the example"); the band images carry
Finovate's brand colour (their own world, framed). Everything else stays on the Atlas-Blue/paper theme.

**Dead code (deletable):** `components/Dictionary.tsx` + the `.dict-*` rules in `variations.css` (unused).

**NEXT:** Tumai review → optional polish (band image curation, fade tones, or retinting the drawer metal toward Atlas
Blue if the grey feels too far). Then, only on his OK: **commit → GitHub → Vercel** (no git repo yet — needs `git init`).
`walkthrough.mp4` → drop into `public/` for the CTA. Nothing committed/deployed. Don't touch `../audit-finovate/`.
