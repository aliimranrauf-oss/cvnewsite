import Link from "next/link";
import { select, inList, selectRaw } from "../../../lib/outreach/db";
import { getSettings, autoClose, today, dateIn, STOPPED, fmtDate } from "../../../lib/outreach/logic";
import { gmailConfigured } from "../../../lib/outreach/gmail";
import { markSent, markReplied, notInterested, snooze, markOpened, syncNow } from "./actions";
import { Badge, ChannelTag, Stat, card, btnGhost, input } from "./ui";

export default async function Today() {
  const s = await getSettings();
  await autoClose(s);
  const t = today();
  const [due, replies, recent] = await Promise.all([
    select("ot_companies", `next_followup_at=lte.${t}&status=not.in.(${STOPPED.join(",")})&order=next_followup_at.asc&limit=200`),
    select("ot_companies", "unread_reply=eq.true&order=updated_at.desc&limit=50"),
    select("ot_messages", `select=channel,direction,sent_at&sent_at=gte.${new Date(Date.now() - 2 * 864e5).toISOString()}&limit=2000`),
  ]);
  const sentToday = (ch) => recent.filter((m) => m.direction === "outbound" && m.channel === ch && dateIn(m.sent_at) === t).length;
  const emailsToday = sentToday("email"), waToday = sentToday("whatsapp");

  // last message per company (for preview)
  const ids = [...new Set([...due, ...replies].map((c) => c.id))];
  const msgs = ids.length ? await select("ot_messages", `select=company_id,channel,direction,subject,body,sent_at&company_id=${inList(ids)}&order=sent_at.desc&limit=1000`) : [];
  const last = {}; for (const m of msgs) last[m.company_id] ||= m;
  const prev = (m) => (m ? (m.subject ? m.subject + " — " : "") + m.body.replace(/\s+/g, " ").slice(0, 110) : "No messages yet");

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-4">
        <Stat title="Follow-ups due" value={due.length} warn={due.length > 0} />
        <Stat title="New replies" value={replies.length} />
        <Stat title="Emails sent today" value={`${emailsToday} / ${s.daily_send_limit}`} warn={emailsToday >= s.daily_send_limit} hint={emailsToday >= s.daily_send_limit ? "Daily limit reached" : undefined} />
        <Stat title="WhatsApp logged today" value={waToday} />
      </div>

      {s.gmail_error && <div className="rounded-xl bg-red-50 p-3 text-sm text-brick">Gmail problem: {s.gmail_error}. Check the GMAIL_* env vars (the refresh token may have expired).</div>}
      {gmailConfigured() && (
        <form action={syncNow} className="flex items-center gap-3 text-xs text-ink/60">
          <button className={btnGhost}>Sync Gmail now</button>
          <span>Last sync: {s.gmail_last_sync_at ? new Date(s.gmail_last_sync_at).toLocaleString("en-GB", { timeZone: "Asia/Karachi" }) : "never"}</span>
        </form>
      )}

      {replies.length > 0 && (
        <section>
          <h2 className="mb-2 text-lg font-bold">New replies</h2>
          <div className="space-y-2">
            {replies.map((c) => (
              <div key={c.id} className={`${card} flex flex-wrap items-center justify-between gap-3 !p-4`}>
                <div className="min-w-0">
                  <p className="font-semibold">{c.name} <Badge status={c.status} /></p>
                  <p className="truncate text-sm text-ink/70">{prev(last[c.id])}</p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/admin/outreach/company/${c.id}`} className={btnGhost}>Open timeline</Link>
                  <form action={markOpened}><input type="hidden" name="id" value={c.id} /><button className={btnGhost}>Dismiss</button></form>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-2 text-lg font-bold">Follow up today</h2>
        {due.length === 0 && <p className={`${card} text-sm text-ink/70`}>Nothing due. 🎉</p>}
        <div className="space-y-2">
          {due.map((c) => {
            const m = last[c.id]; const overdue = c.next_followup_at < t;
            return (
              <div key={c.id} className={`${card} !p-4`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold"><Link href={`/admin/outreach/company/${c.id}`} className="hover:text-brand">{c.name}</Link> <ChannelTag channel={m?.channel || c.last_channel} /> <span className="text-xs font-normal text-ink/60">follow-up #{c.followup_count + 1}</span></p>
                    <p className="text-xs text-ink/60">{c.domain || "no website"} · last message {fmtDate(m?.sent_at || c.last_contacted_at)} · due {fmtDate(c.next_followup_at)}{overdue && <b className="text-brick"> (overdue)</b>}</p>
                    <p className="mt-1 truncate text-sm text-ink/75">{prev(m)}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <form action={markSent}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="channel" value={m?.channel || c.last_channel || "email"} /><button className={btnGhost}>Sent follow-up</button></form>
                    <form action={markReplied}><input type="hidden" name="id" value={c.id} /><button className={btnGhost}>Replied</button></form>
                    <form action={notInterested}><input type="hidden" name="id" value={c.id} /><button className={btnGhost}>Not interested</button></form>
                    <form action={snooze} className="flex items-center gap-1"><input type="hidden" name="id" value={c.id} /><input type="date" name="date" required min={t} className={`${input} !w-auto !py-1 text-xs`} /><button className={btnGhost}>Snooze</button></form>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
