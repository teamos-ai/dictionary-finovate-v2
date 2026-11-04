import type { Plane } from "../ecosystem";

/** The magic button — Current State ↔ Proposed State. Knob slides via [data-plane] on :root. */
export function PlaneToggle({
  plane,
  setPlane,
  size = "md",
}: {
  plane: Plane;
  setPlane: (p: Plane) => void;
  size?: "md" | "lg";
}) {
  return (
    <div className={"toggle" + (size === "lg" ? " toggle--lg" : "")} role="group" aria-label="Switch between the current state and the proposed state">
      <span className="toggle-knob" aria-hidden="true" />
      <button
        type="button"
        className="toggle-opt"
        data-side="before"
        aria-pressed={plane === "before"}
        onClick={() => setPlane("before")}
      >
        <span className="t-dot" aria-hidden="true" />
        <span>Current&nbsp;State</span>
      </button>
      <button
        type="button"
        className="toggle-opt"
        data-side="after"
        aria-pressed={plane === "after"}
        onClick={() => setPlane("after")}
      >
        <span className="t-dot" aria-hidden="true" />
        <span>Proposed&nbsp;State</span>
      </button>
    </div>
  );
}
