import type { Library } from "../../types";
import { type Plane } from "../../ecosystem";
import { Icon } from "../Icon";
import { InfinityBoard } from "../InfinityBoard";
import { CurrentAutomationMap } from "../CurrentAutomationMap";

/* ============================================================================
 * Workflows preview.
 *   BEFORE (Current): the REAL GoHighLevel automation structure — 15 folders,
 *            62 workflows, each marked published / unpublished, drill into each
 *            automation's definition + what's built + flow (CurrentAutomation).
 *            No pipelines, no proposed/asset-finance flow here.
 *   AFTER  (Proposed): the proposed partner-onboarding macro map
 *            (InfinityBoard · WF-01 → 07) — unchanged, do not touch.
 * ========================================================================== */
export function WorkflowsPreview({ lib: _lib, plane }: { lib: Library; plane: Plane }) {
  if (plane === "before") {
    return (
      <div className="wpv-root">
        <CurrentAutomationMap mode="inline" />
      </div>
    );
  }

  /* AFTER — the proposed macro automation map, inline + zoomable (unchanged). */
  return (
    <div className="wpv-root">
      <div className="wpv-after">
        <div className="wpv-head">
          <span className="wpv-eyebrow">
            <Icon name="sparkle" size={13} /> Partner onboarding automation
          </span>
          <span className="wpv-tally tnum">7 workflows · WF-01 → 07</span>
        </div>

        <div className="wpv-boardwrap">
          <InfinityBoard mode="inline" />
        </div>
      </div>
    </div>
  );
}
