import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";

/* ============================================================================
 * "Your Forms" — the proposed intake-forms catalogue (Proposed plane). Two
 * tracks (Customers · Partners), six forms. Click a form → a modal with the
 * REAL interactive form embedded inline: the finovate-forms app, built and
 * vendored into `public/forms/`, loaded in an iframe and deep-linked by key
 * (`/forms/index.html?form=<key>&embed=1`). "Open full screen" opens the same
 * form standalone. Sits under the Workflows section (Proposed plane only).
 *
 * To refresh the forms: in ../finovate-forms run
 *   npx vite build --base=/forms/
 * then copy its dist/ into public/forms/ (see memory/next-actions.md).
 * ========================================================================== */

type FormDef = { key: string; name: string; blurb: string; pages: string[] };
type Track = { id: string; label: string; eyebrow: string; funnel: string[]; forms: FormDef[] };

const TRACKS: Track[] = [
  {
    id: "customers",
    label: "Customers",
    eyebrow: "The borrower journey",
    funnel: ["Enquiry", "Quote", "Application"],
    forms: [
      {
        key: "enquiry",
        name: "Finance Enquiry",
        blurb: "Quick quote intake — loan purpose, amount, term and applicant details.",
        pages: ["Vehicle Loan", "Loan Details", "Ownership", "Credit Score", "Personal Information"],
      },
      {
        key: "application",
        name: "Finance Application",
        blurb: "The full application — personal, housing, employment, expenses, assets & liabilities.",
        pages: ["Loan purpose", "Personal Information", "Relationship Status", "Your Address", "Housing detail", "Employment Information", "Monthly Living Expenses", "Asset Options", "Liabilities"],
      },
      {
        key: "contact",
        name: "Contact Us",
        blurb: "A simple general enquiry — name, email and message.",
        pages: ["Send us a message"],
      },
    ],
  },
  {
    id: "partners",
    label: "Partners",
    eyebrow: "The broker journey",
    funnel: ["Enquiry", "Apply & verify", "Refer"],
    forms: [
      {
        key: "broker-enquiry",
        name: "Broker Enquiry",
        blurb: "A broker's first touch — their details and business.",
        pages: ["Your details", "Your business"],
      },
      {
        key: "broker-application",
        name: "Broker Application",
        blurb: "Broker onboarding — ABN, accreditation and the document checklist.",
        pages: ["Business details", "Accreditation", "Documents", "Confirm & submit"],
      },
      {
        key: "referral",
        name: "Referral Submission",
        blurb: "Submit a referral — client, finance and consent, auto-tracked to the partner.",
        pages: ["Your client", "The finance", "Consent & submit"],
      },
    ],
  },
];

export function YourForms() {
  const [open, setOpen] = useState<FormDef | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section id="forms" className="page forms-section">
      <header className="page-head wrap">
        <div className="eyebrow">Proposed State · intake</div>
        <h2 className="page-title">
          Your <span className="accent">Forms</span>
        </h2>
        <p className="page-sub">Six forms. Two journeys.</p>
      </header>

      <div className="wrap fms-tracks">
        {TRACKS.map((tr) => (
          <section key={tr.id} className="fms-track">
            <div className="fms-track-head">
              <span className="fms-track-label">{tr.label}</span>
              <span className="fms-track-eyebrow mono">{tr.eyebrow}</span>
              <span className="fms-funnel" aria-hidden="true">
                {tr.funnel.map((f, i) => (
                  <span key={f} className="fms-funnel-step">
                    {f}
                    {i < tr.funnel.length - 1 && <Icon name="chevron" size={11} className="fms-funnel-arrow" />}
                  </span>
                ))}
              </span>
            </div>

            <div className="fms-cards">
              {tr.forms.map((fm) => (
                <button key={fm.key} type="button" className="fms-card" onClick={() => setOpen(fm)}>
                  <div className="fms-card-top">
                    <span className="fms-card-name">{fm.name}</span>
                    <span className="fms-card-pages mono">
                      {fm.pages.length} {fm.pages.length === 1 ? "page" : "pages"}
                    </span>
                  </div>
                  <p className="fms-card-blurb">{fm.blurb}</p>
                  <div className="fms-card-foot">
                    <span className="fms-dots" aria-hidden="true">
                      {fm.pages.map((_, i) => (
                        <span key={i} className="fms-dot" />
                      ))}
                    </span>
                    <span className="fms-card-cta">
                      <Icon name="play" size={12} /> Demo
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fms-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={`${open.name} demo`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="fms-modal is-form"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.99 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="fms-modal-head">
                <div>
                  <div className="fms-modal-k mono">
                    {open.pages.length} {open.pages.length === 1 ? "page" : "pages"} · interactive demo
                  </div>
                  <h3 className="fms-modal-title">{open.name}</h3>
                </div>
                <button type="button" className="fms-modal-x" onClick={() => setOpen(null)} aria-label="Close demo">
                  <Icon name="close" size={16} />
                </button>
              </div>
              <iframe
                className="fms-frame"
                src={`/forms/index.html?form=${open.key}&embed=1`}
                title={`${open.name} — interactive demo`}
              />
              <div className="fms-foot">
                <span className="fms-foot-note mono">Demo only — nothing is submitted.</span>
                <a
                  className="fms-foot-link mono"
                  href={`/forms/index.html?form=${open.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="play" size={13} /> Open full screen
                  <Icon name="external" size={13} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
