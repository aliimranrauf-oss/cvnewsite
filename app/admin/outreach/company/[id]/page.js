import { notFound } from "next/navigation";
import { select, q } from "../../../../../lib/outreach/db";
import { today, fmtDate, fmtDateTime, fmtFull, getSettings, localToIso } from "../../../../../lib/outreach/logic";
import { STATUSES, SERVICES, LEAD_SOURCES, TEMPLATE_CATEGORIES, label as statusLabel, looksLikeOptOut } from "../../../../../lib/outreach/constants";
import { getActor, getTeam, isOwner, roleLabel } from "../../../../../lib/outreach/auth";
import { suggestNext } from "../../../../../lib/outreach/rules";
import { aiConfigured } from "../../../../../lib/outreach/ai";
import { sendConfigured } from "../../../../../lib/outreach/send";
import { setStatus, setFollowupDate, saveNotes, setTemperature, markSent, markReplied, closeLead, deleteCompany, markOpened, assignLead, saveDetails, addNote } from "../../actions";
import { buildDrafts } from "../../../../../lib/outreach/drafts";
import { OFFER } from "../../../../../lib/outreach/servicecopy";
import { Badge, ChannelTag, Chip, card, input, label } from "../../ui";
import { SubmitButton, NavButton, FollowUpChannel } from "../../Buttons";
import CopyTemplate from "./CopyTemplate";
import Composer from "./Composer";
import WhatsAppComposer from "./WhatsAppComposer";

export default async function Company({ params, searchParams }) {
  const { id } = await params;
  const { to } = await searchParams;
  const startOfToday = encodeURIComponent(localToIso(`${today()}T00:00`));
  const [[c], contacts, messages, templates, activity, team, actor, settings, sentRows, owner] = await Promise.all([
    select("ot_companies", `id=eq.${q(id)}`),
    select("ot_contacts", `company_id=eq.${q(id)}&order=created_at.asc`),
    select("ot_messages", `company_id=eq.${q(id)}&order=sent_at.desc&limit=500`),
    select("ot_templates", "select=id,name,channel,subject,body,category,service&order=name.asc"),
    select("ot_activity", `company_id=eq.${q(id)}&order=created_at.desc&limit=300`),
    getTeam(), getActor(), getSettings(),
    select("ot_messages", `select=id&channel=eq.email&direction=eq.outbound&status=eq.sent&sent_at=gte.${startOfToday}&limit=2000`),
    isOwner(),
  ]);
  if (!c) notFound();
  const nameOf = (id) => team.find((x) => x.id === id)?.name;
  const whoIs = (id) => { const m = team.find((x) => x.id === id); return m ? `${m.name} (${roleLabel(m.email)})` : null; };
  const born = [...activity].reverse().find((a) => a.type === "created" || a.type === "converted");   // who added the lead, and when
  const hint = suggestNext(c, messages, today());
  const emailTemplates = templates.filter((t) => t.channel === "email");
  const timeline = [
    ...messages.map((m) => ({ kind: "msg", at: m.sent_at, m })),
    ...activity.map((a) => ({ kind: "act", at: a.created_at, a })),
  ].sort((x, y) => new Date(y.at) - new Date(x.at));
  const lastAct = timeline[0];   // newest thing on this lead and who did it
  const lastBy = lastAct ? (lastAct.kind === "act" ? lastAct.a.actor_id : lastAct.m.direction === "outbound" ? lastAct.m.sent_by : null) : null;
  const wa = contacts.find((x) => x.type === "whatsapp");
  const em = contacts.find((x) => x.type === "email");
  const followup = c.last_contacted_at != null;
  const lastMail = messages.find((m) => m.channel === "email");
  const drafts = buildDrafts({ templates, company: c.name, domain: c.domain, followup, n: c.followup_count + 1, lastEmailSubject: lastMail?.subject, services: c.services });
  const hid = <input type="hidden" name="id" value={c.id} />;
  const sel = (n, opts, cur, fmt = (o) => (o ? o.replace(/_/g, " ") : "—")) => <select name={n} defaultValue={cur || ""} className={`${input} !w-auto`}>{opts.map((o) => <option key={o} value={o}>{fmt(o)}</option>)}</select>;
  const tones = { red: "border-red-300 bg-red-50 text-brick", amber: "border-amber-300 bg-amber-50 text-amber-900", blue: "border-sky-200 bg-sky-50 text-sky-900" };
  const actIcon = { note: "📝", meeting: "🤝", call: "📞", demo: "🖥", status_change: "🔁", assignment: "👤", followup_set: "⏰", created: "✨", converted: "📥", optout_flag: "⚠️" };
  const actLabel = { note: "Note", meeting: "Meeting", call: "Call", demo: "Demo" };

  return (
    <div className="space-y-5">
      <div className={card}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">{c.name} <Badge status={c.status} /></h1>
            <p className="text-sm text-ink/60">{c.contact_name ? <b className="text-ink/80">{c.contact_name} · </b> : null}{c.domain ? <a href={`https://${c.domain}`} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">{c.domain}</a> : "no website"} · added {fmtFull(born?.created_at || c.created_at)}{nameOf(born?.actor_id) ? ` by ${nameOf(born.actor_id)}` : ""} · follow-ups sent: {c.followup_count}</p>
            <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs">
              {nameOf(c.assigned_to) ? <Chip tone="blue">Owner: {nameOf(c.assigned_to)}</Chip> : <Chip tone="amber">Unassigned</Chip>}
              {(c.services || []).map((x) => <Chip key={x}>{x}</Chip>)}{c.country && <Chip>{c.country}</Chip>}{c.industry && <Chip>{c.industry}</Chip>}{c.source && <Chip>via {c.source}</Chip>}
              {c.quote_value ? <Chip tone="green">Value {Number(c.quote_value).toLocaleString("en-GB")}</Chip> : null}
            </p>
            {lastAct && <p className="mt-1 text-xs text-ink/60">Last activity: {fmtFull(lastAct.at)}{whoIs(lastBy) ? <> by <b className="text-ink/80">{whoIs(lastBy)}</b></> : null}</p>}
            <p className="mt-1 text-sm">{contacts.map((x) => <span key={x.id} className="mr-3"><ChannelTag channel={x.type} /> {x.value}</span>)}</p>
          </div>
          {c.unread_reply && <form action={markOpened}>{hid}<SubmitButton doneText="Seen">Mark reply as seen</SubmitButton></form>}
        </div>

        {hint && <p className={`mt-3 rounded-xl border px-3 py-2 text-sm font-medium ${tones[hint.tone]}`}>💡 {hint.text}</p>}
        {c.next_action && <p className="mt-2 text-sm"><b>Next action:</b> {c.next_action}</p>}

        <div className="mt-4 flex flex-wrap items-end gap-4 border-t border-line pt-4">
          <form action={setStatus} className="flex items-end gap-2">{hid}<div><span className={label}>Status</span>{sel("status", STATUSES, c.status, statusLabel)}</div><SubmitButton doneText="Saved">Save</SubmitButton></form>
          <form action={assignLead} className="flex items-end gap-2">{hid}<div><span className={label}>Owner</span><select name="assigned_to" defaultValue={c.assigned_to || ""} className={`${input} !w-auto`}><option value="">Unassigned</option>{team.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></div><SubmitButton doneText="Saved">Save</SubmitButton></form>
          <form action={setTemperature} className="flex items-end gap-2">{hid}<div><span className={label}>Temperature</span>{sel("temperature", ["", "hot", "warm", "cold"], c.temperature)}</div><SubmitButton doneText="Saved">Save</SubmitButton></form>
          <form action={setFollowupDate} className="flex items-end gap-2">{hid}<div><span className={label}>Next follow-up</span><input type="date" name="date" defaultValue={c.next_followup_at || ""} min={c.next_followup_at && c.next_followup_at < today() ? c.next_followup_at : today()} className={`${input} !w-auto`} /></div><SubmitButton doneText="Saved">Save</SubmitButton></form>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <form action={markReplied}>{hid}<SubmitButton variant="ok" doneText="Replied">Mark replied</SubmitButton></form>
          <form action={closeLead}>{hid}<SubmitButton doneText="Closed">Close lead</SubmitButton></form>
        </div>
      </div>

      <div className={card} id="composer">
        <h2 className="mb-1 font-bold">Write email</h2>
        <p className="mb-3 text-xs text-ink/55">Sent from your own Gmail. The email, who sent it, and any reply are saved to this lead automatically.</p>
        {c.status === "do_not_contact"
          ? <p className="rounded-xl bg-red-50 p-3 text-sm text-brick">This lead is marked Do not contact. Sending is blocked.</p>
          : <Composer
              companyId={c.id} company={c.name} domain={c.domain || ""} firstName={(c.contact_name || "").split(" ")[0]}
              emails={contacts.filter((x) => x.type === "email").map((x) => x.value).sort((a, b) => (b === to?.toLowerCase()) - (a === to?.toLowerCase()))} templates={emailTemplates} categories={TEMPLATE_CATEGORIES}
              senders={settings.sender_addresses || []} defaultFrom={settings.send_from || ""} aiOn={aiConfigured()} sendOn={sendConfigured()}
              hasThread={messages.some((m) => m.channel === "email" && m.gmail_thread_id)} lastSubject={lastMail?.subject || ""} followup={followup}
              signature={settings.signature || ""} footer={settings.unsubscribe_footer || ""} sentToday={sentRows.length} limit={settings.daily_send_limit} initialServices={c.services || []}
            />}
      </div>

      <details className={card}>
        <summary className="cursor-pointer font-bold">Lead details</summary>
        <form action={saveDetails} className="mt-3 space-y-3">{hid}
          <div className="grid gap-3 sm:grid-cols-3">
            <div><span className={label}>Contact name</span><input name="contact_name" defaultValue={c.contact_name || ""} className={input} /></div>
            <div><span className={label}>Country</span><input name="country" defaultValue={c.country || ""} className={input} /></div>
            <div><span className={label}>Industry</span><input name="industry" defaultValue={c.industry || ""} className={input} /></div>
            <div><span className={label}>Lead source</span><select name="source" defaultValue={c.source || ""} className={input}><option value="">—</option>{LEAD_SOURCES.map((x) => <option key={x}>{x}</option>)}</select></div>
            <div><span className={label}>Quote / deal value</span><input name="quote_value" inputMode="decimal" defaultValue={c.quote_value || ""} className={input} /></div>
            <div><span className={label}>Next action</span><input name="next_action" defaultValue={c.next_action || ""} placeholder="e.g. send proposal Thursday" className={input} /></div>
          </div>
          <div><span className={label}>Services they may want</span><div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">{SERVICES.map((x) => <label key={x} className="flex items-center gap-1.5"><input type="checkbox" name="services" value={x} defaultChecked={(c.services || []).includes(x)} /> {x}</label>)}</div></div>
          {(c.status === "lost" || c.status === "not_interested") && <div><span className={label}>Why was it lost?</span><input name="lost_reason" defaultValue={c.lost_reason || ""} className={input} /></div>}
          <SubmitButton doneText="Saved">Save details</SubmitButton>
        </form>
      </details>

      <div className={card}>
        <h2 className="mb-2 font-bold">Other ways to send</h2>
        <div className="flex flex-wrap items-center gap-2">
          <FollowUpChannel channel="email" contact={em?.value} draft={drafts.email} companyId={c.id} action={markSent} label={followup ? "Follow up in Gmail" : "Open in Gmail"} />
          <FollowUpChannel channel="whatsapp" contact={wa?.value} draft={drafts.whatsapp} companyId={c.id} action={markSent} label={followup ? "Follow up by WhatsApp" : "WhatsApp this lead"} />
          <NavButton href={`/admin/outreach/whatsapp?company=${c.id}${wa ? `&number=${encodeURIComponent(wa.value)}` : ""}`}>Log WhatsApp by hand</NavButton>
        </div>
        <p className="mt-2 text-[11px] text-ink/50">Gmail / WhatsApp open with the message written. After you send it, press the amber button so the next follow-up date moves forward.</p>
        <details className="mt-3"><summary className="cursor-pointer text-sm font-semibold text-ink/70">WhatsApp message by service</summary><div className="mt-2">
          {c.status === "do_not_contact"
            ? <p className="text-sm text-brick">This lead is marked Do not contact.</p>
            : <WhatsAppComposer companyId={c.id} company={c.name} domain={c.domain || ""} firstName={(c.contact_name || "").split(" ")[0]} contact={wa?.value} templates={templates} initialServices={c.services || []} initialKind={followup ? "followup" : "first"} initialText={c.services?.length || (OFFER.active && !followup) ? drafts.whatsapp.body : ""} action={markSent} />}
        </div></details>
        <details className="mt-3"><summary className="cursor-pointer text-sm font-semibold text-ink/70">Copy a template</summary><div className="mt-2"><CopyTemplate templates={templates} company={c.name} domain={c.domain || ""} services={c.services || []} /></div></details>
      </div>

      <form action={saveNotes} className={card}>{hid}
        <label className={label}>Pinned notes (internal)</label>
        <textarea name="notes" rows={3} defaultValue={c.notes || ""} className={input} />
        <SubmitButton className="mt-2" doneText="Saved">Save notes</SubmitButton>
      </form>

      <div className={card}>
        <h2 className="mb-1 font-bold">Timeline</h2>
        <form action={addNote} className="mb-4 flex flex-wrap items-end gap-2 rounded-xl border border-amber-200 bg-amber-50/60 p-3">{hid}
          <div><span className={label}>Add</span><select name="kind" className={`${input} !w-auto`}><option value="note">Internal note</option><option value="meeting">Meeting</option><option value="call">Call</option><option value="demo">Demo</option></select></div>
          <div className="min-w-[200px] flex-1"><span className={label}>What happened</span><input name="body" required className={input} placeholder="Only you and your partner can see this" /></div>
          <SubmitButton variant="primary" doneText="Added">Add</SubmitButton>
        </form>
        {timeline.length === 0 && <p className="text-sm text-ink/60">Nothing yet.</p>}
        <div className="space-y-2">
          {timeline.map((it) => {
            if (it.kind === "act") {
              const a = it.a, by = nameOf(a.actor_id);
              const text = a.type === "status_change" ? `Status: ${statusLabel(a.data?.from)} → ${statusLabel(a.data?.to)}` : a.body || a.type;
              const internal = ["note", "meeting", "call", "demo"].includes(a.type);
              return (
                <div key={a.id} className={`rounded-xl border p-3 text-sm ${internal ? "border-amber-200 bg-amber-50/60" : "border-line bg-paper"}`}>
                  <p className="flex flex-wrap items-center gap-2"><span>{actIcon[a.type] || "•"}</span>{actLabel[a.type] && <b>{actLabel[a.type]}</b>}<span className="text-ink/60">{fmtDateTime(a.created_at)}</span>{by && <Chip tone="blue">by {whoIs(a.actor_id)}</Chip>}{internal && <Chip tone="amber">internal</Chip>}</p>
                  <p className="mt-1 whitespace-pre-wrap">{text}</p>
                </div>
              );
            }
            const m = it.m, by = nameOf(m.sent_by);
            return (
              <details key={m.id} className={`rounded-xl border p-3 ${m.direction === "inbound" ? "border-emerald-200 bg-emerald-50/50" : "border-line"}`}>
                <summary className="flex flex-wrap items-center gap-2 text-sm">
                  <b className={m.direction === "inbound" ? "text-emerald-700" : ""}>{m.direction === "inbound" ? "← Received" : "→ Sent"}</b>
                  <ChannelTag channel={m.channel} /> <span className="text-ink/60">{fmtDateTime(m.sent_at)}</span>
                  {by ? <Chip tone="blue">{m.direction === "inbound" ? "logged" : "sent"} by {whoIs(m.sent_by)}</Chip> : m.direction === "outbound" && <Chip>{m.source === "gmail_sync" ? "sent via Gmail (sender unknown)" : "sender not recorded"}</Chip>}{m.ai_assisted && <Chip tone="blue">AI-assisted</Chip>}{m.direction === "inbound" && looksLikeOptOut(m.body) && <Chip tone="red">possible opt-out</Chip>}
                  <span className="truncate">{m.subject || m.body.replace(/\s+/g, " ").slice(0, 90)}</span>
                </summary>
                {(m.to_address || m.cc) && <p className="mt-2 text-xs text-ink/55">{m.to_address ? `To: ${m.to_address}` : ""}{m.cc ? ` · Cc: ${m.cc}` : ""}</p>}
                <pre className="mt-2 whitespace-pre-wrap font-sans text-sm text-ink/85">{m.body || "(no text)"}</pre>
                <p className="mt-1 text-[11px] text-ink/50">source: {m.source}</p>
              </details>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <form action={setStatus}>{hid}<input type="hidden" name="status" value="do_not_contact" /><SubmitButton variant="danger" confirmText="Mark this company as Do not contact? Follow-ups will stop and its email addresses go on the do-not-contact list.">Mark Do not contact</SubmitButton></form>
        {owner && <form action={deleteCompany}>{hid}<SubmitButton variant="ghost" confirmText="Delete this company and ALL its message history? This cannot be undone." pendingText="Deleting…" doneText="Deleted">Delete company and history</SubmitButton></form>}
      </div>
    </div>
  );
}
