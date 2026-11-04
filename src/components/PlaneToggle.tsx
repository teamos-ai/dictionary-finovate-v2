import type { Plane } from "../ecosystem";

/** The magic button — Current GHL ↔ Finance OS. Knob slides via [data-plane] on :root. */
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
    <div className={"toggle" + (size === "lg" ? " toggle--lg" : "")} role="group" aria-label="Switch between the current system and the Finance OS build">
      <span className="toggle-knob" aria-hidden="true" />
      <button
        type="button"
        className="toggle-opt"
        data-side="before"
        aria-pressed={plane === "before"}
        onClick={() => setPlane("before")}
      >
        <span className="t-dot" aria-hidden="true" />
        <span>Current&nbsp;GHL</span>
      </button>
      <button
        type="button"
        className="toggle-opt"
        data-side="after"
        aria-pressed={plane === "after"}
        onClick={() => setPlane("after")}
      >
        <span className="t-dot" aria-hidden="true" />
        <span>Finance&nbsp;OS</span>
      </button>
    </div>
  );
}
