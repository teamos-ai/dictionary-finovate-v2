import type { Item, Library } from "./types";

/** Load the static dictionary (real 723-entry audit data) from public/library.json. */
export async function loadLibrary(): Promise<Library> {
  const res = await fetch(`${import.meta.env.BASE_URL}library.json`);
  if (!res.ok) throw new Error(`library.json ${res.status}`);
  return (await res.json()) as Library;
}

/* ---------------- search ---------------- */
const STOP = new Set([
  "the", "a", "an", "for", "of", "to", "is", "what", "whats", "show", "me",
  "field", "fields", "merge", "tag", "custom", "value", "find", "get", "which",
  "how", "do", "i", "need", "want", "please", "where", "that", "this", "and",
]);

export function tokenize(q: string): string[] {
  return q
    .toLowerCase()
    .replace(/[{}]/g, " ")
    .split(/[^a-z0-9]+/)
    .filter((t) => t && !STOP.has(t));
}

export function rank(items: Item[], q: string): Item[] {
  const raw = q.toLowerCase().trim();
  if (!raw) return items;
  const toks = tokenize(q);
  const scored = items
    .map((it) => {
      const name = it.name.toLowerCase();
      const key = (it.fieldKey || it.copyValue || "").toLowerCase();
      const merge = (it.mergeTag || "").toLowerCase();
      const cat = it.category.toLowerCase();
      const opts = (Array.isArray(it.options) ? it.options : []).join(" ").toLowerCase();
      const note = (it.note || "").toLowerCase();
      let s = 0;
      if (name === raw) s += 300;
      if (name.startsWith(raw)) s += 140;
      if (name.includes(raw)) s += 80;
      if (key.includes(raw) || merge.includes(raw)) s += 70;
      if (cat.includes(raw)) s += 30;
      for (const t of toks) {
        if (name.includes(t)) s += 22;
        if (key.includes(t)) s += 16;
        if (cat.includes(t)) s += 10;
        if (opts.includes(t)) s += 8;
        if (note.includes(t)) s += 4;
      }
      return { it, s };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
  return scored.map((x) => x.it);
}

/* ---------------- clipboard ---------------- */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export function copyableOf(it: Item): string {
  return it.mergeTag || it.copyValue || it.fieldKey || it.name;
}
