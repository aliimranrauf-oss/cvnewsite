import { select } from "../../../../lib/outreach/db";
import { dateIn, addDays, today, fmtDate, getSettings } from "../../../../lib/outreach/logic";
import { PIPELINE, SERVICES, TERMINAL, STATUSES, label as statusLabel } from "../../../../lib/outreach/constants";
import { getTeam } from "../../../../lib/outreach/auth";
import { card, input, Stat } from "../ui";

export default async function Stats({ searchParams }) {
  const sp = await searchParams;
  const range = ["7", "30", "90", "365", "all"].includes(sp.range) ? sp.range : "30";
  const t = today();
  const team = await getTeam();
  const who = sp.who || "all", service = SERVICES.includes(sp.service) ? sp.service : "", fStatus = STATUSES.includes(sp.status) ? sp.status : "";
  const sinceIso = range === "all" ? "1970-01-01T00:00:00Z" : new Date(Date.now() - Number(range) * 864e5).toISOString();
  const [leadsAll, actAll, msgRange] = await Promise.all([
    select("ot_companies", "select=id,status,assigned_to,services,created_at,last_contacted_at,next_followup_at,status_changed_at,quote_value&limit=100000"),
    select("ot_activity", `select=company_id,data&type=eq.status_change&created_at=gte.${encodeURIComponent(sinceIso)}&limit=100000`),
    select("ot_messages", `select=company_id,channel,direction,sent_at&sent_at=gte.${encodeURIComponent(sinceIso)}&limit=100000`),
  ]);
  const leads = leadsAll.filter((l) => (who === "all" || (who === "none" ? !l.assigned_to : l.assigned_to === who)) && (!service || (l.services || []).includes(service)) && (!fStatus || l.status === fStatus));
  const ids = new Set(leads.map((l) => l.id));
  const inR = (d) => d && d >= sinceIso;
  const open = leads.filter((l) => !TERMINAL.includes(l.status));
  const emailsOut = msgRange.filter((m) => ids.has(m.company_id) && m.channel === "email" && m.direction === "outbound");
  const emailsIn = msgRange.filter((m) => ids.has(m.company_id) && m.channel === "email" && m.direction === "inbound");
  const emailedSet = new Set(emailsOut.map((m) => m.company_id)), repliedSet = new Set(emailsIn.map((m) => m.company_id));
  const answered = [...emailedSet].filter((id) => repliedSet.has(id)).length;
  const proposals = new Set([...leads.filter((l) => ["proposal_sent", "negotiation", "won"].includes(l.status)).map((l) => l.id), ...actAll.filter((a) => a.data?.to === "proposal_sent" && ids.has(a.company_id)).map((a) => a.company_id)]);
  const won = leads.filter((l) => l.status === "won" && inR(l.status_changed_at)), lost = leads.filter((l) => l.status === "lost" && inR(l.status_changed_at));
  const everContacted = leads.filter((l) => l.last_contacted_at).length, wonAll = leads.filter((l) => l.status === "won").length;
  const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : "—");
  const money = (rows) => rows.reduce((n, l) => n + Number(l.quote_value || 0), 0);
  const people = [...team.map((m) => [m.id, m.name]), [null, "Unassigned"]].map(([id, name]) => { const mine = leadsAll.filter((l) => (l.assigned_to || null) === id && (!service || (l.services || []).includes(service))); return { name, leads: mine.length, open: mine.filter((l) => !TERMINAL.includes(l.status)).length, due: mine.filter((l) => l.next_followup_at && l.next_followup_at <= t && !TERMINAL.includes(l.status)).length, won: mine.filter((l) => l.status === "won").length }; }).filter((p) => p.leads);
  const rangeLabel = { 7: "7 days", 30: "30 days", 90: "90 days", 365: "12 months", all: "all time" }[range];
  const s = await getSettings();
  const since = new Date(Date.now() - 16 * 864e5).toISOString();
  const msgs = await select("ot_messages", `select=company_id,channel,direction,sent_at&sent_at=gte.${since}&order=sent_at.desc&limit=8000`);
  const days = Array.from({ length: 14 }, (_, i) => addDays(t, -i));
  const row = (day) => { const m = msgs.filter((x) => dateIn(x.sent_at) === day); return { emails: m.filter((x) => x.channel === "email" && x.direction === "outbound").length, wa: m.filter((x) => x.channel === "whatsapp" && x.direction === "outbound").length, replies: m.filter((x) => x.direction === "inbound").length }; };
  const week = (from) => { let e = 0, w = 0, r = 0; for (let i = from; i < from + 7; i++) { const x = row(addDays(t, -i)); e += x.emails; w += x.wa; r += x.replies; } return { e, w, r, rate: e + w ? Math.round((r / (e + w)) * 100) : 0 }; };
  const w0 = week(0), w1 = week(7);
  const exportAge = s.last_export_at ? Math.floor((Date.now() - new Date(s.last_export_at)) / 864e5) : null;

  return (
    <div className="space-y-5">
      <form className={`${card} flex flex-wrap items-end gap-3`} action="/admin/outreach/stats">
        <div><span className="mb-1 block text-xs font-semibold uppercase text-ink/60">Period</span><select name="range" defaultValue={range} className={`${input} !w-auto`}><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="365">Last 12 months</option><option value="all">All time</option></select></div>
        <div><span className="mb-1 block text-xs font-semibold uppercase text-ink/60">Owner</span><select name="who" defaultValue={who} className={`${input} !w-auto`}><option value="all">Everyone</option><option value="none">Unassigned</option>{team.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></div>
        <div><span className="mb-1 block text-xs font-semibold uppercase text-ink/60">Service</span><select name="service" defaultValue={service} className={`${input} !w-auto`}><option value="">Any</option>{SERVICES.map((x) => <option key={x}>{x}</option>)}</select></div>
        <div><span className="mb-1 block text-xs font-semibold uppercase text-ink/60">Status</span><select name="status" defaultValue={fStatus} className={`${input} !w-auto`}><option value="">Any</option>{STATUSES.map((x) => <option key={x} value={x}>{statusLabel(x)}</option>)}</select></div>
        <button className="rounded-full border border-brand bg-brand px-4 py-2 text-sm font-semibold text-white active:scale-95">Apply</button>
      </form>

      <div>
        <h2 className="mb-2 text-lg font-bold">Sales overview <span className="text-sm font-normal text-ink/60">({rangeLabel})</span></h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat title="Total leads" value={leads.length} hint={`${open.length} still open`} icon="📋" />
          <Stat title="New leads" value={leads.filter((l) => inR(l.created_at)).length} icon="✨" color="green" />
          <Stat title="Contacted" value={leads.filter((l) => inR(l.last_contacted_at)).length} icon="✉️" />
          <Stat title="Interested" value={leads.filter((l) => ["interested", "demo_requested", "proposal_sent", "negotiation"].includes(l.status)).length} icon="🔥" color="amber" hint="interested → negotiation" />
          <Stat title="Due today" value={open.filter((l) => l.next_followup_at === t).length} icon="⏰" color="amber" />
          <Stat title="Overdue" value={open.filter((l) => l.next_followup_at && l.next_followup_at < t).length} warn={open.some((l) => l.next_followup_at && l.next_followup_at < t)} icon="🔥" />
          <Stat title="Proposals sent" value={proposals.size} icon="📄" />
          <Stat title="Won" value={won.length} hint={money(won) ? `value ${money(won).toLocaleString("en-GB")}` : undefined} icon="🏆" color="green" />
          <Stat title="Lost" value={lost.length} icon="✖" />
          <Stat title="Emails sent" value={emailsOut.length} icon="➡️" />
          <Stat title="Emails received" value={emailsIn.length} icon="⬅️" color="green" />
          <Stat title="Response rate" value={pct(answered, emailedSet.size)} hint={`${answered} of ${emailedSet.size} emailed leads replied`} icon="💬" color="green" />
        </div>
        <p className="mt-2 text-sm text-ink/70">Conversion rate (won ÷ ever contacted): <b>{pct(wonAll, everContacted)}</b> · Open pipeline value: <b>{money(open).toLocaleString("en-GB")}</b></p>
      </div>

      <div className={`${card} overflow-x-auto`}>
        <h2 className="mb-2 font-bold">Pipeline by stage</h2>
        <div className="space-y-1.5">
          {PIPELINE.map((st) => { const n = leads.filter((l) => l.status === st).length; return (
            <div key={st} className="flex items-center gap-3 text-sm"><span className="w-36 shrink-0 text-xs text-ink/70">{statusLabel(st)}</span>
              <div className="h-4 flex-1 rounded bg-slate-100"><div className="h-4 rounded bg-brand/70" style={{ width: `${leads.length ? Math.max(n ? 2 : 0, (n / leads.length) * 100) : 0}%` }} /></div><span className="w-8 text-right font-semibold">{n}</span></div>); })}
        </div>
      </div>

      <div className={`${card} overflow-x-auto`}>
        <h2 className="mb-2 font-bold">By team member</h2>
        <table className="w-full text-left text-sm"><thead><tr className="text-xs uppercase text-ink/60"><th className="py-1">Person</th><th>Leads</th><th>Open</th><th>Follow-ups due</th><th>Won</th></tr></thead>
          <tbody>{people.map((p) => <tr key={p.name} className="border-t border-line"><td className="py-1.5 font-semibold">{p.name}</td><td>{p.leads}</td><td>{p.open}</td><td className={p.due ? "font-bold text-brick" : ""}>{p.due}</td><td>{p.won}</td></tr>)}</tbody></table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <h2 className="text-lg font-bold">Weekly activity</h2>
        <a href="/api/outreach/export" className="inline-flex items-center rounded-full border border-brand bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-ink active:scale-95 active:bg-navy">⬇ Download CSV backup</a>
      </div>
      {(exportAge === null || exportAge >= 7) && <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Weekly backup reminder: {exportAge === null ? "you have never exported." : `last export was ${exportAge} days ago.`} Download the CSV above.</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {[["Last 7 days", w0], ["Previous 7 days", w1]].map(([title, w]) => (
          <div key={title} className={card}><p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/60">{title}</p>
            <div className="grid grid-cols-4 gap-2 text-center"><div><p className="text-2xl font-bold">{w.e}</p><p className="text-xs text-ink/60">emails</p></div><div><p className="text-2xl font-bold">{w.w}</p><p className="text-xs text-ink/60">WhatsApp</p></div><div><p className="text-2xl font-bold">{w.r}</p><p className="text-xs text-ink/60">replies</p></div><div><p className="text-2xl font-bold">{w.rate}%</p><p className="text-xs text-ink/60">reply rate</p></div></div></div>
        ))}
      </div>
      <div className={`${card} overflow-x-auto`}>
        <h2 className="mb-2 font-bold">Per day</h2>
        <table className="w-full text-left text-sm"><thead><tr className="text-xs uppercase text-ink/60"><th className="py-1">Day</th><th>Emails sent</th><th>WhatsApp logged</th><th>Replies</th></tr></thead>
          <tbody>{days.map((d) => { const r = row(d); return <tr key={d} className="border-t border-line"><td className="py-1.5">{fmtDate(d)}</td><td>{r.emails}</td><td>{r.wa}</td><td>{r.replies}</td></tr>; })}</tbody></table>
      </div>
      <p className="text-xs text-ink/60">Reply rate = replies received ÷ messages sent in the same period. Per-template reply rates are on the Templates page.</p>
    </div>
  );
}
