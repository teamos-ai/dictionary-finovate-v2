import { useMemo, useState } from "react";
import type { Library, Item } from "../../types";
import { type Plane, isProposed, isToday, byObject } from "../../ecosystem";
import { Icon } from "../Icon";
import { PROPOSED_TAGS } from "../../data/proposedTags";

/* ============================================================================
 * Tags — from an ungoverned "tag soup" to a governed taxonomy.
 *
 *  BEFORE  44 built tags in one jumbled cloud + the spelling-risk warning.
 *          (the real "unsubcribed"/"unsubscribed" typo pair is surfaced live)
 *  AFTER   a governed taxonomy of 86 canonical tags in 11 labelled clusters —
 *          source, forms, lifecycle, deal, the full broker-referral journey,
 *          asset, product, nurture, automation, consent & webinar; each glows +
 *          carries a "what it drives" blueprint hint.
 *
 *  Every tag, note and count traces to public/library.json.
 * ========================================================================== */

type GroupKey =
  | "source"
  | "form"
  | "lifecycle"
  | "deal"
  | "partner"
  | "asset"
  | "product"
  | "nurture"
  | "flow"
  | "consent"
  | "webinar";

interface GroupSpec {
  key: GroupKey;
  title: string;
  icon: string;
  governs: string; // one-line "what this cluster governs"
}

/* The governed taxonomy clusters (proposed plane) — aligned to the seven-pipeline
 * ecosystem, forms and automation. Tags match by their `category` (= group key). */
const GROUPS: GroupSpec[] = [
  { key: "source", title: "Lead source", icon: "link", governs: "Where the contact came from — stamped once at intake." },
  { key: "form", title: "Form submission", icon: "task", governs: "Which form they completed — fires the matching journey." },
  { key: "lifecycle", title: "Lifecycle", icon: "contact", governs: "What the contact is right now — one at a time." },
  { key: "deal", title: "Deal stage", icon: "pipeline", governs: "The asset-finance deal's state — drives 3 Application / 4 Settlements." },
  { key: "partner", title: "Partner & referral", icon: "building", governs: "The full broker-referral onboarding lifecycle — 1 Referrals." },
  { key: "asset", title: "Asset type", icon: "custom_object", governs: "The asset class — routes the Asset Finance deal." },
  { key: "product", title: "Product", icon: "layers", governs: "The finance product — routes the deal." },
  { key: "nurture", title: "Nurture & sequences", icon: "workflow", governs: "Sequence membership — subscribed to or completed an automation." },
  { key: "flow", title: "Automation state", icon: "bolt", governs: "Comms & sequence state — drives follow-up automation." },
  { key: "consent", title: "Consent & comms", icon: "lock", governs: "Consent gates — govern every outbound send." },
  { key: "webinar", title: "Webinar", icon: "play", governs: "The webinar play — under 0 Lead Gen & Qualify." },
];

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
  const tags = useMemo(
    () => (plane === "after" ? PROPOSED_TAGS : byObject(lib.items, "tag")),
    [lib, plane]
  );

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

  const { riskMap } = useMemo(() => {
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
    () => GROUPS.map((spec) => ({ spec, items: tags.filter((t) => t.category === spec.key) })),
    [tags],
  );

  const hintFor = (t: Item): string => t.note ?? "";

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
                : `${tags.length} tags`}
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

        {plane === "before" ? null : (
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
              return (
                <section key={spec.key} className="tpv-cluster is-proposed">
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
                    <span className="tpv-kept tnum">{shown.length}</span>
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
