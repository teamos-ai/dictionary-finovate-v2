import { useMemo, useState } from "react";
import type { Library, Item } from "../../types";
import { type Plane, isToday, byObject } from "../../ecosystem";
import { Icon } from "../Icon";

/* ============================================================================
 * Workflows — a GoHighLevel-style WORKFLOW MAP.
 *   BEFORE : the live workflows as a busy, loosely-grouped tangle of dots.
 *   AFTER  : the proposed partner-onboarding automation — ONE container: a
 *            connected WF-01 → 07 flow; click a step to expand its
 *            Trigger / Action / Stop inline (no side panel). The full board
 *            (every node, pan/zoom) lives behind the "Full screen" button.
 * Accent auto-flips grey(before) → Atlas Blue(after).
 * ========================================================================== */

/* The real category spine for the live workflows (BEFORE). */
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

/* The proposed partner-onboarding flow. */
export interface FlowNode {
  code: string;
  title: string;
  icon: string;
  stage: string;
  trigger: string;
  action: string;
  stop: string;
}
export const FLOW: FlowNode[] = [
  {
    code: "WF-01",
    title: "Enquiry capture",
    icon: "contact",
    stage: "01 New Enquiry",
    trigger: "Enquiry submission / manual enquiry classification.",
    action:
      "Create/update contact; tag Prospect; acknowledge; assign follow-up; transition only on application.",
    stop: "Transition only on application.",
  },
  {
    code: "WF-02",
    title: "Application creation",
    icon: "field",
    stage: "03 Application Received",
    trigger: "Application submission / controlled manual start.",
    action:
      "Create onboarding opportunity; record required fields; initialise checklist; confirm receipt (Email 1).",
    stop: "Receipt confirmed (Email 1).",
  },
  {
    code: "WF-03",
    title: "Documents & reminders",
    icon: "book",
    stage: "04 Documents Outstanding",
    trigger: "Application created / upload received / checklist changed.",
    action:
      "Recompute outstanding items (never stale); secure upload instructions + reminders on a business-day schedule.",
    stop: "No outstanding items remain.",
  },
  {
    code: "WF-04",
    title: "Approval & exceptions",
    icon: "check",
    stage: "05 Under Review",
    trigger: "All requirements verified / flagged.",
    action:
      "Create reviewer task (nominated staff only); route Approved / More-info / On-hold / Declined. No auto-approve.",
    stop: "No auto-approve — a reviewer decides.",
  },
  {
    code: "WF-05",
    title: "Partner welcome",
    icon: "sparkle",
    stage: "06 Approved / Activation",
    trigger: "Approval Status becomes Approved.",
    action:
      "Set Referrer Partner + Active; send welcome + marketing pack + portal links once (Email 3).",
    stop: "Sent once (Email 3).",
  },
  {
    code: "WF-06",
    title: "Training & activation",
    icon: "play",
    stage: "07 Active Referrer",
    trigger: "Approved broker created.",
    action:
      "Training invite; personal check-in; monitor first referral; stop the first-referral chase on success.",
    stop: "First referral achieved.",
  },
  {
    code: "WF-07",
    title: "Engagement & reactivation",
    icon: "arrow",
    stage: "07 Active Referrer",
    trigger: "Referral event / defined inactivity.",
    action:
      "Update First/Last Referral Date + engagement classification; trigger partner support.",
    stop: "Partner support triggered.",
  },
];

/* A small deterministic offset (stable across renders) for scattered dots. */
function hashInt(id: string, range: number): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(h) % range;
}

/* A fixed, faint "wiring" web behind the BEFORE tangle (decorative). */
const WEB_PATHS = [
  "M2,14 C28,4 36,38 64,22 S92,10 99,30",
  "M1,40 C22,48 44,20 60,42 S86,54 99,40",
  "M6,56 C30,44 40,60 68,48 S90,56 98,18",
  "M3,24 C34,30 50,8 72,30 S88,40 99,52",
  "M10,8 C26,26 54,26 70,10 S90,22 97,8",
];

export function WorkflowsPreview({ lib, plane }: { lib: Library; plane: Plane }) {
  const [sel, setSel] = useState(-1); // -1 = none expanded (collapsed by default)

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

  return (
    <div className="wpv-root">
      {plane === "before" ? (
        /* ---------------------------- BEFORE ------------------------------ */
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
      ) : (
        /* ----------------------------- AFTER ------------------------------ */
        <div className="wpv-after">
          <div className="wpv-head">
            <span className="wpv-eyebrow">
              <Icon name="sparkle" size={13} /> Partner onboarding automation
            </span>
            <span className="wpv-tally tnum">7 workflows · WF-01 → 07</span>
          </div>

          {/* ONE container: the connected flow; click a step to expand it inline */}
          <div className="wpv-rail">
            {FLOW.map((n, i) => {
              const on = sel === i;
              return (
                <div className="wpv-step" key={n.code}>
                  <button
                    type="button"
                    className={"wpv-card" + (on ? " is-active" : "")}
                    aria-expanded={on}
                    onClick={() => setSel(on ? -1 : i)}
                  >
                    <span className="wpv-card-ic">
                      <Icon name={n.icon} size={17} />
                    </span>
                    <span className="wpv-card-main">
                      <span className="wpv-card-top">
                        <span className="wpv-card-code">{n.code}</span>
                        <span className="wpv-card-title">{n.title}</span>
                      </span>
                      <span className="wpv-card-stage">
                        <Icon name="pipeline" size={11} /> {n.stage}
                      </span>
                    </span>
                    <span className="wpv-card-go">
                      <Icon name="chevdown" size={15} className={"wpv-caret" + (on ? " open" : "")} />
                    </span>
                  </button>

                  {on && (
                    <div className="wpv-card-detail">
                      <div className="wpv-field">
                        <div className="wpv-field-k">
                          <Icon name="bolt" size={11} /> Trigger
                        </div>
                        <div className="wpv-field-v">{n.trigger}</div>
                      </div>
                      <div className="wpv-field">
                        <div className="wpv-field-k">
                          <Icon name="layers" size={11} /> Action
                        </div>
                        <div className="wpv-field-v">{n.action}</div>
                      </div>
                      <div className="wpv-field">
                        <div className="wpv-field-k">
                          <Icon name="check" size={11} /> Stop
                        </div>
                        <div className="wpv-field-v">{n.stop}</div>
                      </div>
                    </div>
                  )}

                  {i < FLOW.length - 1 && (
                    <span className="wpv-conn" aria-hidden="true">
                      <svg width="22" height="30" viewBox="0 0 22 30" fill="none">
                        <line x1="11" y1="0" x2="11" y2="21" stroke="currentColor" strokeWidth="2" />
                        <path
                          d="M5 19.5 L11 27 L17 19.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="wpv-after-foot">
            <Icon name="link" size={13} />
            <span>
              Plus your <span className="tnum">{before.total}</span> existing workflows, rebuilt to
              fire on structure — not spelling. Open <b>Full screen</b> for the whole board.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
