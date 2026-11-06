import { motion, useReducedMotion, type Variants } from "framer-motion";

/* ============================================================================
 * "Your New Spine" — the proposed customer-journey spine (Proposed plane).
 * ONE calm white card holds a single vertical rail; each of the 8 stages is a
 * solid Atlas-Blue numbered circle on the rail, paired with an ALWAYS-VISIBLE
 * inline title + description. Nothing hidden, nothing to tap — the whole journey
 * reads top-to-bottom at a glance (this replaces the rejected horizontal
 * tap-to-reveal tiles). Stages 0–6 are the sequential journey; "99 · Other" is
 * shared background automation, set apart (dashed lead-in rail, extra gap, a
 * labelled rule) — NOT step 7. The 0–6 / 99 numbers tie to the pipeline/tag/
 * workflow numbering used everywhere else, so they stay visible.
 *
 * After-plane only (gated by the caller). Plain CSS + framer-motion 11. spn-.
 * ========================================================================== */

type SpineStep = { n: string; title: string; short: string; emoji: string; blurb: string };

const SPINE: SpineStep[] = [
  { n: "0",  title: "Lead Gen & Qualify",      short: "Lead Gen",     emoji: "🧲", blurb: "Capture every enquiry and qualify it before it reaches sales." },
  { n: "1",  title: "Referrals",               short: "Referrals",    emoji: "🤝", blurb: "Onboard referral partners and keep their deals flowing." },
  { n: "2",  title: "Sales",                   short: "Sales",        emoji: "💬", blurb: "Turn qualified leads into deals ready to apply." },
  { n: "3",  title: "Application",             short: "Application",  emoji: "📝", blurb: "Collect the documents, package the deal and lodge it." },
  { n: "4",  title: "Settlements",            short: "Settlements",  emoji: "💰", blurb: "Move approved deals through to funded and settled." },
  { n: "5",  title: "Client Care & Advocacy",  short: "Client Care",  emoji: "🌟", blurb: "Look after settled clients and turn them into advocates." },
  { n: "6",  title: "Reactivation",           short: "Reactivation", emoji: "🔄", blurb: "Re-engage past clients and dormant enquiries." },
  { n: "99", title: "Other",                  short: "Other",        emoji: "⚙️", blurb: "Shared automations: data sync, unsubscribes and housekeeping." },
];

/* the single authored moment: the spine assembles top-to-bottom, once, on scroll-in.
 * node + rail are plain spans (not nested motion children) → nothing relies on
 * framer variant inheritance, so the resting layout is always fully legible. */
const listV: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const rowV: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function NewSpine() {
  const reduce = useReducedMotion();

  return (
    <section id="spine" className="page spine-section">
      {/* KEPT: the existing section header */}
      <header className="page-head wrap">
        <div className="eyebrow">Proposed State · the spine</div>
        <h2 className="page-title">
          Your New <span className="accent">Spine</span>
        </h2>
        <p className="page-sub">One spine for the whole journey.</p>
      </header>

      {/* the stepper body — one calm card, capped to a composed reading width */}
      <div className="wrap">
        <div className="spn-card">
          <motion.ol
            className="spn"
            variants={reduce ? undefined : listV}
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once: true, margin: "-80px 0px -80px 0px" }}
          >
            {SPINE.map((s, i) => {
              const isLast = i === SPINE.length - 1;
              const nextIsAside = SPINE[i + 1]?.n === "99";
              const isAside = s.n === "99";
              return (
                <motion.li
                  key={s.n}
                  variants={reduce ? undefined : rowV}
                  className={
                    "spn-row" +
                    (isAside ? " spn-row--aside" : "") +
                    (nextIsAside ? " spn-row--pre-aside" : "")
                  }
                >
                  {/* the rail segment: this node's centre → the next node's centre
                      (the one leading into 99 branches off, dashed) */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={"spn-line" + (nextIsAside ? " spn-line--branch" : "")}
                    />
                  )}

                  {/* the node — solid Atlas-Blue circle, white tabular numeral */}
                  <span className="spn-node">
                    <span className="spn-n tnum">{s.n}</span>
                  </span>

                  {/* the copy — always visible */}
                  <div className="spn-copy">
                    {isAside && (
                      <p className="spn-aside-k mono">Shared · runs across every stage</p>
                    )}
                    <h3 className="spn-title">
                      <span className="spn-emoji" aria-hidden="true">{s.emoji}</span>
                      {s.title}
                    </h3>
                    <p className="spn-blurb">{s.blurb}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
