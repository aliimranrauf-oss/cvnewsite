import { select, selectRaw } from "../../../lib/outreach/db";
import { getSettings, autoClose, today, addDays, fmtDate, fmtFull, addedInfo, localToIso } from "../../../lib/outreach/logic";
import { TERMINAL, ACTIVE, looksLikeOptOut } from "../../../lib/outreach/constants";
import { getActor, getTeam } from "../../../lib/outreach/auth";
import { buildDrafts } from "../../../lib/outreach/drafts";
import { gmailConfigured } from "../../../lib/outreach/gmail";
import { markSent, markReplied, notInterested, snooze, markOpened, syncNow } from "./actions";
import { Badge, ChannelTag, Chip, Stat, card } from "./ui";
import { SubmitButton, QuickAction, NavButton, FollowUpChannel, Row } from "./Buttons";

// One query per list. Contacts + the latest message come back inside the same request (PostgREST embedding),
// so the page needs 5 parallel round-trips instead of the old chain of sequential ones.
const EMBED = "select=*,ot_contacts(type,value),ot_messages(channel,direction,subject,body,sent_at,sent_by)&ot_messages.order=sent_at.desc&ot_messages.limit=1";

export default async function Today({ searchParams }) {
  const { who = "all" } = await searchParams;
  const t = today();
  const startOfToday = encodeURIComponent(localToIso(`${t}T00:00`));
  const [actor, team] = await Promise.all([getActor(), getTeam()]);
  const mine = who === "me" && actor?.id ? `&assigned_to=eq.${actor.id}` : who === "none" ? "&assigned_to=is.null" : "";
  const nameOf = (id) => team.find((x) => x.id === id)?.name;
  const [s, dueRes, repliesRes, templates, sentRows, upcoming, newLeads] = await Promise.all([
    getSettings(),
    selectRaw("ot_companies", `${EMBED}&next_followup_at=lte.${t}&status=not.in.(${TERMINAL.join(",")})${mine}&order=next_followup_at.asc&limit=200`),
    selectRaw("ot_companies", `${EMBED}&unread_reply=eq.true${mine}&order=updated_at.desc&limit=50`),
    select("ot_templates", "select=id,name,channel,subject,body,category,service&order=name.asc"),
    select("ot_messages", `select=channel&direction=eq.outbound&sent_at=gte.${startOfToday}&limit=2000`),
    select("ot_companies", `select=id,name,status,next_followup_at,assigned_to,next_action&next_followup_at=gt.${t}&next_followup_at=lte.${addDays(t, 7)}&status=not.in.(${TERMINAL.join(",")})${mine}&order=next_followup_at.asc&limit=40`),
    // New leads have no follow-up date yet, so they would never appear in the lists above.
    select("ot_companies", `select=id,name,domain,status,assigned_to,created_at,source&status=eq.new${mine}&order=created_at.desc&limit=30`),
  ]);
  const added = await addedInfo(newLeads.map((c) => c.id));
  // Housekeeping (closing finished leads) runs alongside this request, it never blocks the page.
  autoClose(s).catch(() => {});

  const due = dueRes.data || [], replies = repliesRes.data || [];
  const loadError = dueRes.error || repliesRes.error;
  const emailsToday = sentRows.filter((m) => m.channel === "email").length;
  const waToday = sentRows.filter((m) => m.channel === "whatsapp").length;
  const last = (c) => c.ot_messages?.[0];
  const prev = (m) => (m ? (m.subject ? m.subject + " — " : "") + m.body.replace(/\s+/g, " ").slice(0, 110) : "No messages yet");
  const contactOf = (c, type) => c.ot_contacts?.find((x) => x.type === type)?.value || null;
  const limitHit = emailsToday >= s.daily_send_limit;
  const overdueCount = due.filter((c) => c.next_followup_at < t).length;
  const pill = (v, l) => <NavButton key={v} href={v === "all" ? "/admin/outreach" : `/admin/outreach?who=${v}`} variant={who === v ? "primary" : "ghost"}>{l}</NavButton>;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center gap-2 text-xs text-ink/60">Show: {pill("all", "Everyone")}{pill("me", "Mine")}{pill("none", "Unassigned")}<span className="ml-auto"><NavButton href="/admin/outreach/pipeline" variant="primary" size="md">Compose email</NavButton></span></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Stat title="Overdue" value={overdueCount} warn={overdueCount > 0} icon="🔥" hint={overdueCount ? "Oldest first below" : "None"} />
        <Stat title="Due today" value={due.length - overdueCount} icon="⏰" color="amber" hint={due.length ? "Do these first" : "All clear"} />
        <Stat title="New replies" value={replies.length} icon="💬" color="green" hint={replies.length ? "Someone answered you" : undefined} />
        <Stat title="Emails sent today" value={`${emailsToday} / ${s.daily_send_limit}`} warn={limitHit} icon="✉️" hint={limitHit ? "Daily limit reached" : undefined} />
        <Stat title="WhatsApp today" value={waToday} icon="📱" color="green" />
      </div>

      {loadError && <div className="rounded-xl bg-red-50 p-3 text-sm text-brick">Could not load the list: {String(loadError).slice(0, 200)}</div>}
      {s.gmail_error && <div className="rounded-xl bg-red-50 p-3 text-sm text-brick">Gmail problem: {s.gmail_error}. Check the GMAIL_* env vars (the refresh token may have expired).</div>}
      {gmailConfigured() && (
        <form action={syncNow} className="flex flex-wrap items-center gap-3 text-xs text-ink/60">
          <SubmitButton pendingText="Syncing Gmail…" doneText="Synced">⟳ Sync Gmail now</SubmitButton>
          <span>Last sync: {s.gmail_last_sync_at ? new Date(s.gmail_last_sync_at).toLocaleString("en-GB", { timeZone: "Asia/Karachi" }) : "never"}</span>
        </form>
      )}

      {replies.length > 0 && (
        <section>
          <h2 className="mb-2 text-lg font-bold">New replies <span className="text-sm font-semibold text-emerald-600">({replies.length})</span></h2>
          <div className="space-y-2">
            {replies.map((c) => (
              <Row key={c.id} className={`${card} !border-emerald-200 !bg-emerald-50/40 !p-4`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold">{c.name} <Badge status={c.status} /> {looksLikeOptOut(last(c)?.body) && <Chip tone="red">possible opt-out</Chip>} {nameOf(c.assigned_to) && <Chip>{nameOf(c.assigned_to)}</Chip>}</p>
                    <p className="truncate text-sm text-ink/70">{prev(last(c))}</p>
                  </div>
                  <div className="flex gap-2">
                    <NavButton href={`/admin/outreach/company/${c.id}`} variant="primary">Open timeline</NavButton>
                    <NavButton href={`/admin/outreach/company/${c.id}#composer`} variant="primary">Compose</NavButton>
                    <QuickAction action={markOpened} fields={{ id: c.id }} doneText="Dismissed">Dismiss</QuickAction>
                  </div>
                </div>
              </Row>
            ))}
          </div>
        </section>
      )}

      {newLeads.length > 0 && (
        <section>
          <h2 className="mb-2 text-lg font-bold">New leads <span className="text-sm font-semibold text-brand">({newLeads.length})</span> <span className="text-sm font-normal text-ink/60">not contacted yet</span></h2>
          <div className={`${card} divide-y divide-line !p-0`}>
            {newLeads.map((c) => (
              <div key={c.id} className="flex flex-wrap items-center gap-2 px-4 py-2.5 text-sm">
                <NavButton href={`/admin/outreach/company/${c.id}`} className="!border-0 !bg-transparent !p-0 !text-sm !font-semibold hover:!text-brand active:!bg-transparent active:!text-brand">{c.name}</NavButton>
                <span className="text-xs text-ink/60">{c.domain || "no website"}{c.source ? ` · ${c.source}` : ""}</span>
                <span className="text-xs text-ink/60">· added by {nameOf(added[c.id]?.by) || nameOf(c.assigned_to) || "—"} · {fmtFull(added[c.id]?.at || c.created_at)}</span>
                <span className="ml-auto"><NavButton href={`/admin/outreach/company/${c.id}#composer`} variant="primary">Compose</NavButton></span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-2 text-lg font-bold">Follow up today</h2>
        {due.length === 0 && <p className={`${card} text-sm text-ink/70`}>Nothing due. 🎉</p>}
        <div className="space-y-3">
          {due.map((c) => {
            const m = last(c); const overdue = c.next_followup_at < t;
            const n = c.followup_count + 1;
            const live = ACTIVE.includes(c.status);
            const email = contactOf(c, "email"), wa = contactOf(c, "whatsapp");
            const drafts = buildDrafts({ templates, company: c.name, domain: c.domain, followup: true, n, lastEmailSubject: m?.channel === "email" ? m.subject : null, services: c.services });
            return (
              <Row key={c.id} className={`${card} !border-l-4 !p-4 ${overdue ? "!border-l-brick" : "!border-l-amber-400"}`}>
                <div className="min-w-0">
                  <p className="font-semibold">
                    <NavButton href={`/admin/outreach/company/${c.id}`} className="!border-0 !bg-transparent !p-0 !text-base !font-bold hover:!text-brand active:!bg-transparent active:!text-brand">{c.name}</NavButton>{" "}
                    <ChannelTag channel={m?.channel || c.last_channel} /> {live ? <Badge status={c.status} /> : <span className="text-xs font-normal text-ink/60">follow-up #{n}</span>} {nameOf(c.assigned_to) && <Chip>{nameOf(c.assigned_to)}</Chip>}
                  </p>
                  <p className="text-xs text-ink/60">{c.domain || "no website"} · last message {fmtDate(m?.sent_at || c.last_contacted_at)}{m?.direction === "outbound" && nameOf(m.sent_by) ? ` by ${nameOf(m.sent_by)}` : ""} · due {fmtDate(c.next_followup_at)}{overdue && <b className="text-brick"> (overdue)</b>}</p>
                  {c.next_action && <p className="mt-1 text-sm font-medium text-ink/80">Next: {c.next_action}</p>}
                  <p className="mt-1 truncate text-sm text-ink/75">{prev(m)}</p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                  {live && <NavButton href={`/admin/outreach/company/${c.id}#composer`} variant="primary">✍ Write follow-up</NavButton>}
                  {!live && <NavButton href={`/admin/outreach/company/${c.id}#composer`} variant="primary">Compose</NavButton>}
                  <FollowUpChannel channel="email" contact={email} draft={drafts.email} companyId={c.id} action={markSent} />
                  <FollowUpChannel channel="whatsapp" contact={wa} draft={drafts.whatsapp} companyId={c.id} action={markSent} />
                  <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
                  <QuickAction action={markReplied} fields={{ id: c.id }} variant="ok" doneText="Replied">Replied</QuickAction>
                  <QuickAction action={notInterested} fields={{ id: c.id }} variant="danger" doneText="Closed">Not interested</QuickAction>
                  <span className="ml-auto flex items-center gap-1 text-xs text-ink/50">Snooze
                    {[[1, "1d"], [3, "3d"], [7, "1w"]].map(([d, l]) => (
                      <QuickAction key={d} action={snooze} fields={{ id: c.id, date: addDays(t, d) }} doneText={l}>{l}</QuickAction>
                    ))}
                  </span>
                </div>
                {!live && <p className="mt-1.5 text-[11px] text-ink/45">
                  Message used: {drafts.email.template || "built-in follow-up text"} (email) · {drafts.whatsapp.template || "built-in follow-up text"} (WhatsApp). Name a template “Follow up 1”, “Follow up 2”… to control which one is used.
                </p>}
              </Row>
            );
          })}
        </div>
      </section>

      {upcoming.length > 0 && (
        <section>
          <h2 className="mb-2 text-lg font-bold">Coming up <span className="text-sm font-normal text-ink/60">(next 7 days)</span></h2>
          <div className={`${card} divide-y divide-line !p-0`}>
            {upcoming.map((c) => (
              <div key={c.id} className="flex flex-wrap items-center gap-2 px-4 py-2.5 text-sm">
                <span className="w-24 shrink-0 text-xs font-semibold text-ink/60">{fmtDate(c.next_followup_at)}</span>
                <NavButton href={`/admin/outreach/company/${c.id}`} className="!border-0 !bg-transparent !p-0 !text-sm !font-semibold hover:!text-brand active:!bg-transparent active:!text-brand">{c.name}</NavButton>
                <Badge status={c.status} />{nameOf(c.assigned_to) && <Chip>{nameOf(c.assigned_to)}</Chip>}
                {c.next_action && <span className="truncate text-ink/60">{c.next_action}</span>}
                <span className="ml-auto"><NavButton href={`/admin/outreach/company/${c.id}#composer`} variant="primary">Compose</NavButton></span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
