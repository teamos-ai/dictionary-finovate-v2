import { useMemo } from "react";
import type { Library } from "../types";
import { objectCounts, totals, type Plane } from "../ecosystem";
import { AREAS } from "../nav";
import { Icon } from "./Icon";

export function Overview({ lib, plane }: { lib: Library; plane: Plane }) {
  const counts = useMemo(() => objectCounts(lib.items), [lib]);
  const tot = useMemo(() => totals(lib.items), [lib]);
  // Lines = pipeline COUNT (not stage count), so "6 → 8" reads true.
  const pipes = lib.meta.pipelines || [];
  const pipeBefore = pipes.filter((p) => p.status === "live").length;
  const pipeAfter = pipes.length;

  return (
    <section className="overview wrap">
      <div className="overview-head">
        <div className="eyebrow">The audit, in five layers</div>
        <h2 className="overview-title">
          {plane === "before" ? (
            <>
              Your CRM, <span className="accent">as it runs today.</span>
            </>
          ) : (
            <>
              Your CRM, <span className="accent">rebuilt in five layers.</span>
            </>
          )}
        </h2>
        <p className="overview-sub">
          <span className="tnum mono">{tot.before}</span> live records today ·{" "}
          <b className="tnum mono accent">+{tot.delta}</b> proposed. Open any layer to inspect it.
        </p>
      </div>

      <div className="overview-grid">
        {AREAS.map((a) => {
          const c = counts.find((x) => x.key === a.objectKey);
          const isPipe = a.objectKey === "pipeline";
          const n = isPipe
            ? plane === "before" ? pipeBefore : pipeAfter
            : c ? (plane === "before" ? c.before : c.after) : 0;
          const delta = isPipe ? pipeAfter - pipeBefore : c ? c.delta : 0;
          return (
            <a key={a.key} href={`#${a.key}`} className="ov-card">
              <span className="ov-ic">
                <Icon name={a.icon} size={20} />
              </span>
              <span className="ov-label">{a.label}</span>
              <span className="ov-count tnum mono">
                {n}
                {delta > 0 && <span className="ov-up"> +{delta}</span>}
              </span>
              <span className="ov-go">
                Inspect <Icon name="arrow" size={15} />
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
