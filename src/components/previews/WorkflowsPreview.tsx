import { useMemo } from "react";
import type { Library, Item } from "../../types";
import { type Plane, isToday, byObject } from "../../ecosystem";
import { Icon } from "../Icon";
import { InfinityBoard } from "../InfinityBoard";

/* ============================================================================
 * Workflows — a GoHighLevel automation view.
 *   BEFORE : the live workflows as a busy, loosely-grouped tangle of dots (the mess).
 *   AFTER  : the proposed partner-onboarding automation as a MACRO MAP — the whole
 *            ecosystem, zoomable/pannable in the preview; "Full screen" steps into
 *            the detailed paper-blueprint board (triggers / actions / stops).
 * ========================================================================== */

const CATEGORY_ORDER = [
  "Ambition Cloud Bridge",
  "B2C Lifecycle",
  "Booking & Discovery",
  "Campaigns / EDMs",
  "Customer Referral (refer-a-friend)",
  "Lead Acquisition & Nurture",
  "List Hygiene",
  "Reactivation",
  "Reviews & Reputation",
  "System / Triggers",
  "Other",
];

export function WorkflowsPreview({ lib, plane }: { lib: Library; plane: Plane }) {
  const before = useMemo(() => {
    const built = byObject(lib.items, "workflow").filter(isToday);
    const map = new Map<string, Item[]>();
    for (const it of built) {
      const a = map.get(it.category);
      if (a) a.push(it);
      else map.set(it.category, [it]);
    }
    const groups: { category: string; items: Item[] }[] = [];
    for (const c of CATEGORY_ORDER) {
      const a = map.get(c);
      if (a) {
        groups.push({ category: c, items: a });
        map.delete(c);
      }
    }
    for (const [c, a] of map) groups.push({ category: c, items: a });
    return { groups, total: built.length };
  }, [lib]);

  if (plane === "before") {
    return (
      <div className="wpv-root">
        <div className="wpv-before">
          <div className="wpv-head">
            <span className="wpv-eyebrow">
              <Icon name="workflow" size={13} /> Current workflows
            </span>
            <span className="wpv-tally tnum">
              {before.total} live · {before.groups.length} groups
            </span>
          </div>

          <div className="wpv-note">
            <Icon name="warn" size={15} />
            <span>
              Dozens of workflows, many triggered by the fragile tag names — so a typo quietly
              stops the journey.
            </span>
          </div>

          <div className="wpv-boardwrap">
            <InfinityBoard mode="inline" />
          </div>
        </div>
      </div>
    );
  }

  /* AFTER — the macro automation map, inline + zoomable; Full screen for detail */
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
