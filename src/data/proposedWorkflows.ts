// Proposed-plane workflow data, reshaped from the existing WF-01→07 flow
// (InfinityBoard's FLOW) into the same folder → workflow → steps structure the
// Current automation map/board use — so the Proposed plane can reuse the exact
// same preview + full-screen engine. No new facts: steps are split from each
// node's action, the stop condition becomes the final step. Proposed plane only.
import type { CurrentWfFolder } from "./currentWorkflows";
import { FLOW } from "../components/InfinityBoard";

const toSteps = (action: string, stop: string): string[] => {
  const parts = action
    .split(/;\s*/)
    .map((s) => s.trim().replace(/\.$/, ""))
    .filter(Boolean);
  return [...parts, `Stop — ${stop.replace(/\.$/, "")}`];
};

export const PROPOSED_WORKFLOWS: CurrentWfFolder[] = [
  {
    folder: "Broker Onboarding",
    live: FLOW.length,
    draft: 0,
    workflows: FLOW.map((n) => {
      const steps = toSteps(n.action, n.stop);
      return {
        name: `${n.code} · ${n.title}`,
        status: "live" as const,
        nSteps: steps.length,
        steps,
        note: `${n.stage} — fires on ${n.trigger.replace(/\.$/, "").toLowerCase()}.`,
      };
    }),
  },
];

export const PROPOSED_WF_TOTALS = {
  workflows: FLOW.length,
  live: FLOW.length,
  draft: 0,
  folders: PROPOSED_WORKFLOWS.length,
};
