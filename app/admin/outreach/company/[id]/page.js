import { notFound } from "next/navigation";
import { select, q } from "../../../../../lib/outreach/db";
import { today, fmtDate, fmtDateTime, STATUSES } from "../../../../../lib/outreach/logic";
import { setStatus, setFollowupDate, saveNotes, setTemperature, markSent, markReplied, closeLead, deleteCompany, markOpened } from "../../actions";
import { buildDrafts } from "../../../../../lib/outreach/drafts";
import { Badge, ChannelTag, card, input, label } from "../../ui";
import { SubmitButton, NavButton, FollowUpChannel } from "../../Buttons";
import CopyTemplate from "./CopyTemplate";

export default async function Company({ params }) {
  const { id } = await params;
  const [c] = await select("ot_companies", `id=eq.${q(id)}`);
  if (!c) notFound();
  const [contacts, messages, templates] = await Promise.all([
    select("ot_contacts", `company_id=eq.${c.id}&order=created_at.asc`),
    select("ot_messages", `company_id=eq.${c.id}&order=sent_at.desc&limit=500`),
    select("ot_templates", "select=id,name,channel,subject,body&order=name.asc"),
  ]);
  const wa = contacts.find((x) => x.type === "whatsapp");
  const em = contacts.find((x) => x.type === "email");
  const followup = c.last_contacted_at != null;
  const lastMail = messages.find((m) => m.channel === "email");
  const drafts = buildDrafts({ templates, company: c.name, domain: c.domain, followup, n: c.followup_count + 1, lastEmailSubject: lastMail?.subject });
  const hid = <input type="hidden" name="id" value={c.id} />;
  const sel = (n, opts, cur) => <select name={n} defaultValue={cur || ""} className={`${input} !w-auto`}>{opts.map((o) => <option key={o} value={o}>{o ? o.replace(/_/g, " ") : "—"}</option>)}</select>;

  return (
    <div className="space-y-5">
      <div className={card}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">{c.name} <Badge status={c.status} /></h1>
            <p className="text-sm text-ink/60">{c.domain ? <a href={`https://${c.domain}`} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">{c.domain}</a> : "no website"} · added {fmtDate(c.created_at)} · follow-ups sent: {c.followup_count}</p>
            <p className="mt-1 text-sm">{contacts.map((x) => <span key={x.id} className="mr-3"><ChannelTag channel={x.type} /> {x.value}</span>)}</p>
          </div>
          {c.unread_reply && <form action={markOpened}>{hid}<SubmitButton doneText="Seen">Mark reply as seen</SubmitButton></form>}
        </div>

        <div className="mt-4 flex flex-wrap items-end gap-4 border-t border-line pt-4">
          <form action={setStatus} className="flex items-end gap-2">{hid}<div><span className={label}>Status</span>{sel("status", STATUSES, c.status)}</div><SubmitButton doneText="Saved">Save</SubmitButton></form>
          <form action={setTemperature} className="flex items-end gap-2">{hid}<div><span className={label}>Temperature</span>{sel("temperature", ["", "hot", "warm", "cold"], c.temperature)}</div><SubmitButton doneText="Saved">Save</SubmitButton></form>
          <form action={setFollowupDate} className="flex items-end gap-2">{hid}<div><span className={label}>Next follow-up</span><input type="date" name="date" defaultValue={c.next_followup_at || ""} min={today()} className={`${input} !w-auto`} /></div><SubmitButton doneText="Saved">Save</SubmitButton></form>
        </div>

        <div className="mt-4 rounded-xl border border-line bg-paper p-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/60">{followup ? `Send follow-up #${c.followup_count + 1}` : "Send first message"}</p>
          <div className="flex flex-wrap items-center gap-2">
            <FollowUpChannel channel="email" contact={em?.value} draft={drafts.email} companyId={c.id} action={markSent} label={followup ? "Follow up by Email" : "Email this lead"} />
            <FollowUpChannel channel="whatsapp" contact={wa?.value} draft={drafts.whatsapp} companyId={c.id} action={markSent} label={followup ? "Follow up by WhatsApp" : "WhatsApp this lead"} />
            <NavButton href={`/admin/outreach/whatsapp?company=${c.id}${wa ? `&number=${encodeURIComponent(wa.value)}` : ""}`}>Log WhatsApp by hand</NavButton>
          </div>
          <p className="mt-2 text-[11px] text-ink/50">Opens Gmail / WhatsApp with the message already written. After you send it, press the amber button so the next follow-up date moves forward.</p>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <form action={markReplied}>{hid}<SubmitButton variant="ok" doneText="Replied">Mark replied</SubmitButton></form>
          <form action={closeLead}>{hid}<SubmitButton doneText="Closed">Close lead</SubmitButton></form>
        </div>
      </div>

      <div className={card}>
        <h2 className="mb-2 font-bold">Copy a template</h2>
        <CopyTemplate templates={templates} company={c.name} domain={c.domain || ""} />
      </div>

      <form action={saveNotes} className={card}>{hid}
        <label className={label}>Notes</label>
        <textarea name="notes" rows={3} defaultValue={c.notes || ""} className={input} />
        <SubmitButton className="mt-2" doneText="Saved">Save notes</SubmitButton>
      </form>

      <div className={card}>
        <h2 className="mb-3 font-bold">Timeline</h2>
        {messages.length === 0 && <p className="text-sm text-ink/60">No messages yet.</p>}
        <div className="space-y-2">
          {messages.map((m) => (
            <details key={m.id} className={`rounded-xl border p-3 ${m.direction === "inbound" ? "border-emerald-200 bg-emerald-50/50" : "border-line"}`}>
              <summary className="flex flex-wrap items-center gap-2 text-sm">
                <b className={m.direction === "inbound" ? "text-emerald-700" : ""}>{m.direction === "inbound" ? "← Received" : "→ Sent"}</b>
                <ChannelTag channel={m.channel} /> <span className="text-ink/60">{fmtDateTime(m.sent_at)}</span>
                <span className="truncate">{m.subject || m.body.replace(/\s+/g, " ").slice(0, 90)}</span>
              </summary>
              <pre className="mt-2 whitespace-pre-wrap font-sans text-sm text-ink/85">{m.body || "(no text)"}</pre>
              <p className="mt-1 text-[11px] text-ink/50">source: {m.source}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <form action={setStatus}>{hid}<input type="hidden" name="status" value="do_not_contact" /><SubmitButton variant="danger" confirmText="Mark this company as Do not contact? Follow-ups will stop.">Mark Do not contact</SubmitButton></form>
        <form action={deleteCompany}>{hid}<SubmitButton variant="ghost" confirmText="Delete this company and ALL its message history? This cannot be undone." pendingText="Deleting…" doneText="Deleted">Delete company and history</SubmitButton></form>
      </div>
    </div>
  );
}
