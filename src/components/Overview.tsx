import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Library } from "../types";
import { byObject, isProposed, objectCounts, totals, type Plane } from "../ecosystem";
import { AREAS, type Area } from "../nav";
import GlassFolder, { type ArtRecipe, type FolderFile } from "./GlassFolder";

/* ============================================================================
 * Overview — the five audit layers as beautiful, on-brand GLASS FOLDERS.
 * Each folder is one section (Contacts · Custom Values · Tags · Pipelines ·
 * Workflows); its files are real items from that section; its back-panel art is
 * a generated gradient in the page's own palette. Switch the plane and the
 * folders switch with it: tired greys for the current state, Atlas-Blue for the
 * proposed one. Click a file (or open the folder) to jump into that section.
 * ========================================================================== */

/* current state — one tired grey recipe, varied only by seed */
const GREY: ArtRecipe = {
  style: "streak",
  colors: ["#edecec", "#d4d4d6", "#acadb1", "#83848a", "#5d5e63", "#9a9b9f", "#e8e8e9"],
  scale: 0.7,
  warp: 1.7,
  angle: -0.4,
  gloss: 0.12,
  veins: 0,
};

/* proposed state — the Atlas-Blue family, one hue per section, all on brand */
const BRAND_AFTER: Record<string, ArtRecipe> = {
  contact: {
    style: "streak",
    colors: ["#eef2f9", "#adb6d2", "#5c6da5", "#33488f", "#1f2b56", "#5c6da5", "#eef2f9"],
    scale: 0.7, warp: 1.5, angle: -0.5, gloss: 0.22, veins: 0,
  },
  custom_object: {
    style: "marble",
    colors: ["#0f1830", "#1f2b56", "#33488f", "#5c6da5", "#8591bc", "#cdd6ea", "#f2f5fb"],
    scale: 0.66, warp: 3.0, angle: 0.6, gloss: 0.5, veins: 0.4,
  },
  tag: {
    style: "marble",
    colors: ["#141a33", "#28356a", "#4756a0", "#6f7fc0", "#aeb8de", "#dfe6f5", "#ffffff"],
    scale: 0.72, warp: 3.4, angle: 1.9, gloss: 0.48, veins: 0.4,
  },
  pipeline: {
    style: "streak",
    colors: ["#f2f5fb", "#c3cde6", "#8591bc", "#4a5a9a", "#2a3a74", "#5c6da5", "#e9edf7"],
    scale: 0.68, warp: 1.7, angle: 0.3, gloss: 0.26, veins: 0,
  },
  workflow: {
    style: "marble",
    colors: ["#0b1226", "#1f2b56", "#33488f", "#5c6da5", "#92a2c8", "#d2dcf0", "#ffffff"],
    scale: 0.64, warp: 3.2, angle: -0.4, gloss: 0.52, veins: 0.5,
  },
};

const SEEDS: Record<string, number> = { contact: 3, custom_object: 11, tag: 7, pipeline: 19, workflow: 5 };
const UNIT: Record<string, string> = {
  contact: "fields",
  custom_object: "fields",
  tag: "tags",
  pipeline: "pipelines",
  workflow: "workflows",
};

const cleanName = (s: string) => s.replace(/\s*\(proposed\)\s*/i, "").trim();

/** A few real items from a section, to sit inside its folder. */
function filesFor(a: Area, lib: Library, plane: Plane): FolderFile[] {
  if (a.objectKey === "pipeline") {
    const pipes = lib.meta.pipelines ?? [];
    const shown = plane === "after" ? pipes : pipes.filter((p) => p.status === "live");
    const out = shown.slice(0, 5).map((p) => ({
      name: cleanName(p.name),
      meta: `${p.stages?.length ?? 0} stages`,
    }));
    return out.length ? out : [{ name: "No pipeline", meta: "—" }];
  }
  const items = byObject(lib.items, a.objectKey);
  const proposed = items.filter(isProposed);
  const base = plane === "after" && proposed.length ? proposed : items;
  const out = base.slice(0, 5).map((it) => ({
    name: it.name,
    meta: it.category || it.type || undefined,
  }));
  return out.length ? out : [{ name: "—", meta: undefined }];
}

export function Overview({ lib, plane }: { lib: Library; plane: Plane }) {
  const counts = useMemo(() => objectCounts(lib.items), [lib]);
  const tot = useMemo(() => totals(lib.items), [lib]);
  const pipes = lib.meta.pipelines || [];
  const pipeBefore = pipes.filter((p) => p.status === "live").length;
  const pipeAfter = pipes.length;

  // measure the row so exactly five folders sit across the desktop width
  const rowRef = useRef<HTMLDivElement>(null);
  const [fw, setFw] = useState(268);
  useLayoutEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const measure = () => {
      const cw = el.clientWidth;
      const w = Math.floor((cw - 18 * 4) / 5);
      setFw(Math.max(206, Math.min(300, w)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const jump = (key: string) => document.getElementById(key)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section className="overview wrap">
      <div className="overview-head">
        <div className="eyebrow">The audit, in five layers</div>
        <h2 className="overview-title">
          {plane === "before" ? (
            <>
              Your CRM, <span className="accent">as it runs today.</span>
            </>
          ) : (
            <>
              Your CRM, <span className="accent">rebuilt in five layers.</span>
            </>
          )}
        </h2>
        <p className="overview-sub">
          <span className="tnum mono">{tot.before}</span> live records today.{" "}
          {plane === "after" && (
            <>
              <b className="tnum mono accent">+{tot.delta}</b> proposed.{" "}
            </>
          )}
          Open a folder, or click a file to inspect it.
        </p>
      </div>

      <div className="overview-folders" ref={rowRef}>
        {AREAS.map((a, i) => {
          const c = counts.find((x) => x.key === a.objectKey);
          const isPipe = a.objectKey === "pipeline";
          const n = isPipe
            ? plane === "before" ? pipeBefore : pipeAfter
            : c ? (plane === "before" ? c.before : c.after) : 0;
          const delta = isPipe ? pipeAfter - pipeBefore : c ? c.delta : 0;
          const metaLine =
            plane === "after" && delta > 0
              ? `${n} ${UNIT[a.objectKey]} · +${delta}`
              : `${n} ${UNIT[a.objectKey]}`;
          return (
            <GlassFolder
              key={a.key + plane}
              label={a.label}
              meta={metaLine}
              width={fw}
              tone="light"
              action="none"
              art={plane === "before" ? GREY : BRAND_AFTER[a.objectKey]}
              seed={SEEDS[a.objectKey] ?? 3}
              files={filesFor(a, lib, plane)}
              appearDelay={i * 90}
              onActivate={() => jump(a.key)}
              onFileSelect={() => jump(a.key)}
            />
          );
        })}
      </div>
    </section>
  );
}
