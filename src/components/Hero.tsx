import { useEffect, useRef } from "react";
import { createContourMap, type ContourMap } from "../map/contourMap";
import type { Plane } from "../ecosystem";
import { PlaneToggle } from "./PlaneToggle";
import { Icon } from "./Icon";

const CONTOUR: Record<Plane, string> = { before: "#9a9ca2", after: "#33488f" };
// the proposed plane turns the survey paper white (blueprint), matching the page
const PAPER: Record<Plane, string> = { before: "#F5F3EC", after: "#FFFFFF" };
const PAPER2: Record<Plane, string> = { before: "#FCFBF7", after: "#FFFFFF" };
const INK = "#14161B";

export function Hero({ plane, setPlane }: { plane: Plane; setPlane: (p: Plane) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const lp = useRef<HTMLCanvasElement>(null);
  const ctrl = useRef<ContourMap | null>(null);

  useEffect(() => {
    if (!host.current || !cv.current) return;
    ctrl.current = createContourMap(cv.current, lp.current, host.current, {
      paper: PAPER[plane],
      paper2: PAPER2[plane],
      ink: INK,
      contour: CONTOUR[plane],
    });
    return () => ctrl.current?.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    ctrl.current?.setColors({
      paper: PAPER[plane],
      paper2: PAPER2[plane],
      contour: CONTOUR[plane],
    });
  }, [plane]);

  return (
    <section className="hero" ref={host}>
      <canvas className="hero-map" ref={cv} aria-hidden="true" />
      <canvas className="hero-loupe" ref={lp} aria-hidden="true" />
      <div className="hero-inner">
        <div className="eyebrow">{plane === "before" ? "Current State" : "Proposed State"}</div>
        <h1 className="hero-title">
          {plane === "before" ? (
            <>
              Your Current <span className="accent">Ecosystem</span>
            </>
          ) : (
            <>
              The Proposed <span className="accent">Ecosystem</span>
            </>
          )}
        </h1>
        <p className="hero-sub">
          Every field, tag, value, pipeline and flow in your GoHighLevel — and the ecosystem it
          should be. Move the loupe over the map. Then flip the switch.
        </p>
        <div className="hero-actions">
          <PlaneToggle plane={plane} setPlane={setPlane} size="lg" />
        </div>
        <div className="hero-cue mono">
          <span className={"cue-dot " + (plane === "before" ? "is-before" : "is-after")} />
          {plane === "before" ? "You're looking at the current state" : "You're looking at the proposed state"}
        </div>
        <a className="hero-scroll" href="#contacts" aria-label="Start the audit">
          <Icon name="chevdown" size={18} />
        </a>
      </div>
    </section>
  );
}
