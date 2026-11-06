import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/* ============================================================================
 * "Your New Spine" — an interactive journey stepper on the Proposed plane. A
 * horizontal rail of the eight spine stages (0–6 + 99 Other) with an animated
 * progress line; clicking a stage reveals a clean, short explanation below.
 * Teaches the client how the whole customer journey is organised on one spine.
 *
 * After-plane only (gated by the caller). Plain CSS + framer-motion (already a
 * dep) + emoji markers that match the pipeline tabs. No "New" sticker — ever.
 * spn- prefix.
 * ========================================================================== */

type SpineStep = { n: string; title: string; short: string; emoji: string; blurb: string };

const SPINE: SpineStep[] = [
  { n: "0", title: "Lead Gen & Qualify", short: "Lead Gen", emoji: "🧲", blurb: "Capture every enquiry and qualify it before it reaches sales." },
  { n: "1", title: "Referrals", short: "Referrals", emoji: "🤝", blurb: "Onboard referral partners and keep their deals flowing." },
  { n: "2", title: "Sales", short: "Sales", emoji: "💬", blurb: "Turn qualified leads into deals ready to apply." },
  { n: "3", title: "Application", short: "Application", emoji: "📝", blurb: "Collect the documents, package the deal and lodge it." },
  { n: "4", title: "Settlements", short: "Settlements", emoji: "💰", blurb: "Move approved deals through to funded and settled." },
  { n: "5", title: "Client Care & Advocacy", short: "Client Care", emoji: "🌟", blurb: "Look after settled clients and turn them into advocates." },
  { n: "6", title: "Reactivation", short: "Reactivation", emoji: "🔄", blurb: "Re-engage past clients and dormant enquiries." },
  { n: "99", title: "Other", short: "Other", emoji: "⚙️", blurb: "Shared automations — data sync, unsubscribes and housekeeping." },
];

export function NewSpine() {
  const [active, setActive] = useState(0);
  const step = SPINE[active];
  const pct = SPINE.length > 1 ? (active / (SPINE.length - 1)) * 100 : 0;

  return (
    <section id="spine" className="page spine-section">
      <header className="page-head wrap">
        <div className="eyebrow">Proposed State · the spine</div>
        <h2 className="page-title">
          Your New <span className="accent">Spine</span>
        </h2>
        <p className="page-sub">One spine for the whole journey.</p>
      </header>

      <div className="wrap">
        <div className="spn card">
          <div className="spn-hint mono">Tap a stage</div>

          {/* the rail: emoji steps + an animated progress line */}
          <div className="spn-rail" role="tablist" aria-label="Journey spine">
            <div className="spn-line" aria-hidden="true">
              <motion.div
                className="spn-line-fill"
                initial={false}
                animate={{ width: `${pct}%` }}
                transition={{ type: "spring", duration: 0.5, bounce: 0 }}
              />
            </div>

            {SPINE.map((s, i) => {
              const state = i === active ? "on" : i < active ? "done" : "off";
              return (
                <button
                  key={s.n}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={`spn-step is-${state}`}
                  onClick={() => setActive(i)}
                >
                  <span className="spn-dot">
                    <span className="spn-emoji" aria-hidden="true">{s.emoji}</span>
                  </span>
                  <span className="spn-num mono">{s.n}</span>
                  <span className="spn-label">{s.short}</span>
                </button>
              );
            })}
          </div>

          {/* the reveal — a clean, short explanation for the active stage */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              className="spn-panel"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="spn-panel-emoji" aria-hidden="true">{step.emoji}</div>
              <div className="spn-panel-body">
                <div className="spn-panel-k mono">
                  <span className="spn-panel-n">{step.n}</span> · Journey stage
                </div>
                <h3 className="spn-panel-title">{step.title}</h3>
                <p className="spn-panel-blurb">{step.blurb}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
