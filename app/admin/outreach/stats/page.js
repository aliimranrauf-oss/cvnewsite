import { select } from "../../../../lib/outreach/db";
import { dateIn, addDays, today, fmtDate, getSettings } from "../../../../lib/outreach/logic";
import { card } from "../ui";

export default async function Stats() {
  const t = today();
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Stats</h1>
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
