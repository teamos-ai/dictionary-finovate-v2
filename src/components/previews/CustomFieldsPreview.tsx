import { useMemo, useState } from "react";
import type { Library, Item } from "../../types";
import { type Plane, itemsOnPlane, byObject } from "../../ecosystem";
import { Icon } from "../Icon";
import { PROPOSED_CUSTOM_FIELD_OBJECTS, isCustomField } from "../../data/proposedCustomFields";

/* ============================================================================
 * CustomFieldsPreview — the GoHighLevel "Custom fields" settings screen.
 *   BEFORE (Current): the real library fields, object tabs + folder groups.
 *   AFTER  (Proposed): the governed custom-field ecosystem — Contact /
 *            Opportunity (the 5 spine sections + Deal & Status) / Referrer /
 *            Seller — organised by section, one clean home per data point.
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

/* ---- AFTER: the governed proposed ecosystem ---- */
function ProposedCustomFields() {
  const objects = PROPOSED_CUSTOM_FIELD_OBJECTS;
  const tabs = useMemo(
    () => [{ id: "all", label: "All", icon: "layers" }, ...objects.map((o) => ({ id: o.id, label: o.label, icon: o.icon }))],
    [objects]
  );
  const [tab, setTab] = useState("contact");
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});

  const customCount = (fields: { type: string }[]) => fields.filter(isCustomField).length;
  const folderCount = (id: string) =>
    id === "all"
      ? objects.reduce((n, o) => n + o.folders.reduce((m, f) => m + customCount(f.fields), 0), 0)
      : (objects.find((o) => o.id === id)?.folders.reduce((m, f) => m + customCount(f.fields), 0) ?? 0);

  const shownFolders = useMemo(() => {
    if (tab === "all") return objects.flatMap((o) => o.folders);
    return objects.find((o) => o.id === tab)?.folders ?? [];
  }, [tab, objects]);
  const total = shownFolders.reduce((n, f) => n + customCount(f.fields), 0);

  return (
    <div className="cfp">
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
            <Icon name={t.icon} size={13} />
            {t.label}
            <span className="cfp-tab-n tnum">{folderCount(t.id)}</span>
          </button>
        ))}
      </div>

      <div className="cfp-bar">
        <span className="cfp-bar-l tnum">
          {total} {total === 1 ? "field" : "fields"}
        </span>
      </div>

      <div className="cfp-list">
        {shownFolders.map((g) => {
          const fOpen = openFolders[g.folder] ?? false;
          return (
            <section className="cfp-folder" key={g.folder}>
              <button
                type="button"
                className="cfp-folder-h cfp-folder-btn"
                aria-expanded={fOpen}
                onClick={() => setOpenFolders((o) => ({ ...o, [g.folder]: !fOpen }))}
              >
                <Icon name="book" size={13} />
                <span className={"cfp-folder-name" + (g.shownAs ? " has-shown" : "")}>
                  <span>{g.folder}</span>
                  {g.shownAs ? <span className="cfp-folder-shown">{g.shownAs}</span> : null}
                </span>
                <span className="cfp-folder-n tnum">{customCount(g.fields)}</span>
                <Icon name="chevdown" size={14} className={"cfp-folder-caret" + (fOpen ? " open" : "")} />
              </button>
              {fOpen && (
                <div className="cfp-fields">
                  {g.fields.filter(isCustomField).map((fl) => (
                    <div key={fl.name} className="cfp-field">
                      <span className="cfp-field-name">{fl.name}</span>
                      <span className="cfp-field-type">{fl.type}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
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
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});

  const countFor = (id: string) => {
    if (id === "all") return itemsOnPlane([...contact, ...customObj], plane).length;
    if (id === "contact") return itemsOnPlane(contact, plane).length;
    return customObj.filter((i) => i.category === id).length;
  };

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

  // AFTER plane → the governed proposed ecosystem
  if (plane === "after") return <ProposedCustomFields />;

  return (
    <div className="cfp">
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
      </div>

      <div className="cfp-list">
        {groups.map((g) => {
          const fOpen = !folders || (openFolders[g.folder] ?? false);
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
                  <span className="cfp-folder-n tnum">{g.fields.length}</span>
                  <Icon name="chevdown" size={14} className={"cfp-folder-caret" + (fOpen ? " open" : "")} />
                </button>
              )}
              {fOpen && (
                <div className="cfp-fields">
                  {g.fields.map((it) => (
                    <div key={it.id} className="cfp-field">
                      <span className="cfp-field-name">{prettyField(it.name)}</span>
                      <span className="cfp-field-type">{typeOf(it)}</span>
                      <span className="cfp-field-key mono">{it.mergeTag || it.fieldKey}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
