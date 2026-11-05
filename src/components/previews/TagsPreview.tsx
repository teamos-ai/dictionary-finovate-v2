import { useMemo, useState } from "react";
import type { Library, Item } from "../../types";
import { type Plane, isProposed, isToday, byObject } from "../../ecosystem";
import { Icon } from "../Icon";

/* ============================================================================
 * Tags — from an ungoverned "tag soup" to a governed taxonomy.
 *
 *  BEFORE  44 built tags in one jumbled cloud + the spelling-risk warning.
 *          (the real "unsubcribed"/"unsubscribed" typo pair is surfaced live)
 *  AFTER   the same universe resolves into 6 labelled, governed clusters;
 *          the 20 proposed tags glow + carry a "what it drives" blueprint hint.
 *
 *  Every tag, note and count traces to public/library.json.
 * ========================================================================== */

type GroupKey = "onboarding" | "source" | "asset" | "product" | "deal" | "existing";

interface GroupSpec {
  key: GroupKey;
  title: string;
  icon: string;
  governs: string; // one-line "what this cluster governs"
  match: (t: Item) => boolean; // membership predicate
  order?: string[]; // optional explicit order (else alphabetical)
}

const ONB_ORDER = [
  "partner-prospect",
  "partner-application",
  "partner-docs-outstanding",
  "partner-under-review",
  "partner-approved",
  "partner-active",
  "partner-engaged",
  "partner-on-hold",
];

const GROUPS: GroupSpec[] = [
  {
    key: "onboarding",
    title: "Onboarding stage",
    icon: "workflow",
    governs: "The partner journey — WF-01→07 · Broker Onboarding stages 01–08",
    match: (t) => t.name.startsWith("partner-"),
    order: ONB_ORDER,
  },
  {
    key: "source",
    title: "Lead source",
    icon: "link",
    governs: "Where the contact came from — stamped once at intake",
    match: (t) => t.name.startsWith("source-"),
    order: ["source-website", "source-manual"],
  },
  {
    key: "asset",
    title: "Asset type",
    icon: "custom_object",
    governs: "The asset class — routes the Asset Finance deal pipeline",
    match: (t) => t.name.startsWith("asset-type-"),
  },
  {
    key: "product",
    title: "Product",
    icon: "layers",
    governs: "The finance product — routes the Asset Finance deal pipeline",
    match: (t) => t.name.startsWith("product-"),
  },
  {
    key: "deal",
    title: "Deal status",
    icon: "pipeline",
    governs: "Deal milestones — drive deal-stage automation",
    match: (t) => t.name.startsWith("deal-") || t.name === "repeat-customer",
    order: ["deal-pre-approved", "deal-settled", "repeat-customer"],
  },
  {
    key: "existing",
    title: "Existing (kept)",
    icon: "tag",
    governs: "Your current tags — kept, now inside a governed system",
    match: (t) => isToday(t),
  },
];

/* What each proposed tag actually drives — blueprint-consistent hints. */
const DRIVES: Record<string, string> = {
  "partner-prospect": "Set by WF-01 · Broker Onboarding stage 01 New Enquiry",
  "partner-application": "Set by WF-02 · stage 03 Application Received",
  "partner-docs-outstanding": "Drives WF-03 document chase · stage 04 Documents Outstanding",
  "partner-under-review": "Set by WF-04 · stage 05 Under Review",
  "partner-approved": "Fires WF-05 Partner welcome · stage 06 Approved / Activation",
  "partner-active": "Set by WF-06 · stage 07 Active Referrer (portal access)",
  "partner-engaged": "WF-07 first-referral trigger · stage 07 Active Referrer",
  "partner-on-hold": "Suspends reminders · stage 08 On Hold / Declined",
  "source-website": "Stamped at intake · registration source = website",
  "source-manual": "Stamped at intake · registration source = manual entry",
  "asset-type-motor-vehicle": "Routes the Asset Finance pipeline · motor vehicle",
  "asset-type-equipment": "Routes the Asset Finance pipeline · plant & equipment",
  "asset-type-yellow-goods": "Routes the Asset Finance pipeline · yellow goods",
  "asset-type-marine": "Routes the Asset Finance pipeline · marine",
  "product-chattel-mortgage": "Routes the Asset Finance pipeline · chattel mortgage",
  "product-finance-lease": "Routes the Asset Finance pipeline · finance lease",
  "product-novated-lease": "Routes the Asset Finance pipeline · novated lease",
  "deal-pre-approved": "Drives deal-stage automation · submission cadence",
  "deal-settled": "Drives deal-stage automation · moves to retention + repeat",
  "repeat-customer": "Drives deal-stage automation · shortcuts the fact-find",
};

const GROUP_FALLBACK: Record<GroupKey, string> = {
  onboarding: "Drives the Broker Onboarding journey (WF-01→07).",
  source: "Stamped at intake (website vs manual).",
  asset: "Routes the Asset Finance deal pipeline.",
  product: "Routes the Asset Finance deal pipeline.",
  deal: "Drives deal-stage automation.",
  existing: "Fires on the tag name — now inside a governed system.",
};

/* Is the edit distance between a and b exactly 1? (cheap, no DP matrix) */
function isDistance1(a: string, b: string): boolean {
  if (a === b) return false;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else {
      i++;
      j++;
    }
  }
  edits += a.length - i + (b.length - j);
  return edits === 1;
}
const stripDigits = (s: string) => s.replace(/[0-9]/g, "");

/* stable, jumbled order so the "before" cloud reads as ungoverned */
function hash(s: string): number {
  let x = 0;
  for (let i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) >>> 0;
  return x;
}

function Hl({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="tpv-hl">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export function TagsPreview({ lib, plane }: { lib: Library; plane: Plane }) {
  const tags = useMemo(() => byObject(lib.items, "tag"), [lib]);

  const [query, setQuery] = useState("");
  // collapsed by default — hierarchy first; the buyer clicks a cluster to reveal its tags
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(GROUPS.map((g) => [g.key, false])),
  );
  const [pinned, setPinned] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);

  const newCount = useMemo(() => tags.filter(isProposed).length, [tags]);

  /* ---- before: the jumbled cloud + the live spelling-risk detector ---- */
  const soup = useMemo(() => {
    const built = tags.filter(isToday);
    return built.slice().sort((a, b) => hash(a.id) - hash(b.id));
  }, [tags]);

  const { riskMap, riskPairs } = useMemo(() => {
    const built = tags.filter(isToday);
    const map = new Map<string, string>(); // id -> the colliding tag's name
    const pairs: [string, string][] = [];
    for (let i = 0; i < built.length; i++) {
      for (let j = i + 1; j < built.length; j++) {
        const a = built[i];
        const b = built[j];
        if (stripDigits(a.name) !== stripDigits(b.name) && isDistance1(a.name, b.name)) {
          map.set(a.id, b.name);
          map.set(b.id, a.name);
          pairs.push([a.name, b.name]);
        }
      }
    }
    return { riskMap: map, riskPairs: pairs };
  }, [tags]);

  /* ---- after: the governed clusters ---- */
  const grouped = useMemo(
    () =>
      GROUPS.map((spec) => {
        const items = tags.filter(spec.match);
        const sorted = spec.order
          ? items.slice().sort((a, b) => {
              const ia = spec.order!.indexOf(a.name);
              const ib = spec.order!.indexOf(b.name);
              return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
            })
          : items.slice().sort((a, b) => a.name.localeCompare(b.name));
        return { spec, items: sorted };
      }),
    [tags],
  );

  const groupKeyOf = (t: Item): GroupKey => GROUPS.find((g) => g.match(t))?.key ?? "existing";
  const hintFor = (t: Item): string => DRIVES[t.name] ?? GROUP_FALLBACK[groupKeyOf(t)];

  const q = query.trim().toLowerCase();
  const matchQ = (t: Item) => !q || t.name.toLowerCase().includes(q);

  const focusId = hover ?? pinned;
  const focusTag = focusId ? tags.find((t) => t.id === focusId) ?? null : null;

  const allOpen = GROUPS.every((g) => open[g.key] ?? true);
  const toggleAll = () => {
    const next = !allOpen;
    setOpen(Object.fromEntries(GROUPS.map((g) => [g.key, next])));
  };

  const soupShown = soup.filter(matchQ);

  return (
    <div className="tpv-root" data-plane={plane}>
      {/* ---- screen header (reads like the GHL Tags screen) ---- */}
      <div className="tpv-top">
        <div className="tpv-screen">
          <div className="tpv-screen-title">
            <Icon name="tag" size={16} />
            <span className="tpv-h">Tags</span>
            <span className="tpv-count tnum">
              {plane === "before"
                ? `${soup.length} tags`
                : `${tags.length} tags · ${newCount} new`}
            </span>
          </div>
          {plane === "after" && (
            <button className="tpv-ghost-btn" onClick={toggleAll} type="button">
              <Icon name="layers" size={13} />
              {allOpen ? "Collapse all" : "Expand all"}
            </button>
          )}
        </div>

        <label className="tpv-search">
          <Icon name="search" size={15} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tags…"
            aria-label="Filter tags"
            spellCheck={false}
          />
          {query && (
            <button
              className="tpv-search-x"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              type="button"
            >
              <Icon name="close" size={13} />
            </button>
          )}
        </label>

        {plane === "before" ? (
          <div className="tpv-warn" role="note">
            <Icon name="warn" size={16} />
            <div className="tpv-warn-body">
              <p className="tpv-warn-main">
                Ungoverned — your automations fire on the tag NAME, so one rename or typo
                silently breaks a workflow.
              </p>
              {riskPairs.length > 0 && (
                <p className="tpv-warn-sub">
                  Already in your list: <b>"{riskPairs[0][0]}"</b> and{" "}
                  <b>"{riskPairs[0][1]}"</b> both exist — a workflow keyed to one silently skips
                  the other.
                </p>
              )}
            </div>
          </div>
        ) : (
          <Inspector
            focusTag={focusTag}
            pinnedHere={!!focusTag && focusTag.id === pinned}
            onUnpin={() => setPinned(null)}
            hintFor={hintFor}
          />
        )}
      </div>

      {/* ---- the tag universe ---- */}
      <div className="tpv-scroll">
        {plane === "before" ? (
          <div className="tpv-soup">
            {soupShown.map((t) => {
              const collide = riskMap.get(t.id);
              return (
                <span
                  key={t.id}
                  className={"tpv-chip is-muted" + (collide ? " is-risk" : "")}
                  title={
                    collide
                      ? `Looks like a duplicate of "${collide}" — automations keyed to the wrong spelling silently miss.`
                      : undefined
                  }
                >
                  {collide && <span className="tpv-risk-dot" aria-hidden="true" />}
                  <Icon name="tag" size={11} className="tpv-chip-ic" />
                  <Hl text={t.name} q={q} />
                </span>
              );
            })}
            {soupShown.length === 0 && (
              <p className="tpv-empty">No tags match "{query}".</p>
            )}
          </div>
        ) : (
          <div className="tpv-groups">
            {grouped.map(({ spec, items }) => {
              const shown = items.filter(matchQ);
              if (!shown.length) return null;
              const isOpen = q ? true : open[spec.key] ?? true;
              const proposed = spec.key !== "existing";
              return (
                <section
                  key={spec.key}
                  className={"tpv-cluster" + (proposed ? " is-proposed" : "")}
                >
                  <button
                    className="tpv-cluster-h"
                    onClick={() =>
                      setOpen((o) => ({ ...o, [spec.key]: !(o[spec.key] ?? true) }))
                    }
                    aria-expanded={isOpen}
                    type="button"
                  >
                    <span className="tpv-cluster-ico">
                      <Icon name={spec.icon} size={15} />
                    </span>
                    <span className="tpv-cluster-tt">
                      <span className="tpv-cluster-title">{spec.title}</span>
                      <span className="tpv-cluster-gov">{spec.governs}</span>
                    </span>
                    {proposed ? (
                      <span className="tpv-pill">
                        <Icon name="sparkle" size={11} />
                        {items.length} new
                      </span>
                    ) : (
                      <span className="tpv-kept tnum">{shown.length}</span>
                    )}
                    <Icon
                      name="chevdown"
                      size={15}
                      className={"tpv-caret" + (isOpen ? " open" : "")}
                    />
                  </button>

                  {isOpen && (
                    <div className="tpv-cluster-body">
                      {shown.map((t) => {
                        const isNew = isProposed(t);
                        return (
                          <button
                            key={t.id}
                            type="button"
                            className={
                              "tpv-chip" +
                              (isNew ? " is-new" : " is-muted") +
                              (focusId === t.id ? " is-focused" : "") +
                              (t.id === pinned ? " is-pinned" : "")
                            }
                            onMouseEnter={() => setHover(t.id)}
                            onMouseLeave={() => setHover((h) => (h === t.id ? null : h))}
                            onFocus={() => setHover(t.id)}
                            onBlur={() => setHover((h) => (h === t.id ? null : h))}
                            onClick={() => setPinned((p) => (p === t.id ? null : t.id))}
                            title={hintFor(t)}
                          >
                            <Icon name="tag" size={11} className="tpv-chip-ic" />
                            <Hl text={t.name} q={q} />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * The inspector strip — the "what it drives" popover, pinned to the top so it
 * is never clipped by the scroll container and works the same on touch.
 * ------------------------------------------------------------------------ */
function Inspector({
  focusTag,
  pinnedHere,
  onUnpin,
  hintFor,
}: {
  focusTag: Item | null;
  pinnedHere: boolean;
  onUnpin: () => void;
  hintFor: (t: Item) => string;
}) {
  if (!focusTag) {
    return (
      <div className="tpv-inspect is-empty">
        <span className="tpv-dot ok" aria-hidden="true" />
        <span className="tpv-inspect-prompt">
          Governed taxonomy — hover or tap a <b>new</b> tag to see the workflow and stage it
          drives.
        </span>
      </div>
    );
  }
  const isNew = isProposed(focusTag);
  return (
    <div className={"tpv-inspect" + (isNew ? " is-new" : " is-kept")}>
      <div className="tpv-inspect-row">
        <span className={"tpv-dot " + (isNew ? "new" : "kept")} aria-hidden="true" />
        <code className="tpv-inspect-name">{focusTag.name}</code>
        <span className={"tpv-state " + (isNew ? "new" : "kept")}>{isNew ? "NEW" : "KEPT"}</span>
        {pinnedHere && (
          <button className="tpv-unpin" onClick={onUnpin} aria-label="Unpin" type="button">
            <Icon name="close" size={12} />
          </button>
        )}
      </div>
      <p className="tpv-inspect-drives">{hintFor(focusTag)}</p>
      {focusTag.note && <p className="tpv-inspect-note">{focusTag.note}</p>}
    </div>
  );
}
