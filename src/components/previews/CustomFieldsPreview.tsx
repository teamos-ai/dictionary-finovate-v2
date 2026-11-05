import { useMemo, useState } from "react";
import type { Library, Item } from "../../types";
import { type Plane, isProposed, itemsOnPlane, byObject } from "../../ecosystem";
import { Icon } from "../Icon";

/* ============================================================================
 * CustomFieldsPreview — the GoHighLevel "Custom fields" settings screen.
 *   Object tabs (Contact + the five custom objects) + a field list grouped by
 *   folder, each row a field: name · type · key. The before→after story lives on
 *   the CONTACT tab, where 28 governed fields are added (badged "New" on after).
 *   Custom-object fields (Applicant / Application / Seller / Referrer / Broker)
 *   are the existing library, shown the GHL way. Everything reads from the real
 *   library.json; built over the data we have (no invented opportunity/company).
 * ========================================================================== */

const CUSTOM_OBJECTS = ["Applicant", "Application", "Seller", "Referrer", "Broker"];

/* GHL data-type → a short, human label */
const TYPE_LABEL: Record<string, string> = {
  TEXT: "Text",
  LARGE_TEXT: "Multi-line",
  PHONE: "Phone",
  EMAIL: "Email",
  DATE: "Date",
  MONETORY: "Currency",
  NUMERICAL: "Number",
  RADIO: "Radio",
  CHECKBOX: "Checkbox",
  SINGLE_OPTIONS: "Dropdown",
  MULTIPLE_OPTIONS: "Multi-select",
  FILE_UPLOAD: "File",
  TEXTBOX_LIST: "List",
  SIGNATURE: "Signature",
};
const typeOf = (it: Item) => it.type || TYPE_LABEL[it.ghlDataType ?? ""] || it.ghlDataType || "Text";
const prettyField = (n: string) => n.replace(/^Checklist\s*·\s*/, "").trim();

interface Group {
  folder: string;
  fields: Item[];
}

export function CustomFieldsPreview({ lib, plane }: { lib: Library; plane: Plane }) {
  const contact = useMemo(() => byObject(lib.items, "contact"), [lib]);
  const customObj = useMemo(() => byObject(lib.items, "custom_object"), [lib]);

  const tabs = useMemo(
    () => [
      { id: "all", label: "All" },
      { id: "contact", label: "Contact" },
      ...CUSTOM_OBJECTS.map((c) => ({ id: c, label: c })),
    ],
    []
  );
  const [tab, setTab] = useState("contact");
  // folders collapsed by default (hierarchy first) — click a folder to reveal its fields
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});

  const countFor = (id: string) => {
    if (id === "all") return itemsOnPlane([...contact, ...customObj], plane).length;
    if (id === "contact") return itemsOnPlane(contact, plane).length;
    return customObj.filter((i) => i.category === id).length;
  };

  // folders=true → group rows by folder (Contact / All); false → flat (one custom object)
  const { groups, folders } = useMemo<{ groups: Group[]; folders: boolean }>(() => {
    let items: Item[];
    let grouped: boolean;
    if (tab === "contact") {
      items = itemsOnPlane(contact, plane);
      grouped = true;
    } else if (tab === "all") {
      items = itemsOnPlane([...contact, ...customObj], plane);
      grouped = true;
    } else {
      items = customObj.filter((i) => i.category === tab);
      grouped = false;
    }
    if (!grouped) return { groups: [{ folder: tab, fields: items }], folders: false };
    const map = new Map<string, Item[]>();
    for (const it of items) {
      const f = it.category || "Other";
      if (!map.has(f)) map.set(f, []);
      map.get(f)!.push(it);
    }
    return { groups: [...map.entries()].map(([folder, fields]) => ({ folder, fields })), folders: true };
  }, [tab, plane, contact, customObj]);

  const totalShown = groups.reduce((n, g) => n + g.fields.length, 0);
  const newShown = groups.reduce((n, g) => n + g.fields.filter(isProposed).length, 0);

  return (
    <div className="cfp">
      {/* object tabs — the GHL custom-fields switcher */}
      <div className="cfp-tabs" role="tablist" aria-label="Field objects">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={"cfp-tab" + (tab === t.id ? " is-on" : "")}
            onClick={() => setTab(t.id)}
          >
            <Icon name={t.id === "contact" ? "contact" : t.id === "all" ? "layers" : "custom_object"} size={13} />
            {t.label}
            <span className="cfp-tab-n tnum">{countFor(t.id)}</span>
          </button>
        ))}
      </div>

      <div className="cfp-bar">
        <span className="cfp-bar-l tnum">
          {totalShown} {totalShown === 1 ? "field" : "fields"}
        </span>
        {plane === "after" && newShown > 0 && (
          <span className="pill-new">
            <Icon name="sparkle" size={11} />+{newShown} new
          </span>
        )}
      </div>

      {/* the field list — folder-grouped tabs collapse by default; flat tabs show inline */}
      <div className="cfp-list">
        {groups.map((g) => {
          const fOpen = !folders || (openFolders[g.folder] ?? false);
          const newInFolder = g.fields.filter(isProposed).length;
          return (
            <section className="cfp-folder" key={g.folder}>
              {folders && (
                <button
                  type="button"
                  className="cfp-folder-h cfp-folder-btn"
                  aria-expanded={fOpen}
                  onClick={() => setOpenFolders((o) => ({ ...o, [g.folder]: !fOpen }))}
                >
                  <Icon name="book" size={13} />
                  <span className="cfp-folder-name">{g.folder}</span>
                  {newInFolder > 0 && (
                    <span className="pill-new cfp-folder-new">
                      <Icon name="sparkle" size={9} />+{newInFolder}
                    </span>
                  )}
                  <span className="cfp-folder-n tnum">{g.fields.length}</span>
                  <Icon name="chevdown" size={14} className={"cfp-folder-caret" + (fOpen ? " open" : "")} />
                </button>
              )}
              {fOpen && (
                <div className="cfp-fields">
                  {g.fields.map((it) => {
                    const isNew = isProposed(it);
                    return (
                      <div key={it.id} className={"cfp-field" + (isNew ? " is-new" : "")}>
                        <span className="cfp-field-name">
                          {prettyField(it.name)}
                          {isNew && (
                            <span className="pill-new cfp-field-pill">
                              <Icon name="sparkle" size={9} />
                              New
                            </span>
                          )}
                        </span>
                        <span className="cfp-field-type">{typeOf(it)}</span>
                        <span className="cfp-field-key mono">{it.mergeTag || it.fieldKey}</span>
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
