import type { Item, PipelineMeta } from "../types";
import { groupByCategory, isProposed, isToday, type Plane } from "../ecosystem";
import { Icon } from "./Icon";

/* ---- tags: a governed cloud ---- */
function TagCloud({ items, plane }: { items: Item[]; plane: Plane }) {
  const groups = groupByCategory(items, "tag");
  return (
    <div className="board-scroll">
      {plane === "before" && (
        <div className="board-warn">
          <Icon name="warn" size={16} />
          <span>Ungoverned — automations key off the tag name, so a typo silently breaks a workflow.</span>
        </div>
      )}
      {groups.map((g) => {
        const shown = plane === "before" ? g.today : [...g.today, ...g.proposed];
        if (!shown.length) return null;
        return (
          <div className="tagcat" key={g.category}>
            <div className="tagcat-h">
              {g.category}
              {plane === "after" && g.proposed.length > 0 && (
                <span className="pill-new">+{g.proposed.length}</span>
              )}
            </div>
            <div className="tagwrap">
              {shown.map((t) => (
                <span key={t.id} className={"tagchip" + (isProposed(t) ? " is-new" : "")}>
                  {isProposed(t) && <Icon name="sparkle" size={12} />}
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---- pipelines: stage flows ---- */
function PipelineFlow({ pipelines, plane }: { pipelines: PipelineMeta[]; plane: Plane }) {
  const shown = plane === "before" ? pipelines.filter((p) => p.status === "live") : pipelines;
  return (
    <div className="board-scroll">
      {plane === "before" && (
        <div className="board-warn">
          <Icon name="warn" size={16} />
          <span>No asset-finance deal pipeline — deals live in the mirror, not a stage board you control.</span>
        </div>
      )}
      {shown.map((p) => {
        const proposed = p.status === "proposed";
        return (
          <div className={"pipe" + (proposed ? " is-new" : "")} key={p.id}>
            <div className="pipe-h">
              <span className="pipe-name">{p.name.replace(/\s*\(proposed\)\s*/i, "")}</span>
              {proposed ? (
                <span className="pill-new">
                  <Icon name="sparkle" size={12} /> New · {p.stageCount} stages
                </span>
              ) : (
                <span className="chip chip--today">{p.stageCount} stages</span>
              )}
            </div>
            <div className="pipe-flow">
              {p.stages.map((s, i) => (
                <span className="stage" key={s.id}>
                  <span className="stage-name">{s.name}</span>
                  {i < p.stages.length - 1 && <Icon name="chevron" size={13} className="stage-arrow" />}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---- fields / values / workflows: grouped category cards ---- */
function FieldGroups({ items, objKey, plane }: { items: Item[]; objKey: string; plane: Plane }) {
  const groups = groupByCategory(items, objKey);
  return (
    <div className="board-grid">
      {groups.map((g) => {
        const shown = plane === "before" ? g.today : [...g.today, ...g.proposed];
        if (!shown.length) return null;
        const gains = plane === "after" && g.proposed.length > 0;
        return (
          <div className={"fgroup" + (gains ? " gains" : "")} key={g.category}>
            <div className="fgroup-h">
              <span className="fgroup-title">{g.category}</span>
              {gains ? (
                <span className="pill-new">+{g.proposed.length}</span>
              ) : (
                <span className="fgroup-count tnum">{shown.length}</span>
              )}
            </div>
            <ul className="fgroup-list">
              {shown.slice(0, 7).map((it) => (
                <li key={it.id} className={isProposed(it) ? "is-new" : ""}>
                  {isProposed(it) && <Icon name="sparkle" size={11} />}
                  {it.name}
                </li>
              ))}
              {shown.length > 7 && <li className="more">+{shown.length - 7} more</li>}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

/* ---- custom objects: the Ambition mirror ---- */
function ObjectEntities({ items, plane }: { items: Item[]; plane: Plane }) {
  const groups = groupByCategory(items, "custom_object");
  return (
    <div className="board-scroll">
      <div className={"board-note" + (plane === "after" ? " muted" : "")}>
        <Icon name="link" size={16} />
        <span>
          {plane === "before"
            ? "Pushed one-way from Ambition Cloud — data you display, not a system you own."
            : "Kept as a read-only mirror. Ownership moves to contacts, tags, fields & pipelines."}
        </span>
      </div>
      <div className="board-grid">
        {groups.map((g) => (
          <div className="entity" key={g.category}>
            <div className="entity-h">
              <Icon name="custom_object" size={16} />
              <span>{g.category}</span>
            </div>
            <div className="entity-count tnum">{g.today.length} fields</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ObjectBoard({
  objKey,
  items,
  pipelines,
  plane,
}: {
  objKey: string;
  items: Item[];
  pipelines: PipelineMeta[];
  plane: Plane;
}) {
  if (objKey === "tag") return <TagCloud items={items} plane={plane} />;
  if (objKey === "pipeline") return <PipelineFlow pipelines={pipelines} plane={plane} />;
  if (objKey === "custom_object") return <ObjectEntities items={items} plane={plane} />;
  return <FieldGroups items={items} objKey={objKey} plane={plane} />;
}
