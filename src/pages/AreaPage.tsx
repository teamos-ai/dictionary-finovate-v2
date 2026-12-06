import { useMemo, useState } from "react";
import type { Library } from "../types";
import { byObject, isProposed, itemsOnPlane, type Plane } from "../ecosystem";
import type { Area } from "../nav";
import { DictionaryDrawer } from "../components/DictionaryDrawer";
import { AutomationFlowBoard } from "../components/AutomationFlowBoard";
import { WorkflowDictionary } from "../components/WorkflowDictionary";
import { PROPOSED_WORKFLOWS, PROPOSED_WF_TOTALS } from "../data/proposedWorkflows";
import { ghlFolderOf, folderRank } from "../data/contactRecord";
import { Icon } from "../components/Icon";
import { ContactsPreview } from "../components/previews/ContactsPreview";
import { PROPOSED_CONTACT_DICT_ITEMS } from "../data/proposedContact";
import { PROPOSED_TAGS } from "../data/proposedTags";
import { PROPOSED_CUSTOM_FIELD_ITEMS } from "../data/proposedCustomFields";
import { CustomFieldsPreview } from "../components/previews/CustomFieldsPreview";
import { TagsPreview } from "../components/previews/TagsPreview";
import { LinesPreview } from "../components/previews/LinesPreview";
import { WorkflowsPreview } from "../components/previews/WorkflowsPreview";

/** Dispatch to the right interactive GHL preview panel for this area. */
function AreaPreview({ area, lib, plane }: { area: Area; lib: Library; plane: Plane }) {
  switch (area.objectKey) {
    case "contact":
      return <ContactsPreview lib={lib} plane={plane} />;
    case "custom_object":
      return <CustomFieldsPreview lib={lib} plane={plane} />;
    case "tag":
      return <TagsPreview lib={lib} plane={plane} />;
    case "pipeline":
      return <LinesPreview lib={lib} plane={plane} />;
    case "workflow":
      return <WorkflowsPreview lib={lib} plane={plane} />;
    default:
      return null;
  }
}

export function AreaPage({
  lib,
  plane,
  area,
}: {
  lib: Library;
  plane: Plane;
  area: Area;
}) {
  const all = useMemo(() => byObject(lib.items, area.objectKey), [lib, area.objectKey]);
  const onPlane = useMemo(() => itemsOnPlane(all, plane), [all, plane]);
  // Contacts (Current): regroup the real field definitions under the GHL folders
  // the preview shows, so the dictionary matches the contact panel.
  const contactDict = useMemo(
    () =>
      onPlane
        .map((it) => ({ ...it, category: ghlFolderOf(it.name) }))
        .sort(
          (a, b) => folderRank(a.category) - folderRank(b.category) || a.name.localeCompare(b.name)
        ),
    [onPlane]
  );
  const newCount = all.filter(isProposed).length;
  const [boardOpen, setBoardOpen] = useState(false);

  const isPipeline = area.objectKey === "pipeline"; // full-width, no dictionary
  const isWorkflow = area.objectKey === "workflow"; // full-width preview + stacked dictionary
  const isContact = area.objectKey === "contact";
  const isTag = area.objectKey === "tag";
  const isValues = area.objectKey === "custom_object";

  /* the GoHighLevel preview panel; the workflow area gets a full-screen launcher */
  const previewCard = (expandable: boolean) => (
    <div className="preview card">
      <div className="pane-tab">
        <Icon name={area.icon} size={15} /> GoHighLevel · {area.label}
        {expandable && (
          <button type="button" className="pane-expand" onClick={() => setBoardOpen(true)}>
            <Icon name="expand" size={14} /> Full screen
          </button>
        )}
      </div>
      <div className="preview-body">
        <AreaPreview area={area} lib={lib} plane={plane} />
      </div>
    </div>
  );

  const dictionary =
    isWorkflow ? (
      /* Workflows: the dictionary holds the automation STRUCTURE (folders ·
       * published/unpublished · what runs inside), not field defs — the real
       * 62-workflow map on Current, the governed WF-01→07 flow on Proposed. */
      <WorkflowDictionary
        folders={plane === "after" ? PROPOSED_WORKFLOWS : undefined}
        totals={plane === "after" ? PROPOSED_WF_TOTALS : undefined}
        proposed={plane === "after"}
      />
    ) : isContact && plane === "before" ? (
      /* Current contacts: field definitions grouped under the same GHL folders
       * the contact panel shows, so the dictionary matches the preview. */
      <DictionaryDrawer items={contactDict} label="Contact fields" newCount={0} />
    ) : isContact && plane === "after" ? (
      /* Proposed contacts: the SAME fq card-index drawer as every other area (so it
       * matches the page theme + the preview height) — the eight-section fields, each
       * card tagged by its section with its plain-English definition as the note. */
      <DictionaryDrawer items={PROPOSED_CONTACT_DICT_ITEMS} label="Contact fields" newCount={0} />
    ) : isTag && plane === "after" ? (
      /* Proposed tags: the governed, deduplicated taxonomy (same fq drawer). */
      <DictionaryDrawer items={PROPOSED_TAGS} label="Tags" newCount={0} />
    ) : isValues && plane === "after" ? (
      /* Proposed custom fields: the governed ecosystem (Contact · Opportunity ·
       * Referrer · Seller), each card tagged by its object + section. */
      <DictionaryDrawer items={PROPOSED_CUSTOM_FIELD_ITEMS} label="Custom fields" newCount={0} />
    ) : (
      <DictionaryDrawer
        items={onPlane}
        label={area.label}
        newCount={plane === "after" ? newCount : 0}
      />
    );

  return (
    <section id={area.key} className="page area-section">
      <header className="page-head wrap">
        <div className="eyebrow">{plane === "before" && area.eyebrowBefore ? area.eyebrowBefore : area.eyebrow}</div>
        <h2 className="page-title">
          {area.title} <span className="accent">{area.accentWord}</span>
        </h2>
        <p className="page-sub">{plane === "before" ? area.subBefore : area.subAfter}</p>
      </header>

      {isPipeline ? (
        /* Pipelines — one full-width preview, current vs proposed via the toggle */
        <div className="solo wrap">{previewCard(false)}</div>
      ) : isWorkflow ? (
        /* Workflows — full-width preview (with the infinity-board launcher), the
         * dictionary stacked full-width beneath it */
        <div className="stack wrap">
          {previewCard(true)}
          <section className="stack-dict">{dictionary}</section>
        </div>
      ) : (
        /* Everything else — the 50-50 split: dictionary | live preview */
        <div className="split wrap">
          <section className="split-left">{dictionary}</section>
          <section className="split-right">{previewCard(false)}</section>
        </div>
      )}

      {boardOpen && isWorkflow && (
        /* Full-screen draggable ReactFlow automation graph — the real structure
         * on Current, the governed WF-01→07 flow on Proposed (same engine). */
        <AutomationFlowBoard
          onClose={() => setBoardOpen(false)}
          folders={plane === "after" ? PROPOSED_WORKFLOWS : undefined}
          totals={plane === "after" ? PROPOSED_WF_TOTALS : undefined}
          proposed={plane === "after"}
        />
      )}
    </section>
  );
}
