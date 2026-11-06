import { useEffect, useMemo, useRef, useState } from "react";
import type { Library, Item } from "../../types";
import { type Plane, isProposed, isToday, byObject } from "../../ecosystem";
import { Icon } from "../Icon";
import { ContactRecordGHL } from "../ContactRecordGHL";

/* ============================================================================
 * ContactsPreview — a real GoHighLevel CONTACT RECORD, before → after.
 * Rebuilt as the GHL contact-details screen: a masthead + All-fields/DND/Actions
 * tabs + a search, then a single-column ACCORDION of field folders (click a
 * folder to open it). Opens on "Referral Attribution" (before) / "Partner
 * Onboarding — Classification" (after); the Relationship Type field is a live
 * GHL dropdown — the spine of the two-track model. Every field/folder/count is
 * read from the real library.json; the accent flips grey↔blue via data-plane.
 * ========================================================================== */

const REFERRAL = "Referral Attribution";
const CLASSIFICATION = "Partner Onboarding — Classification";
const CHECKLIST = "Partner Onboarding — Document Checklist";
const ASSET_DEAL = "Asset Finance — Deal (proposed)";
const REL_TYPE_KEY = "contact.relationship_type";

const BUILT_ORDER = [
  "Referral Attribution",
  "Broker / Lead Qualification",
  "Consent & Status",
  "Web Form Capture",
  "Tracking & Attribution",
  "Reviews & Feedback",
  "Consumer Finance — Applicant (Ambition)",
  "Deal / Ambition Sync",
  "Asset (Ambition)",
  "Loan (Ambition)",
  "Insurance (Ambition)",
  "Commission (Ambition)",
  "Other / Uncategorised",
];
const PROPOSED_ORDER = [CLASSIFICATION, CHECKLIST, ASSET_DEAL];

interface Folder {
  category: string;
  isNew: boolean;
  fields: Item[];
}

const idx = (list: string[], c: string) => {
  const i = list.indexOf(c);
  return i === -1 ? 999 : i;
};

export const prettyFolder = (c: string) => c.replace(/\s*\(proposed\)\s*/i, "").trim();
const prettyField = (n: string) => n.replace(/^Checklist\s*·\s*/, "").trim();

/* The proposed-panel folder order (new governed folders first, then the built
 * ones) — so the Contacts DICTIONARY can be sorted to match the record panel,
 * exactly as the Current plane does via ghlFolderOf. */
const AFTER_FOLDER_ORDER = [...PROPOSED_ORDER, ...BUILT_ORDER];
export function contactFolderRank(cat: string): number {
  let i = AFTER_FOLDER_ORDER.indexOf(cat);
  if (i >= 0) return i;
  i = AFTER_FOLDER_ORDER.findIndex((c) => prettyFolder(c) === prettyFolder(cat));
  return i >= 0 ? i : 999;
}

function placeholderFor(t?: string): string {
  switch (t) {
    case "Phone":
      return "+61 ___ ___ ___";
    case "Date":
      return "dd / mm / yyyy";
    case "Currency":
      return "0.00";
    case "Multi-line":
      return "Free text…";
    default:
      return "Free text";
  }
}

function statusTone(v: string): string {
  switch (v) {
    case "Verified":
      return "verified";
    case "Received":
      return "received";
    case "Rejected":
      return "rejected";
    default:
      return "missing";
  }
}

function seedValues(items: Item[]): Record<string, string> {
  const v: Record<string, string> = {};
  const pattern = ["Verified", "Verified", "Received", "Received", "Missing", "Rejected", "Received", "Missing"];
  let ci = 0;
  for (const it of items) {
    if (it.fieldKey === REL_TYPE_KEY) {
      v[it.id] = "Referrer Partner";
    } else if (it.category === CHECKLIST && it.type === "Dropdown" && Array.isArray(it.options)) {
      v[it.id] = pattern[ci % pattern.length];
      ci++;
    }
  }
  return v;
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0] ?? "")
    .join("")
    .toUpperCase();

export function ContactsPreview({ lib, plane }: { lib: Library; plane: Plane }) {
  const all = useMemo(() => byObject(lib.items, "contact"), [lib]);

  const folders = useMemo<Folder[]>(() => {
    const cats = new Map<string, { today: Item[]; proposed: Item[] }>();
    const order: string[] = [];
    for (const it of all) {
      if (!cats.has(it.category)) {
        cats.set(it.category, { today: [], proposed: [] });
        order.push(it.category);
      }
      const g = cats.get(it.category)!;
      (isToday(it) ? g.today : g.proposed).push(it);
    }
    const built: Folder[] = [];
    const created: Folder[] = [];
    for (const c of order) {
      const g = cats.get(c)!;
      if (g.today.length === 0) {
        created.push({ category: c, isNew: true, fields: g.proposed });
      } else {
        const fields = plane === "before" ? g.today : [...g.today, ...g.proposed];
        built.push({ category: c, isNew: false, fields });
      }
    }
    built.sort((a, b) => idx(BUILT_ORDER, a.category) - idx(BUILT_ORDER, b.category));
    created.sort((a, b) => idx(PROPOSED_ORDER, a.category) - idx(PROPOSED_ORDER, b.category));
    return plane === "before" ? built : [...created, ...built];
  }, [all, plane]);

  // collapsed by default — folders open on click, so the record reads as a clean
  // hierarchy first (not an overloaded wall of fields).
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const openMap = open;
  const toggle = (cat: string) => setOpen((o) => ({ ...o, [cat]: !o[cat] }));

  const [values, setValues] = useState<Record<string, string>>(() => seedValues(all));
  const [openId, setOpenId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openId) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpenId(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openId]);

  const relItem = useMemo(() => all.find((i) => i.fieldKey === REL_TYPE_KEY), [all]);
  const relValue = (relItem && values[relItem.id]) || "Referrer Partner";
  const totalNew = useMemo(() => all.filter(isProposed).length, [all]);
  const contactName = "Jordan Ellison";

  const noteFor = (cat: string) => {
    if (plane === "before" && cat === REFERRAL)
      return {
        tone: "warn",
        icon: "warn",
        text: "Broker & referrer data scattered across free-text boxes — nothing links back to a partner.",
      };
    if (plane === "after" && cat === CLASSIFICATION)
      return {
        tone: "ok",
        icon: "sparkle",
        text: "A two-track model — who a contact IS, kept separate from where they are in onboarding. Relationship Type is the spine.",
      };
    if (plane === "after" && cat === CHECKLIST)
      return {
        tone: "ok",
        icon: "check",
        text: "“Received” is not “Verified” — a nominated person verifies each document before approval.",
      };
    if (plane === "after" && cat === ASSET_DEAL)
      return { tone: "", icon: "layers", text: "A proposed deal model for the asset-finance product Finovate actually sells." };
    return null;
  };

  /* ---- controls ---- */
  const renderDropdown = (it: Item, statusMode: boolean) => {
    const opts = it.options ?? [];
    const val = values[it.id] ?? opts[0] ?? "";
    const open = openId === it.id;
    const spine = it.fieldKey === REL_TYPE_KEY;
    return (
      <div className={"cpv-dd" + (spine ? " cpv-dd--spine" : "")}>
        <button
          type="button"
          className={"cpv-dd-btn" + (open ? " is-open" : "") + (statusMode ? " cpv-dd-btn--status" : "")}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpenId(open ? null : it.id)}
        >
          {statusMode ? (
            <span className={"cpv-status cpv-status--" + statusTone(val)}>
              <span className={"cpv-dot cpv-dot--" + statusTone(val)} />
              {val}
            </span>
          ) : (
            <span className="cpv-dd-val">{val}</span>
          )}
          <Icon name="chevdown" size={14} className="cpv-dd-caret" />
        </button>
        {spine && !open && <span className="cpv-dd-hint">click to change</span>}
        {open && (
          <ul className="cpv-menu" role="listbox">
            {opts.map((o) => {
              const isSel = o === val;
              return (
                <li key={o}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSel}
                    className={"cpv-menu-item" + (isSel ? " is-sel" : "")}
                    onClick={() => {
                      setValues((p) => ({ ...p, [it.id]: o }));
                      setOpenId(null);
                    }}
                  >
                    {statusMode && <span className={"cpv-dot cpv-dot--" + statusTone(o)} />}
                    <span className="cpv-menu-label">{o}</span>
                    {isSel && <Icon name="check" size={14} className="cpv-menu-check" />}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  };

  const renderChoice = (it: Item) => {
    const opts = (it.options ?? []).slice(0, 4);
    const multi = it.type === "Checkbox";
    return (
      <div className="cpv-choice">
        {opts.map((o, i) => (
          <span key={i} className={"cpv-choice-opt" + (i === 0 ? " is-sel" : "")}>
            <span className={"cpv-box" + (multi ? " cpv-box--check" : "")}>{i === 0 && <Icon name="check" size={10} />}</span>
            <span className="cpv-choice-label">{o}</span>
          </span>
        ))}
      </div>
    );
  };

  const renderInput = (it: Item) => {
    const t = it.type;
    if (t === "Radio" || t === "Checkbox") return renderChoice(it);
    const multiline = t === "Multi-line";
    return (
      <div className={"cpv-input" + (multiline ? " cpv-input--area" : "")}>
        {t === "Currency" && <span className="cpv-affix">$</span>}
        <span className="cpv-ph">{placeholderFor(t)}</span>
        {t === "Date" && <Icon name="calendar" size={14} className="cpv-input-icon" />}
      </div>
    );
  };

  // Current plane: render the faithful GHL contact record (real folders + values).
  if (plane === "before") return <ContactRecordGHL />;

  return (
    <div className="cpv" ref={rootRef}>
      {/* masthead */}
      <div className="cpv-record">
        <div className="cpv-avatar" aria-hidden="true">
          {initialsOf(contactName)}
        </div>
        <div className="cpv-record-id">
          <div className="cpv-name">{contactName}</div>
          <div className="cpv-record-sub">
            {plane === "after" ? (
              <span className="cpv-rel">
                <Icon name="contact" size={12} />
                {relValue}
              </span>
            ) : (
              <span className="cpv-rel cpv-rel--gap">
                <Icon name="warn" size={12} />
                No relationship model
              </span>
            )}
            <span className="cpv-tag">
              <Icon name="tag" size={10} /> refinance
            </span>
          </div>
        </div>
        {plane === "after" && totalNew > 0 && (
          <span className="pill-new cpv-record-pill">
            <Icon name="sparkle" size={11} />+{totalNew} new
          </span>
        )}
      </div>

      {/* tabs + search (GHL chrome) */}
      <div className="cpv-tabs" role="tablist" aria-label="Contact views">
        <span className="cpv-tab is-active" role="tab" aria-selected="true">
          All fields
        </span>
        <span className="cpv-tab" role="tab" aria-selected="false">
          DND
        </span>
        <span className="cpv-tab" role="tab" aria-selected="false">
          Actions
        </span>
      </div>
      <div className="cpv-search" aria-hidden="true">
        <Icon name="search" size={14} />
        <span className="cpv-search-ph">Search fields and folders</span>
      </div>

      {/* the field folders as a single-column accordion */}
      <div className="cpv-acc">
        {folders.map((f) => {
          const isOpen = openMap[f.category] ?? false;
          const note = isOpen ? noteFor(f.category) : null;
          return (
            <section key={f.category} className={"cpv-fold" + (f.isNew ? " is-new" : "") + (isOpen ? " is-open" : "")}>
              <button
                type="button"
                className="cpv-fold-head"
                aria-expanded={isOpen}
                onClick={() => toggle(f.category)}
              >
                {f.isNew && <Icon name="sparkle" size={13} className="cpv-fold-spark" />}
                <span className="cpv-fold-name">{prettyFolder(f.category)}</span>
                {f.isNew && (
                  <span className="pill-new cpv-fold-pill">
                    <Icon name="sparkle" size={10} />
                    New
                  </span>
                )}
                <span className="cpv-fold-count tnum">{f.fields.length}</span>
                <Icon name="chevdown" size={15} className={"cpv-fold-caret" + (isOpen ? " open" : "")} />
              </button>

              {isOpen && (
                <div className="cpv-fold-body">
                  {note && (
                    <div className={"cpv-note" + (note.tone ? " cpv-note--" + note.tone : "")}>
                      <Icon name={note.icon} size={15} />
                      <span>{note.text}</span>
                    </div>
                  )}
                  <div className="cpv-fields">
                    {f.fields.map((it) => {
                      const statusMode = f.category === CHECKLIST && it.type === "Dropdown";
                      const isDropdown = it.type === "Dropdown" && Array.isArray(it.options) && it.options.length > 0;
                      const spine = it.fieldKey === REL_TYPE_KEY;
                      return (
                        <div key={it.id} className={"cpv-row" + (spine ? " cpv-row--spine" : "")}>
                          <div className="cpv-row-label">
                            <span className="cpv-field-name">
                              {prettyField(it.name)}
                              {spine && <span className="cpv-spine-tag">spine</span>}
                            </span>
                            {it.mergeTag && <span className="cpv-merge">{it.mergeTag}</span>}
                          </div>
                          <div className="cpv-row-control">
                            {isDropdown ? renderDropdown(it, statusMode) : renderInput(it)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
