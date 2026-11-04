import { useMemo } from "react";
import type { Library } from "../types";
import { byObject, isProposed, itemsOnPlane, type Plane } from "../ecosystem";
import type { Area } from "../nav";
import { DictionaryDrawer } from "../components/DictionaryDrawer";
import { Icon } from "../components/Icon";
import { ContactsPreview } from "../components/previews/ContactsPreview";
import { ValuesPreview } from "../components/previews/ValuesPreview";
import { TagsPreview } from "../components/previews/TagsPreview";
import { LinesPreview } from "../components/previews/LinesPreview";
import { WorkflowsPreview } from "../components/previews/WorkflowsPreview";

/** Dispatch to the right interactive GHL preview panel for this area. */
function AreaPreview({ area, lib, plane }: { area: Area; lib: Library; plane: Plane }) {
  switch (area.objectKey) {
    case "contact":
      return <ContactsPreview lib={lib} plane={plane} />;
    case "custom_value":
      return <ValuesPreview lib={lib} plane={plane} />;
    case "tag":
      return <TagsPreview lib={lib} plane={plane} />;
    case "pipeline":
      return <LinesPreview lib={lib} plane={plane} />;
    case "workflow":
      return <WorkflowsPreview lib={lib} plane={plane} />;
    default:
      return null;
  }
}

export function AreaPage({
  lib,
  plane,
  area,
}: {
  lib: Library;
  plane: Plane;
  area: Area;
}) {
  const all = useMemo(() => byObject(lib.items, area.objectKey), [lib, area.objectKey]);
  const onPlane = useMemo(() => itemsOnPlane(all, plane), [all, plane]);
  const newCount = all.filter(isProposed).length;

  return (
    <section id={area.key} className="page area-section">
      <header className="page-head wrap">
        <div className="eyebrow">{area.eyebrow}</div>
        <h2 className="page-title">
          {area.title} <span className="accent">{area.accentWord}</span>
        </h2>
        <p className="page-sub">{plane === "before" ? area.subBefore : area.subAfter}</p>
        <div className="page-flag mono">
          <span className={"sev-dot " + (plane === "before" ? "sev-high" : "sev-low")} />
          {plane === "before" ? "Showing what Finovate runs today" : "Showing the proposed Finance OS build"}
        </div>
      </header>

      <div className="split wrap">
        <section className="split-left">
          <DictionaryDrawer items={onPlane} label={area.label} newCount={plane === "after" ? newCount : 0} />
        </section>

        <section className="split-right">
          <div className="preview card">
            <div className="pane-tab">
              <Icon name={area.icon} size={15} /> GoHighLevel · {area.label}
              {plane === "after" && newCount > 0 && <span className="pill-new">+{newCount} new</span>}
            </div>
            <div className="preview-body">
              <AreaPreview area={area} lib={lib} plane={plane} />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
