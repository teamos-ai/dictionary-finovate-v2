import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Item } from "../types";
import { copyText, copyableOf, rank } from "../data";
import { isProposed } from "../ecosystem";
import { Icon } from "./Icon";

function Row({ it }: { it: Item }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const token = it.mergeTag || it.copyValue || it.fieldKey;
  const New = isProposed(it);
  return (
    <div className={"dict-row" + (New ? " is-new" : "") + (open ? " open" : "")}>
      <button className="dict-row-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className={"dict-ic " + (it.object === "tag" ? "tone-neutral" : "tone-brand")}>
          <Icon name={it.object} size={16} />
        </span>
        <span className="dict-name">{it.name}</span>
        {token && <span className="dict-key mono">{token}</span>}
        {New ? <span className="chip chip--new">New</span> : null}
        <span className="dict-caret">
          <Icon name="chevdown" size={15} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="dict-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="dict-body-in">
              {it.note && <p className="dict-note">{it.note}</p>}
              <div className="dict-meta">
                <span className="dict-meta-k">Area</span>
                <span className="dict-meta-v">{it.category}</span>
                {it.type && (
                  <>
                    <span className="dict-meta-k">Type</span>
                    <span className="dict-meta-v">{it.type}</span>
                  </>
                )}
              </div>
              {it.options && it.options.length > 0 && (
                <div className="dict-opts">
                  {it.options.slice(0, 10).map((o) => (
                    <span key={o} className="opt">
                      {o}
                    </span>
                  ))}
                  {it.options.length > 10 && <span className="opt opt-more">+{it.options.length - 10}</span>}
                </div>
              )}
              {token && (
                <button
                  className="copy-btn"
                  onClick={async () => {
                    const ok = await copyText(copyableOf(it));
                    if (ok) {
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1300);
                    }
                  }}
                >
                  <Icon name={copied ? "check" : "copy"} size={14} />
                  <span className="mono">{copyableOf(it)}</span>
                  <span className="copy-hint">{copied ? "Copied" : "Copy"}</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Dictionary({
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
  return (
    <div className="dict">
      <div className="dict-head">
        <div className="dict-search">
          <Icon name="search" size={16} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`Search ${label.toLowerCase()}…`}
            spellCheck={false}
          />
          {q && (
            <button className="dict-clear" onClick={() => setQ("")} aria-label="Clear">
              <Icon name="close" size={14} />
            </button>
          )}
        </div>
        <div className="dict-count tnum">
          {ranked.length}
          {newCount > 0 && <span className="dict-count-new"> · {newCount} new</span>}
        </div>
      </div>
      <div className="dict-list">
        {ranked.map((it, i) => (
          <Row key={it.id + "#" + i} it={it} />
        ))}
        {ranked.length === 0 && <div className="dict-empty">No matches.</div>}
      </div>
    </div>
  );
}
