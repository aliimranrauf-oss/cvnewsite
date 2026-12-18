// Activity timeline writer. Every important action (status change, note, assignment, meeting...) goes here
// so the team can see who did what and when.
import { insert } from "./db";

export async function logActivity(companyId, type, actor, { body = null, data = {} } = {}) {
  if (!companyId) return null;
  const { row } = await insert("ot_activity", { company_id: companyId, type, actor_id: actor?.id || null, body, data });
  return row;
}

/**
 * Audit trail for things that are not part of one lead's timeline (deleting a lead, settings, templates,
 * do-not-contact list, enquiries). Needs the ot_audit table (supabase/audit-log.sql). If that table does not
 * exist yet this quietly does nothing, so nothing else breaks.
 */
export async function audit(actor, action, { companyId = null, companyName = null, detail = null } = {}) {
  try {
    await insert("ot_audit", { actor_id: actor?.id || null, actor_email: actor?.email || null, action, company_id: companyId, company_name: companyName, detail });
  } catch {}
}
