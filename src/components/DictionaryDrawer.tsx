import { useId, useMemo, useState, type CSSProperties } from "react";
import type { Item } from "../types";
import { copyText, copyableOf, rank } from "../data";
import { isProposed } from "../ecosystem";
import { Icon } from "./Icon";

/**
 * The Dictionary as a tactile CARD-INDEX DRAWER (matching Tumai's reference):
 * a recessed tray of warm index cards with staggered subject tabs, pulled open
 * to read the field's details on a ruled face; a drawer front with a label
 * holder + cup pull below. Driven by the real field list (search + scroll),
 * one card per field. Styling lives in styles/drawer.css (the `.fq-*` classes).
 */

/** Subject tabs sit at three stations along the top edge, like a filing clerk staggers them. */
const STATIONS = [0.03, 0.24, 0.46];
const cardNo = (i: number) => `F.${String(i + 1).padStart(2, "0")}`;

/* A full colour system for the subject tabs: each category keeps its own hue, so
 * the tags read like real coloured index tabs (no more brown-on-brown that can't
 * be told apart). A curated, evenly-spaced hue set, picked deterministically from
 * the category name so the same category is always the same colour. */
const TAB_HUES = [214, 158, 32, 268, 338, 190, 46, 128, 288, 8, 236, 96];
function hueFor(cat?: string): number {
  if (!cat) return 214;
  let h = 0;
  for (let i = 0; i < cat.length; i++) h = (Math.imul(h, 31) + cat.charCodeAt(i)) >>> 0;
  return TAB_HUES[h % TAB_HUES.length];
}

function Card({ it, i, name }: { it: Item; i: number; name: string }) {
  const [copied, setCopied] = useState(false);
  const token = it.mergeTag || it.copyValue || it.fieldKey;
  const New = isProposed(it);
  const copyable = copyableOf(it);
  return (
    <details
      className="fq-card"
      name={name}
      style={{ "--tab-at": STATIONS[i % 3], "--tab-h": hueFor(it.category) } as CSSProperties}
    >
      <summary className="fq-edge">
        {it.category ? <span className="fq-tab">{it.category}</span> : null}
        <span className="fq-no">{cardNo(i)}</span>
        <span className="fq-q">{it.name}</span>
        {New ? <span className="fq-new">New</span> : null}
        <span className="fq-mark" aria-hidden="true" />
      </summary>
      <div className="fq-face">
        {it.note ? <p className="fq-a">{it.note}</p> : null}
        <p className="fq-metaline">
          Area <b>{it.category || "—"}</b>
          {it.type ? (
            <>
              {" · "}Type <b>{it.type}</b>
            </>
          ) : null}
        </p>
        {it.options && it.options.length > 0 ? (
          <p className="fq-metaline">
            Values <b>{it.options.slice(0, 8).join(", ")}{it.options.length > 8 ? ` +${it.options.length - 8}` : ""}</b>
          </p>
        ) : null}
        {token ? (
          <button
            type="button"
            className="fq-copy"
            onClick={async () => {
              const ok = await copyText(copyable);
              if (ok) {
                setCopied(true);
                setTimeout(() => setCopied(false), 1300);
              }
            }}
          >
            <Icon name={copied ? "check" : "copy"} size={13} />
            {copyable}
          </button>
        ) : null}
        <p className="fq-filed">
          Filed under {it.category || "—"} · {cardNo(i)}
        </p>
      </div>
    </details>
  );
}

export function DictionaryDrawer({
  items,
  label,
  newCount,
}: {
  items: Item[];
  label: string;
  newCount: number;
}) {
  const [q, setQ] = useState("");
  const ranked = useMemo(() => rank(items, q), [items, q]);
  const uid = useId();
  const name = `dd-${uid}`;
  return (
    <section className="fq">
      <div className="fq-search">
        <Icon name="search" size={15} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search ${label.toLowerCase()}…`}
          spellCheck={false}
          aria-label={`Search ${label}`}
        />
        <span className="fq-count">
          {ranked.length}
          {newCount > 0 ? (
            <>
              {" · "}
              <b>{newCount}</b> new
            </>
          ) : null}
        </span>
      </div>
      <div className="fq-drawer">
        <div className="fq-tray">
          {ranked.map((it, i) => (
            <Card key={it.id + "#" + i} it={it} i={i} name={name} />
          ))}
          {ranked.length === 0 ? <div className="fq-empty">No matches.</div> : null}
        </div>
        <div className="fq-front" aria-hidden="true">
          <span className="fq-holder">
            <span className="fq-holder-card">Dictionary · {label}</span>
          </span>
          <span className="fq-pull" />
        </div>
      </div>
    </section>
  );
}
