import type { Library } from "../../types";
import { type Plane } from "../../ecosystem";
import { ContactRecordGHL } from "../ContactRecordGHL";
import { PROPOSED_CONTACT_RECORD } from "../../data/proposedContact";

/* ============================================================================
 * ContactsPreview — the faithful GoHighLevel CONTACT RECORD panel on both planes.
 *   BEFORE (Current):  the real, messy record (many folders) — ContactRecordGHL.
 *   AFTER  (Proposed): the clean six-section record (Contact · Referrer ·
 *            Engagement Score · Reviews · General Info · Additional Info),
 *            folders collapsed, with a placeholder photo — so the client sees
 *            how simple it can look. Application data lives on the opportunity.
 * ========================================================================== */
export function ContactsPreview({ lib: _lib, plane }: { lib: Library; plane: Plane }) {
  return plane === "before" ? <ContactRecordGHL /> : <ContactRecordGHL record={PROPOSED_CONTACT_RECORD} />;
}
