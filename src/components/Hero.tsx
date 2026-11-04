import { useEffect, useRef } from "react";
import { createContourMap, type ContourMap } from "../map/contourMap";
import type { Plane } from "../ecosystem";
import { PlaneToggle } from "./PlaneToggle";
import { Icon } from "./Icon";

const CONTOUR: Record<Plane, string> = { before: "#9a9ca2", after: "#33488f" };
const PAPER = "#F5F3EC";
const PAPER2 = "#FCFBF7";
const INK = "#14161B";

export function Hero({ plane, setPlane }: { plane: Plane; setPlane: (p: Plane) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const lp = useRef<HTMLCanvasElement>(null);
  const ctrl = useRef<ContourMap | null>(null);

  useEffect(() => {
    if (!host.current || !cv.current) return;
    ctrl.current = createContourMap(cv.current, lp.current, host.current, {
      paper: PAPER,
      paper2: PAPER2,
      ink: INK,
      contour: CONTOUR[plane],
    });
    return () => ctrl.current?.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    ctrl.current?.setColors({ contour: CONTOUR[plane] });
  }, [plane]);

  return (
    <section className="hero" ref={host}>
      <canvas className="hero-map" ref={cv} aria-hidden="true" />
      <canvas className="hero-loupe" ref={lp} aria-hidden="true" />
      <div className="hero-inner">
        <div className="eyebrow">Finovate · GoHighLevel ecosystem audit</div>
        <h1 className="hero-title">
          Inspect the map.
          <br />
          See the system <span className="accent">you should run.</span>
        </h1>
        <p className="hero-sub">
          Every field, tag, value, line and flow in your GoHighLevel — and the Finance&nbsp;OS
          ecosystem it should be. Move the loupe over the map. Then flip the switch.
        </p>
        <div className="hero-actions">
          <PlaneToggle plane={plane} setPlane={setPlane} size="lg" />
        </div>
        <div className="hero-cue mono">
          <span className={"cue-dot " + (plane === "before" ? "is-before" : "is-after")} />
          {plane === "before" ? "You're looking at Finovate today" : "You're looking at the Finance OS build"}
        </div>
        <a className="hero-scroll" href="#contacts" aria-label="Start the audit">
          <Icon name="chevdown" size={18} />
        </a>
      </div>
    </section>
  );
}
