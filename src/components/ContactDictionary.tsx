import { useMemo, useState } from "react";
import { PROPOSED_CONTACT_SECTIONS } from "../data/proposedContact";
import { Icon } from "./Icon";

/* ============================================================================
 * ContactDictionary — the PROPOSED contacts dictionary (yellow side). Exactly
 * SIX expandable sections (the approved contact model). Each section expands to
 * its fields, each with a plain-English definition — the clean, simplified data.
 * Only the six section headers carry the "new" (yellow) marking. Proposed plane.
 * ========================================================================== */
export function ContactDictionary() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const toggle = (name: string) => setOpen((o) => ({ ...o, [name]: !o[name] }));
  const totalFields = useMemo(
    () => PROPOSED_CONTACT_SECTIONS.reduce((n, s) => n + s.fields.length, 0),
    []
  );

  return (
    <section className="cdx">
      <div className="cdx-head">
        <span className="cdx-head-l">
          <Icon name="book" size={15} /> Contact fields
        </span>
        <span className="cdx-head-count mono tnum">
          {PROPOSED_CONTACT_SECTIONS.length} sections · {totalFields} fields
        </span>
      </div>

      <div className="cdx-list">
        {PROPOSED_CONTACT_SECTIONS.map((sec) => {
          const isOpen = !!open[sec.name];
          return (
            <section key={sec.name} className={"cdx-sec" + (isOpen ? " is-open" : "")}>
              <button
                type="button"
                className="cdx-sec-head"
                aria-expanded={isOpen}
                onClick={() => toggle(sec.name)}
              >
                <span className="cdx-sec-name">{sec.name}</span>
                <span className="pill-new cdx-sec-pill">
                  <Icon name="sparkle" size={10} /> New
                </span>
                <span className="cdx-sec-count tnum">{sec.fields.length}</span>
                <Icon name="chevdown" size={16} className={"cdx-caret" + (isOpen ? " open" : "")} />
              </button>
              {isOpen && (
                <div className="cdx-body">
                  {sec.fields.map((f) => (
                    <div className="cdx-field" key={f.name}>
                      <span className="cdx-field-name">{f.name}</span>
                      <span className="cdx-field-def">{f.def}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="cdx-foot" aria-hidden="true">
        <span className="cdx-foot-card">Dictionary · Contact fields</span>
      </div>
    </section>
  );
}
