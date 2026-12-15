// Activity timeline writer. Every important action (status change, note, assignment, meeting...) goes here
// so both partners can see who did what and when.
import { insert } from "./db";

export async function logActivity(companyId, type, actor, { body = null, data = {} } = {}) {
  if (!companyId) return null;
  const { row } = await insert("ot_activity", { company_id: companyId, type, actor_id: actor?.id || null, body, data });
  return row;
}
