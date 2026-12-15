import { NextResponse } from "next/server";
import { isAdmin } from "../../../../lib/outreach/auth";
import { select, update } from "../../../../lib/outreach/db";
import { csvEscape } from "../../../../lib/outreach/normalize";

export const dynamic = "force-dynamic";

// Full CSV backup: one row per message, with company details. Companies without messages get one row too.
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  const [companies, contacts, messages, team, activity] = await Promise.all([
    select("ot_companies", "order=created_at.asc&limit=100000"),
    select("ot_contacts", "limit=100000"),
    select("ot_messages", "order=sent_at.asc&limit=100000"),
    select("ot_team", "limit=100"),
    select("ot_activity", "type=in.(note,meeting,call,demo)&order=created_at.asc&limit=100000"),
  ]);
  const who = Object.fromEntries(team.map((t) => [t.id, t.name]));
  const notesBy = {};
  for (const a of activity) (notesBy[a.company_id] ||= []).push(`[${a.created_at.slice(0, 10)} ${who[a.actor_id] || ""} ${a.type}] ${a.body}`);
  const cIdx = Object.fromEntries(companies.map((c) => [c.id, c]));
  const emails = {}, phones = {};
  for (const c of contacts) ((c.type === "email" ? emails : phones)[c.company_id] ||= []).push(c.value);
  const head = ["company", "domain", "status", "temperature", "emails", "whatsapp", "next_followup_at", "followup_count", "notes", "contact_name", "country", "industry", "source", "services", "assigned_to", "next_action", "quote_value", "internal_timeline_notes", "msg_sent_by", "msg_channel", "msg_direction", "msg_sent_at", "msg_subject", "msg_body"];
  const lines = [head.join(",")];
  const base = (c) => [c.name, c.domain, c.status, c.temperature, (emails[c.id] || []).join("; "), (phones[c.id] || []).join("; "), c.next_followup_at, c.followup_count, c.notes, c.contact_name, c.country, c.industry, c.source, (c.services || []).join("; "), who[c.assigned_to] || "", c.next_action, c.quote_value, (notesBy[c.id] || []).join(" | ")];
  const withMsgs = new Set();
  for (const m of messages) { const c = cIdx[m.company_id]; if (!c) continue; withMsgs.add(c.id); lines.push([...base(c), who[m.sent_by] || "", m.channel, m.direction, m.sent_at, m.subject, m.body].map(csvEscape).join(",")); }
  for (const c of companies) if (!withMsgs.has(c.id)) lines.push([...base(c), "", "", "", "", "", ""].map(csvEscape).join(","));
  await update("ot_settings", "id=eq.1", { last_export_at: new Date().toISOString() });
  return new NextResponse("\uFEFF" + lines.join("\n"), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="outreach-backup-${new Date().toISOString().slice(0, 10)}.csv"` } });
}
