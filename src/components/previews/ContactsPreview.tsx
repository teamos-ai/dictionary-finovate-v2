import type { Library } from "../../types";
import { type Plane } from "../../ecosystem";
import { ContactRecordGHL } from "../ContactRecordGHL";
import { PROPOSED_CONTACT_RECORD } from "../../data/proposedContact";

/* ============================================================================
 * ContactsPreview — the faithful GoHighLevel CONTACT RECORD panel on both planes.
 *   BEFORE (Current):  the real, messy record (many folders) — ContactRecordGHL.
 *   AFTER  (Proposed): the eight-section record approved 6 Dec 2026
 *            (Contact · Relationships · Customer Profile · Financial Overview ·
 *            Engagement · Reviews & Feedback · Preferences & Consent ·
 *            Source & System), folders collapsed, with a placeholder photo.
 *            Fee, reward and lifecycle stay off the contact. Business name,
 *            ABN and address stay on the linked company.
 * ========================================================================== */
export function ContactsPreview({ lib: _lib, plane }: { lib: Library; plane: Plane }) {
  return plane === "before" ? <ContactRecordGHL /> : <ContactRecordGHL record={PROPOSED_CONTACT_RECORD} />;
}
