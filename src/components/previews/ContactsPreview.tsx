import { useEffect, useMemo, useRef, useState } from "react";
import type { Library, Item } from "../../types";
import { type Plane, isProposed, isToday, byObject } from "../../ecosystem";
import { Icon } from "../Icon";

/* ============================================================================
 * ContactsPreview — a real GoHighLevel CONTACT RECORD, before → after.
 *   BEFORE (plane="before"): broker/referrer data scattered across free-text
 *     boxes. Opens on "Referral Attribution".
 *   AFTER  (plane="after"):  three proposed folders pinned to the top of the
 *     rail. Opens on "Partner Onboarding — Classification", whose "Relationship
 *     Type" is a fully interactive GHL dropdown — the spine of the two-track model.
 * Every field, folder, option and count is read live from the real 723-item
 * library.json. The accent auto-flips grey↔blue via :root[data-plane]; this
 * component only decides WHICH folders, notes and fields render per plane.
 * ========================================================================== */

const REFERRAL = "Referral Attribution";
const CLASSIFICATION = "Partner Onboarding — Classification";
const CHECKLIST = "Partner Onboarding — Document Checklist";
const ASSET_DEAL = "Asset Finance — Deal (proposed)";
const REL_TYPE_KEY = "contact.relationship_type";

/* Rail order — curated, but membership & counts come straight from the data. */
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

const prettyFolder = (c: string) => c.replace(/\s*\(proposed\)\s*/i, "").trim();
const prettyField = (n: string) => n.replace(/^Checklist\s*·\s*/, "").trim();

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

/** Document-checklist status → tone suffix for colour. */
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

/** Seed a lived-in record: the relationship + a realistic spread of doc statuses. */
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
        // every field is proposed → a brand-new folder (AFTER only)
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

  // Selection is tagged with its plane, so flipping the magic button lands
  // instantly on that plane's natural opening folder (no effect, no flash):
  // BEFORE → "Referral Attribution", AFTER → "Partner Onboarding — Classification".
  const defaultCat = plane === "before" ? REFERRAL : CLASSIFICATION;
  const [sel, setSel] = useState<{ plane: Plane; cat: string }>({ plane, cat: defaultCat });
  const [values, setValues] = useState<Record<string, string>>(() => seedValues(all));
  const [openId, setOpenId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Click anywhere outside the panel closes an open dropdown.
  useEffect(() => {
    if (!openId) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpenId(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openId]);

  const selectedCat = sel.plane === plane ? sel.cat : defaultCat;
  const current = folders.find((f) => f.category === selectedCat) ?? folders[0];

  const relItem = useMemo(() => all.find((i) => i.fieldKey === REL_TYPE_KEY), [all]);
  const relValue = (relItem && values[relItem.id]) || "Referrer Partner";
  const totalNew = useMemo(() => all.filter(isProposed).length, [all]);

  const contactName = "Jordan Ellison";

  if (!current) return null;

  /* ---- controls (plain functions → inlined JSX, no remount) ---- */
  const renderDropdown = (it: Item, statusMode: boolean) => {
    const opts = it.options ?? [];
    const val = values[it.id] ?? opts[0] ?? "";
    const open = openId === it.id;
    const spine = it.fieldKey === REL_TYPE_KEY;
    return (
      <div className={"cpv-dd" + (spine ? " cpv-dd--spine" : "")}>
        <button
          type="button"
          className={
            "cpv-dd-btn" + (open ? " is-open" : "") + (statusMode ? " cpv-dd-btn--status" : "")
          }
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
              const sel = o === val;
              return (
                <li key={o}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={sel}
                    className={"cpv-menu-item" + (sel ? " is-sel" : "")}
                    onClick={() => {
                      setValues((p) => ({ ...p, [it.id]: o }));
                      setOpenId(null);
                    }}
                  >
                    {statusMode && <span className={"cpv-dot cpv-dot--" + statusTone(o)} />}
                    <span className="cpv-menu-label">{o}</span>
                    {sel && <Icon name="check" size={14} className="cpv-menu-check" />}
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
            <span className={"cpv-box" + (multi ? " cpv-box--check" : "")}>
              {i === 0 && <Icon name="check" size={10} />}
            </span>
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

  return (
    <div className="cpv" ref={rootRef}>
      {/* Contact record header — GHL detail-view masthead */}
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
            <span className="cpv-dotsep" aria-hidden="true">
              ·
            </span>
            <span className="cpv-obj mono">Contact</span>
          </div>
        </div>
        {plane === "after" && totalNew > 0 && (
          <span className="pill-new cpv-record-pill">
            <Icon name="sparkle" size={11} />+{totalNew} new fields
          </span>
        )}
      </div>

      <div className="cpv-shell">
        {/* LEFT RAIL — folders (proposed pinned to top on AFTER) */}
        <div className="cpv-rail" role="tablist" aria-label="Contact field folders">
          <div className="cpv-rail-h mono">Folders</div>
          {folders.map((f) => {
            const active = f.category === current.category;
            return (
              <button
                key={f.category}
                type="button"
                role="tab"
                aria-selected={active}
                title={prettyFolder(f.category)}
                className={
                  "cpv-rail-item" + (active ? " is-active" : "") + (f.isNew ? " is-new" : "")
                }
                onClick={() => {
                  setSel({ plane, cat: f.category });
                  setOpenId(null);
                }}
              >
                <span className="cpv-rail-top">
                  {f.isNew && <Icon name="sparkle" size={12} className="cpv-rail-spark" />}
                  <span className="cpv-rail-name">{prettyFolder(f.category)}</span>
                  <span className="cpv-rail-count tnum">{f.fields.length}</span>
                </span>
                {f.isNew && (
                  <span className="pill-new cpv-rail-pill">
                    <Icon name="sparkle" size={10} />
                    New
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* MAIN — selected folder's fields as GHL rows */}
        <div className="cpv-main">
          <div className="cpv-main-head">
            <span className="cpv-folder-title">
              {current.isNew && <Icon name="sparkle" size={14} className="cpv-folder-spark" />}
              {prettyFolder(current.category)}
            </span>
            <span className="cpv-count tnum">{current.fields.length} fields</span>
          </div>

          {plane === "before" && current.category === REFERRAL && (
            <div className="cpv-note cpv-note--warn">
              <Icon name="warn" size={15} />
              <span>
                Broker &amp; referrer data scattered across free-text boxes — nothing links back to
                a partner.
              </span>
            </div>
          )}
          {plane === "after" && current.category === CLASSIFICATION && (
            <div className="cpv-note cpv-note--ok">
              <Icon name="sparkle" size={15} />
              <span>
                A two-track model — who a contact IS, kept separate from where they are in
                onboarding. Relationship Type is the spine.
              </span>
            </div>
          )}
          {plane === "after" && current.category === CHECKLIST && (
            <div className="cpv-note cpv-note--ok">
              <Icon name="check" size={15} />
              <span>“Received” is not “Verified” — a nominated person verifies each document before approval.</span>
            </div>
          )}
          {plane === "after" && current.category === ASSET_DEAL && (
            <div className="cpv-note">
              <Icon name="layers" size={15} />
              <span>A proposed deal model for the asset-finance product Finovate actually sells.</span>
            </div>
          )}

          <div className="cpv-fields">
            {current.fields.map((it) => {
              const statusMode = current.category === CHECKLIST && it.type === "Dropdown";
              const isDropdown =
                it.type === "Dropdown" && Array.isArray(it.options) && it.options.length > 0;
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
      </div>
    </div>
  );
}
