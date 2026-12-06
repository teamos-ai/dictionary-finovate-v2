import { useState } from "react";
import { CONTACT_RECORD, type GhlContact } from "../data/contactRecord";
import { Icon } from "./Icon";

/* ============================================================================
 * ContactRecordGHL — a faithful mock of the live GoHighLevel CONTACT panel for
 * the Current (before) plane: masthead with a real photo, All-fields / DND /
 * Actions tabs, search, and the client's own folder structure (Contact ·
 * General Info · Additional Info · Application · … · Mortgage Broker Contacts)
 * filled with illustrative values so a viewer sees a completed record.
 * Folders are collapsed by default; the first two open to show the detail.
 * ========================================================================== */

// All folders collapsed on load — the viewer expands each one manually.
const OPEN_BY_DEFAULT = new Set<string>();

/** Proposed Financial Overview carries a heading the Current record never sets. */
function folderCaption(folder: { name: string }): string | undefined {
  const caption = (folder as { caption?: unknown }).caption;
  return typeof caption === "string" && caption.trim() !== "" ? caption : undefined;
}

export function ContactRecordGHL({ record = CONTACT_RECORD }: { record?: GhlContact } = {}) {
  const c = record;
  const base = import.meta.env.BASE_URL;
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(c.folders.map((f) => [f.name, OPEN_BY_DEFAULT.has(f.name)]))
  );
  const toggle = (name: string) => setOpen((o) => ({ ...o, [name]: !o[name] }));

  return (
    <div className="crx">
      {/* masthead */}
      <div className="crx-record">
        <img className="crx-avatar" src={`${base}img/avatars/${c.avatar}`} alt="" draggable={false} />
        <div className="crx-record-id">
          <div className="crx-name">{c.name}</div>
          <div className="crx-record-sub">
            <span className="crx-meta">
              <Icon name="contact" size={11} /> {c.type}
            </span>
            <span className="crx-meta">
              <Icon name="workflow" size={11} /> {c.source}
            </span>
            {c.tags.map((t) => (
              <span className="crx-tag" key={t}>
                <Icon name="tag" size={10} /> {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* tabs + search (GHL chrome) */}
      <div className="crx-tabs" role="tablist" aria-label="Contact views">
        <span className="crx-tab is-active" role="tab" aria-selected="true">
          All fields
        </span>
        <span className="crx-tab" role="tab" aria-selected="false">
          DND
        </span>
        <span className="crx-tab" role="tab" aria-selected="false">
          Actions
        </span>
      </div>
      <div className="crx-search" aria-hidden="true">
        <Icon name="search" size={14} />
        <span className="crx-search-ph">Search fields and folders</span>
      </div>

      {/* folder accordion */}
      <div className="crx-acc">
        {c.folders.map((f) => {
          const isOpen = open[f.name] ?? false;
          const filled = f.fields.filter((x) => x.value && x.value.trim() !== "").length;
          const caption = folderCaption(f);
          return (
            <section key={f.name} className={"crx-fold" + (isOpen ? " is-open" : "")}>
              <button
                type="button"
                className="crx-fold-head"
                aria-expanded={isOpen}
                onClick={() => toggle(f.name)}
              >
                <span className="crx-fold-name">
                  <span>{f.name}</span>
                  {caption ? <span className="crx-fold-caption">{caption}</span> : null}
                </span>
                <span className="crx-fold-count tnum">
                  {filled}/{f.fields.length}
                </span>
                <Icon name="chevdown" size={15} className={"crx-fold-caret" + (isOpen ? " open" : "")} />
              </button>
              {isOpen && (
                <div className="crx-fold-body">
                  {f.fields.map((fld, i) => {
                    const has = !!fld.value && fld.value.trim() !== "";
                    return (
                      <div className="crx-row" key={i}>
                        <span className="crx-row-label">{fld.name}</span>
                        <span className={"crx-row-value" + (has ? "" : " is-empty")}>
                          {has ? fld.value : "--"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
