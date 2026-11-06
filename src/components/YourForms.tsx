import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";

/* ============================================================================
 * "Your Forms" — the proposed intake-forms catalogue (Proposed plane). Two
 * tracks (Customers · Partners), six forms. Click a form → a modal walks its
 * pages so the client sees the layout, one click from a demo. When the live
 * forms app is deployed, set FORMS_APP_URL and each demo opens the real,
 * interactive form (deep-linked by key). Sits under the Workflows section.
 * ========================================================================== */

/* Set this to the deployed finovate-forms app URL to light up the live
 * interactive demo (opened as `${FORMS_APP_URL}?form=<key>`). Empty → the
 * built-in page walkthrough only. */
const FORMS_APP_URL = "";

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
              className="fms-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.99 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="fms-modal-head">
                <div>
                  <div className="fms-modal-k mono">{open.pages.length}-page form</div>
                  <h3 className="fms-modal-title">{open.name}</h3>
                </div>
                <button type="button" className="fms-modal-x" onClick={() => setOpen(null)} aria-label="Close demo">
                  <Icon name="close" size={16} />
                </button>
              </div>
              <p className="fms-modal-blurb">{open.blurb}</p>
              <ol className="fms-walk">
                {open.pages.map((p, i) => (
                  <li key={p} className="fms-walk-step">
                    <span className="fms-walk-n mono">{String(i + 1).padStart(2, "0")}</span>
                    <span className="fms-walk-label">{p}</span>
                  </li>
                ))}
              </ol>
              {FORMS_APP_URL ? (
                <a
                  className="fms-launch"
                  href={`${FORMS_APP_URL}?form=${open.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="play" size={15} /> Open the live interactive form
                  <Icon name="external" size={14} />
                </a>
              ) : (
                <div className="fms-launch is-pending">
                  <Icon name="bolt" size={14} /> Live interactive form — connecting
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
