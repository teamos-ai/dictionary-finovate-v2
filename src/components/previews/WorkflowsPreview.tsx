import type { Library } from "../../types";
import { type Plane } from "../../ecosystem";
import { CurrentAutomationMap } from "../CurrentAutomationMap";
import { PROPOSED_WORKFLOWS, PROPOSED_WF_TOTALS } from "../../data/proposedWorkflows";

/* ============================================================================
 * Workflows preview — the SAME inline folder → automation → step drill on both
 * planes (CurrentAutomationMap), themed by the plane:
 *   BEFORE (Current):  the real GoHighLevel structure — 15 folders, 62 workflows.
 *   AFTER  (Proposed): the governed Broker Onboarding flow — WF-01 → 07, one
 *            spine, reshaped into the same folder/step structure.
 * The full-screen draggable map (AutomationFlowBoard) is launched from AreaPage
 * with the matching dataset.
 * ========================================================================== */
export function WorkflowsPreview({ lib: _lib, plane }: { lib: Library; plane: Plane }) {
  const isAfter = plane === "after";
  return (
    <div className="wpv-root">
      <CurrentAutomationMap
        folders={isAfter ? PROPOSED_WORKFLOWS : undefined}
        totals={isAfter ? PROPOSED_WF_TOTALS : undefined}
        proposed={isAfter}
      />
    </div>
  );
}
