import { useMemo } from "react";
import type { Library } from "../types";
import { byObject, isProposed, itemsOnPlane, OBJECT_NAV, type ObjKey, type Plane } from "../ecosystem";
import { Dictionary } from "../components/Dictionary";
import { ObjectBoard } from "../components/boards";
import { Icon } from "../components/Icon";

export function SplitLedger({
  lib,
  plane,
  activeObject,
}: {
  lib: Library;
  plane: Plane;
  activeObject: ObjKey;
}) {
  const label = OBJECT_NAV.find((o) => o.key === activeObject)!.label;
  const all = useMemo(() => byObject(lib.items, activeObject), [lib, activeObject]);
  const onPlane = useMemo(() => itemsOnPlane(all, plane), [all, plane]);
  const newCount = all.filter(isProposed).length;

  return (
    <div className="wrap">
      <section className="hero">
        <div className="hero-eyebrow">Asset financiers for Australia</div>
        <h1>
          Your CRM, <span className="accent">side by side</span>
        </h1>
        <p className="hero-sub">
          The catalogue on the left, the live ecosystem on the right. Flip <b>Current GHL → Finance OS</b>{" "}
          and watch both rebuild — the exact same {label.toLowerCase()}, organised the way a finance
          business should run.
        </p>
        <div className="plane-flag">
          <span className={"sev-dot " + (plane === "before" ? "sev-high" : "sev-low")} />
          {plane === "before" ? "Showing what Finovate runs today" : "Showing the proposed Finance OS build"}
        </div>
      </section>

      <section className="split">
        <div className="split-pane split-left card">
          <div className="pane-tab">
            <Icon name="layers" size={15} /> Dictionary · {label}
          </div>
          <Dictionary items={onPlane} label={label} newCount={plane === "after" ? newCount : 0} />
        </div>

        <div className="split-pane split-right">
          <div className="board card">
            <div className="pane-tab">
              <Icon name={activeObject} size={15} /> Ecosystem · {label}
              {plane === "after" && newCount > 0 && <span className="pill-new">+{newCount} new</span>}
            </div>
            <ObjectBoard objKey={activeObject} items={all} pipelines={lib.meta.pipelines || []} plane={plane} />
          </div>
        </div>
      </section>
    </div>
  );
}
