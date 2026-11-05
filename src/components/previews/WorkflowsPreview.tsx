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

function hashInt(id: string, range: number): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(h) % range;
}

const WEB_PATHS = [
  "M2,14 C28,4 36,38 64,22 S92,10 99,30",
  "M1,40 C22,48 44,20 60,42 S86,54 99,40",
  "M6,56 C30,44 40,60 68,48 S90,56 98,18",
  "M3,24 C34,30 50,8 72,30 S88,40 99,52",
  "M10,8 C26,26 54,26 70,10 S90,22 97,8",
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

          <div className="wpv-tangle">
            <svg className="wpv-web" viewBox="0 0 100 62" preserveAspectRatio="none" aria-hidden="true">
              {WEB_PATHS.map((d, i) => (
                <path key={i} d={d} vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            <div className="wpv-cats">
              {before.groups.map((g) => (
                <div className="wpv-cat" key={g.category}>
                  <div className="wpv-cat-h">
                    <span className="wpv-cat-name">{g.category}</span>
                    <span className="wpv-cat-n tnum">{g.items.length}</span>
                  </div>
                  <div className="wpv-cat-dots">
                    {g.items.map((it) => (
                      <span className="wpv-dot" key={it.id} style={{ marginTop: hashInt(it.id, 11) + "px" }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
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

        <div className="wpv-after-foot">
          <Icon name="link" size={13} />
          <span>
            Plus your <span className="tnum">{before.total}</span> existing workflows, rebuilt to fire
            on structure — not spelling. Open <b>Full screen</b> for the whole board.
          </span>
        </div>
      </div>
    </div>
  );
}
