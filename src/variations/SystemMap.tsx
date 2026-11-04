import { motion } from "framer-motion";
import {
  GRAPH_EDGES,
  GRAPH_NODES,
  GRAPH_ZONES,
  nodeById,
  type ObjKey,
  type Plane,
  type Tone,
} from "../ecosystem";
import { Icon } from "../components/Icon";

const OBJ_TONE: Record<ObjKey, Tone[]> = {
  contact: ["people"],
  custom_object: ["records"],
  custom_value: ["governance"],
  tag: ["governance"],
  pipeline: ["pipeline"],
  workflow: ["automation"],
};

const TONE_ICON: Record<Tone, string> = {
  source: "link",
  people: "contact",
  records: "custom_object",
  pipeline: "pipeline",
  governance: "tag",
  automation: "workflow",
};

export function SystemMap({
  plane,
  activeObject,
  setPlane,
}: {
  plane: Plane;
  activeObject: ObjKey;
  setPlane: (p: Plane) => void;
}) {
  const hotTones = OBJ_TONE[activeObject];

  return (
    <div className="wrap">
      <section className="hero map-hero">
        <div className="hero-eyebrow">Asset financiers for Australia</div>
        <h1>
          {plane === "before" ? (
            <>
              This is your CRM <span className="accent">today</span>
            </>
          ) : (
            <>
              This is the <span className="accent">Finance OS</span> ecosystem
            </>
          )}
        </h1>
        <p className="hero-sub">
          {plane === "before"
            ? "One system, held together by a one-way data mirror and tags typed by hand. The gaps below are the pieces that don't exist yet."
            : "An owned spine: a two-track contact model, governed tags, and purpose-built pipelines for the finance you actually write."}
        </p>
        {plane === "before" && (
          <button className="map-cta" onClick={() => setPlane("after")}>
            See the Finance OS ecosystem <Icon name="arrow" size={16} />
          </button>
        )}
      </section>

      {/* desktop canvas */}
      <div className={"map-canvas card plane-" + plane} aria-hidden="false">
        <div className="map-plot">
        <svg className="map-edges" viewBox="0 0 100 64" preserveAspectRatio="none">
          {GRAPH_EDGES.map((e, i) => {
            const a = nodeById(e.from);
            const b = nodeById(e.to);
            const mx = (a.x + b.x) / 2;
            const d = `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
            const hidden = e.kind === "new" && plane === "before";
            return (
              <path
                key={i}
                d={d}
                className={`map-edge edge-${e.kind}`}
                style={{ opacity: hidden ? 0 : undefined }}
              />
            );
          })}
        </svg>

        {GRAPH_ZONES.map((z) => (
          <div key={z.name} className="zone-label" style={{ left: `${z.x}%` }}>
            {z.name}
          </div>
        ))}

        {GRAPH_NODES.map((n) => {
          const health = plane === "before" ? n.healthBefore : n.healthAfter;
          const ghost = plane === "before" && !n.onBefore;
          const isNew = plane === "after" && n.isNew;
          const hot = hotTones.includes(n.tone);
          const sub = plane === "before" ? n.subBefore : n.subAfter;
          return (
            <motion.div
              key={n.id}
              className={
                "map-node tone-" + n.tone + " h-" + health + (ghost ? " ghost" : "") + (isNew ? " new" : "") + (hot ? " hot" : "")
              }
              style={{ left: `${n.x}%`, top: `${(n.y / 64) * 100}%`, x: "-50%", y: "-50%" }}
              initial={false}
              animate={{ scale: isNew ? [0.9, 1.04, 1] : 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <span className="map-node-ic">
                <Icon name={TONE_ICON[n.tone]} size={15} />
              </span>
              <span className="map-node-txt">
                <span className="map-node-label">{n.label}</span>
                <span className="map-node-sub">{sub}</span>
              </span>
              {isNew && (
                <span className="map-new-badge">
                  <Icon name="sparkle" size={11} />
                </span>
              )}
            </motion.div>
          );
        })}
        </div>
      </div>

      {/* mobile stack */}
      <div className="map-stack">
        {GRAPH_ZONES.map((z) => {
          const nodes = GRAPH_NODES.filter((n) => n.zone === z.name);
          return (
            <div className="zone" key={z.name}>
              <div className="zone-h">{z.name}</div>
              {nodes.map((n) => {
                const health = plane === "before" ? n.healthBefore : n.healthAfter;
                const ghost = plane === "before" && !n.onBefore;
                const isNew = plane === "after" && n.isNew;
                const sub = plane === "before" ? n.subBefore : n.subAfter;
                return (
                  <div
                    key={n.id}
                    className={"map-node static tone-" + n.tone + " h-" + health + (ghost ? " ghost" : "") + (isNew ? " new" : "")}
                  >
                    <span className="map-node-ic">
                      <Icon name={TONE_ICON[n.tone]} size={15} />
                    </span>
                    <span className="map-node-txt">
                      <span className="map-node-label">{n.label}</span>
                      <span className="map-node-sub">{sub}</span>
                    </span>
                    {isNew && <span className="pill-new">New</span>}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="map-legend">
        <span className="lg lg-today">
          <i /> Live today
        </span>
        <span className="lg lg-weak">
          <i /> Fragile / dependency
        </span>
        <span className="lg lg-new">
          <i /> Added by Finance OS
        </span>
      </div>
    </div>
  );
}
