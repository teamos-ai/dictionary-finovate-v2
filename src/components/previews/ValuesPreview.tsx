import { useMemo, useState } from "react";
import type { Library, Item } from "../../types";
import { type Plane, isProposed, isToday, byObject } from "../../ecosystem";
import { Icon } from "../Icon";
import { copyText } from "../../data";

/* ============================================================================
 * Custom Values — a real GoHighLevel "Settings · Custom Values" table.
 *   BEFORE  → 22 live account values + 59 empty review-site templates collapsed
 *             under one muted, expandable row. Amber note: it's clutter.
 *   AFTER   → 5 governed partner-programme links glow in at the TOP (copyable),
 *             the review templates show a "Retiring" chip, green note.
 * The merge tag is the product: every row's {{ custom_values.key }} copies.
 * ========================================================================== */

const REVIEW_CAT = "Review-site template (empty)";
const isReview = (it: Item) => it.category === REVIEW_CAT;
const tagOf = (it: Item) => it.mergeTag || it.copyValue || it.name;

type Variant = "normal" | "new" | "retire";

/** The copyable merge-tag chip — the selling point. Flips to a check for ~1.2s. */
function CopyTag({ it, variant }: { it: Item; variant: Variant }) {
  const [copied, setCopied] = useState(false);
  const tag = tagOf(it);
  const tone = variant === "new" ? " is-new" : variant === "retire" ? " is-mute" : "";
  return (
    <button
      type="button"
      className={"vpv-copy" + tone + (copied ? " is-copied" : "")}
      title={`Copy ${tag}`}
      aria-label={`Copy merge field ${tag}`}
      onClick={async () => {
        const ok = await copyText(it.mergeTag || it.copyValue || it.name);
        if (ok) {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1200);
        }
      }}
    >
      <span className="vpv-tag">{tag}</span>
      <Icon name={copied ? "check" : "copy"} size={13} className="vpv-copy-ic" />
    </button>
  );
}

function ValueRow({ it, variant }: { it: Item; variant: Variant }) {
  return (
    <div
      className={
        "vpv-row" +
        (variant === "new" ? " is-new" : variant === "retire" ? " is-retire" : "")
      }
    >
      <div className="vpv-cell-name">
        {variant === "new" && <Icon name="sparkle" size={13} className="vpv-spark" />}
        <span className="vpv-name" title={it.name}>
          {it.name}
        </span>
        {variant === "new" && <span className="vpv-badge">New</span>}
      </div>
      <CopyTag it={it} variant={variant} />
    </div>
  );
}

export function ValuesPreview({ lib, plane }: { lib: Library; plane: Plane }) {
  const [query, setQuery] = useState("");
  const [reviewOpen, setReviewOpen] = useState(false);

  const { proposed, real, review } = useMemo(() => {
    const all = byObject(lib.items, "custom_value");
    return {
      proposed: all.filter(isProposed), // 5 recommended partner links
      real: all.filter((it) => isToday(it) && !isReview(it)), // 22 live values
      review: all.filter((it) => isToday(it) && isReview(it)), // 59 empty templates
    };
  }, [lib]);

  const after = plane === "after";
  const q = query.trim().toLowerCase();
  const searching = q !== "";
  const match = (it: Item) =>
    !q || it.name.toLowerCase().includes(q) || tagOf(it).toLowerCase().includes(q);

  const proposedShown = after ? proposed.filter(match) : [];
  const realShown = real.filter(match);
  const reviewShown = review.filter(match);
  const reviewExpanded = reviewOpen || searching;
  const showReview = searching ? reviewShown.length > 0 : review.length > 0;

  const total = (after ? proposed.length : 0) + real.length + review.length; // 81 → 86
  const anyShown = proposedShown.length + realShown.length + reviewShown.length > 0;

  return (
    <div className={"vpv-root" + (after ? " vpv-after" : " vpv-before")}>
      {/* GHL settings page header */}
      <div className="vpv-head">
        <div className="vpv-head-id">
          <span className="vpv-head-ic">
            <Icon name="custom_value" size={17} />
          </span>
          <span className="vpv-head-txt">
            <span className="vpv-crumb">Settings · Custom Values</span>
            <span className="vpv-title">Custom Values</span>
          </span>
        </div>
        <span className="vpv-count">
          {total}
          <span className="vpv-count-u"> values</span>
        </span>
      </div>

      {/* GHL toolbar: search + add */}
      <div className="vpv-toolbar">
        <div className="vpv-search">
          <Icon name="search" size={15} className="vpv-search-ic" />
          <input
            className="vpv-search-in"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search custom values…"
            spellCheck={false}
            aria-label="Search custom values"
          />
          {query && (
            <button
              type="button"
              className="vpv-search-x"
              aria-label="Clear search"
              onClick={() => setQuery("")}
            >
              <Icon name="close" size={13} />
            </button>
          )}
        </div>
        <div className="vpv-add" aria-hidden="true">
          <Icon name="plus" size={14} />
          <span>Add Custom Value</span>
        </div>
      </div>

      {/* The before/after story note (hidden while searching) */}
      {!searching &&
        (after ? (
          <div className="vpv-note vpv-note--good">
            <Icon name="sparkle" size={15} className="vpv-note-ic" />
            <span>
              Five governed links added for the partner programme; the empty templates retired.
            </span>
          </div>
        ) : (
          <div className="vpv-note vpv-note--warn">
            <Icon name="warn" size={15} className="vpv-note-ic" />
            <span>
              Most values are empty review-site templates — clutter your merges scroll past.
            </span>
          </div>
        ))}

      {/* The table */}
      <div className="vpv-table">
        <div className="vpv-colhead">
          <span>Name</span>
          <span className="vpv-colhead-r">Merge field</span>
        </div>

        {proposedShown.length > 0 && (
          <div className="vpv-proposed">
            {proposedShown.map((it) => (
              <ValueRow key={it.id} it={it} variant="new" />
            ))}
          </div>
        )}

        {realShown.map((it) => (
          <ValueRow key={it.id} it={it} variant="normal" />
        ))}

        {showReview && (
          <div className={"vpv-review" + (reviewExpanded ? " is-open" : "")}>
            <button
              type="button"
              className="vpv-review-sum"
              aria-expanded={reviewExpanded}
              onClick={() => setReviewOpen((o) => !o)}
            >
              <Icon name="chevron" size={14} className="vpv-review-caret" />
              <span className={"vpv-review-label" + (after ? " is-strike" : "")}>
                Review-site templates (unused)
              </span>
              <span className="vpv-review-n">· {review.length}</span>
              {after && <span className="vpv-retire">Retiring · {review.length}</span>}
            </button>
            {reviewExpanded && (
              <div className="vpv-review-body">
                {(searching ? reviewShown : review).map((it) => (
                  <ValueRow key={it.id} it={it} variant={after ? "retire" : "normal"} />
                ))}
              </div>
            )}
          </div>
        )}

        {searching && !anyShown && (
          <div className="vpv-empty">No custom values match “{query}”.</div>
        )}
      </div>
    </div>
  );
}
