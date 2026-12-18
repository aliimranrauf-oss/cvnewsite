import Link from "next/link";
import { redirect } from "next/navigation";
import { select, q } from "../../../../lib/outreach/db";
import { fmtFull } from "../../../../lib/outreach/logic";
import { getTeam, isOwner, roleLabel } from "../../../../lib/outreach/auth";
import { Chip, card, input } from "../ui";

export const metadata = { title: "Activity log" };

const WHAT = {
  created: "Added a lead", converted: "Added a lead from an enquiry", note: "Added a note", meeting: "Logged a meeting", call: "Logged a call", demo: "Logged a demo",
  status_change: "Changed status", assignment: "Changed owner", followup_set: "Set follow-up", details_edit: "Edited details", notes_edit: "Edited notes",
  temperature: "Set temperature", reply_seen: "Handled a reply", whatsapp_in: "Logged a WhatsApp reply",
  lead_deleted: "Deleted a lead", template_added: "Added a template", template_edited: "Edited a template", template_deleted: "Deleted a template",
  settings_changed: "Changed settings", team_renamed: "Renamed a team member", dnc_added: "Do-not-contact: added", dnc_removed: "Do-not-contact: removed",
  enquiry_status: "Updated an enquiry", enquiry_notes: "Edited enquiry notes", enquiry_assigned: "Assigned an enquiry",
};

/** Admin-only feed of everything the team did: who, what, which lead, when. */
export default async function Activity({ searchParams }) {
  if (!(await isOwner())) redirect("/admin/outreach");
  const sp = await searchParams;
  const who = /^[0-9a-f-]{36}$/i.test(sp.who || "") ? sp.who : "";
  const whoF = who ? `&actor_id=eq.${who}` : "";
  const [team, acts, msgs, aud] = await Promise.all([
    getTeam(),
    select("ot_activity", `select=id,type,actor_id,body,created_at,company_id,ot_companies(name)&order=created_at.desc&limit=200${whoF}`),
    select("ot_messages", `select=id,channel,direction,subject,sent_by,sent_at,company_id,ot_companies(name)&direction=eq.outbound&order=sent_at.desc&limit=200${who ? `&sent_by=eq.${who}` : ""}`),
    select("ot_audit", `order=created_at.desc&limit=200${whoF}`),   // empty until supabase/audit-log.sql has been run
  ]);
  const person = (id) => team.find((m) => m.id === id);
  const rows = [
    ...acts.map((a) => ({ key: `a${a.id}`, at: a.created_at, by: a.actor_id, what: WHAT[a.type] || a.type, lead: a.ot_companies?.name, leadId: a.company_id, detail: a.body })),
    ...msgs.map((m) => ({ key: `m${m.id}`, at: m.sent_at, by: m.sent_by, what: m.channel === "whatsapp" ? "Sent a WhatsApp message" : "Sent an email", lead: m.ot_companies?.name, leadId: m.company_id, detail: m.subject })),
    ...aud.map((x) => ({ key: `x${x.id}`, at: x.created_at, by: x.actor_id, what: WHAT[x.action] || x.action, lead: x.company_name, leadId: null, detail: x.detail })),
  ].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 300);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-2xl font-bold">Activity log</h1><p className="text-sm text-ink/65">Everything the team did, newest first. Only the Admin can see this page.</p></div>
        <form className="flex items-end gap-2" action="/admin/outreach/activity">
          <select name="who" defaultValue={who} className={`${input} !w-auto`}><option value="">Everyone</option>{team.map((m) => <option key={m.id} value={m.id}>{m.name} ({roleLabel(m.email)})</option>)}</select>
          <button className="rounded-full border border-brand bg-brand px-4 py-2 text-sm font-semibold text-white active:scale-95">Filter</button>
        </form>
      </div>
      {rows.length === 0 ? <p className={`${card} text-sm text-ink/70`}>Nothing recorded yet.</p> : (
        <div className={`${card} overflow-x-auto !p-0`}>
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead><tr className="border-b border-line text-xs uppercase text-ink/55"><th className="px-4 py-2.5">When</th><th>Who</th><th>What</th><th>Lead</th><th className="pr-4">Details</th></tr></thead>
            <tbody>
              {rows.map((r) => {
                const m = person(r.by);
                return (
                  <tr key={r.key} className="border-b border-line align-top last:border-0">
                    <td className="whitespace-nowrap px-4 py-2 text-xs text-ink/70">{fmtFull(r.at)}</td>
                    <td className="py-2 text-xs">{m ? <><b>{m.name}</b> <Chip tone={roleLabel(m.email) === "Admin" ? "amber" : "slate"}>{roleLabel(m.email)}</Chip></> : <span className="text-ink/40">System</span>}</td>
                    <td className="py-2 font-semibold">{r.what}</td>
                    <td className="py-2 text-xs">{r.leadId ? <Link href={`/admin/outreach/company/${r.leadId}`} className="font-semibold text-brand hover:underline">{r.lead || "Lead"}</Link> : r.lead || <span className="text-ink/40">—</span>}</td>
                    <td className="max-w-[320px] truncate py-2 pr-4 text-xs text-ink/65">{r.detail || ""}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
