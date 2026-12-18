import Link from "next/link";
import { select, q } from "../../../../lib/outreach/db";
import { today, fmtDate, fmtFull, addedInfo, lastTouch } from "../../../../lib/outreach/logic";
import { PIPELINE, STATUSES, SERVICES, TERMINAL, label as statusLabel } from "../../../../lib/outreach/constants";
import { getActor, getTeam } from "../../../../lib/outreach/auth";
import { Badge, Chip, card, input } from "../ui";
import { NavButton } from "../Buttons";
import Icon from "../icons";

const STAGE = {
  all: ["#1560e8", "leads"], new: ["#2563eb", "add"], contacted: ["#0891b2", "compose"], followup_due: ["#ea580c", "clock"], replied: ["#16a34a", "enquiries"], interested: ["#db2777", "star"],
  demo_requested: ["#7c3aed", "today"], proposal_sent: ["#4f46e5", "templates"], negotiation: ["#9333ea", "settings"], won: ["#059669", "check"], lost: ["#64748b", "close"], not_interested: ["#64748b", "close"],
};

export const metadata = { title: "Leads" };

export default async function Leads({ searchParams }) {
  const sp = await searchParams;
  const status = STATUSES.includes(sp.status) ? sp.status : "";
  const who = sp.who || "all", service = SERVICES.includes(sp.service) ? sp.service : "", text = String(sp.q || "").trim().slice(0, 80);
  // Only the "Mine" filter needs to wait for the signed-in user; everything else loads at once.
  const actor = who === "me" ? await getActor() : null;
  const teamP = getTeam();
    const whoF = who === "me" && actor?.id ? `&assigned_to=eq.${actor.id}` : who === "none" ? "&assigned_to=is.null" : /^[0-9a-f-]{36}$/i.test(who) ? `&assigned_to=eq.${who}` : "";
  const svcF = service ? `&services=cs.${encodeURIComponent(`{"${service}"}`)}` : "";
  const qF = text ? `&or=(name.ilike.*${q(text.replace(/[*%,()]/g, ""))}*,contact_name.ilike.*${q(text.replace(/[*%,()]/g, ""))}*,domain.ilike.*${q(text.replace(/[*%,()]/g, ""))}*)` : "";
  const [team, all, rows] = await Promise.all([
    teamP,
    select("ot_companies", `select=status${whoF}${svcF}${qF}&limit=100000`),
    select("ot_companies", `select=id,name,status,contact_name,services,assigned_to,next_followup_at,last_contacted_at,quote_value,temperature,unread_reply,country,created_at${status ? `&status=eq.${status}` : ""}${whoF}${svcF}${qF}&order=updated_at.desc&limit=300`),
  ]);
  const nameOf = (id) => team.find((x) => x.id === id)?.name;
  const [added, touched] = await Promise.all([addedInfo(rows.map((r) => r.id)), lastTouch(rows.map((r) => r.id))]);
  const counts = Object.fromEntries(STATUSES.map((s) => [s, all.filter((r) => r.status === s).length]));
  const t = today();
  const link = (patch) => { const p = new URLSearchParams({ ...(status && { status }), ...(who !== "all" && { who }), ...(service && { service }), ...(text && { q: text }), ...patch }); for (const [k, v] of [...p]) if (!v) p.delete(k); const s = p.toString(); return `/admin/outreach/pipeline${s ? `?${s}` : ""}`; };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-2xl font-bold">Leads</h1><p className="text-sm text-ink/65">{all.length} lead{all.length === 1 ? "" : "s"} in this view. Tap a stage to filter.</p></div>
        <div className="flex gap-2"><NavButton href="/admin/outreach/import" size="md">Import CSV / PDF</NavButton><NavButton href="/admin/outreach/add" variant="primary" size="md">+ Add lead</NavButton></div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-6">
        {["all", ...PIPELINE].map((k) => {
          const [color, icon] = STAGE[k];
          const on = k === "all" ? !status : status === k;
          return (
            <Link key={k} href={link({ status: k === "all" || on ? "" : k })} aria-current={on ? "true" : undefined}
              className="rounded-2xl border-2 p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              style={{ borderColor: on ? color : "transparent", background: on ? `color-mix(in srgb, ${color} 12%, white)` : "white" }}>
              <span className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl text-white" style={{ background: color }}><Icon name={icon} /></span>
                <span className="text-2xl font-bold">{k === "all" ? all.length : counts[k]}</span>
              </span>
              <span className="mt-2 block text-xs font-semibold text-ink/70">{k === "all" ? "All" : statusLabel(k)}</span>
            </Link>
          );
        })}
      </div>

      <form key={`${who}|${service}|${text}`} className={`${card} flex flex-wrap items-end gap-3`} action="/admin/outreach/pipeline">
        {status && <input type="hidden" name="status" value={status} />}
        <div className="min-w-[180px] flex-1"><span className="mb-1 block text-xs font-semibold uppercase text-ink/60">Search</span><input name="q" defaultValue={text} placeholder="Company, contact or website" className={input} /></div>
        <div><span className="mb-1 block text-xs font-semibold uppercase text-ink/60">Owner</span>
          <select name="who" defaultValue={who} className={`${input} !w-auto`}><option value="all">Everyone</option><option value="me">Mine</option><option value="none">Unassigned</option>{team.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></div>
        <div><span className="mb-1 block text-xs font-semibold uppercase text-ink/60">Service</span>
          <select name="service" defaultValue={service} className={`${input} !w-auto`}><option value="">Any</option>{SERVICES.map((s) => <option key={s}>{s}</option>)}</select></div>
        <button className="rounded-full border border-brand bg-brand px-4 py-2 text-sm font-semibold text-white active:scale-95">Apply filters</button>
        <Link href="/admin/outreach/pipeline" className="px-2 py-2 text-sm font-semibold text-ink/60 hover:text-ink">Reset</Link>
      </form>

      {rows.length === 0 ? <p className={`${card} text-sm text-ink/70`}>No leads match.</p> : (
        <div className={`${card} overflow-x-auto !p-0`}>
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead><tr className="border-b border-line text-xs uppercase text-ink/55"><th className="px-4 py-2.5">Lead</th><th>Status</th><th>Services</th><th>Owner</th><th>Next follow-up</th><th>Last contact</th><th>Added by</th><th>Last activity</th><th className="text-right">Value</th><th className="px-4 text-right">Email</th></tr></thead>
            <tbody>
              {rows.map((c) => {
                const overdue = c.next_followup_at && c.next_followup_at < t && !TERMINAL.includes(c.status);
                return (
                  <tr key={c.id} className="border-b border-line last:border-0 hover:bg-mint/40">
                    <td className="px-4 py-2.5"><Link href={`/admin/outreach/company/${c.id}`} className="font-semibold hover:text-brand">{c.name}</Link>{c.unread_reply && <span className="ml-1.5"><Chip tone="green">new reply</Chip></span>}
                      <p className="text-xs text-ink/55">{[c.contact_name, c.country].filter(Boolean).join(" · ")}</p></td>
                    <td><Badge status={c.status} /></td>
                    <td className="text-xs">{c.services?.length ? <span className="flex flex-wrap gap-1">{c.services.map((x) => <Chip key={x} tone="blue">{x}</Chip>)}</span> : "—"}</td>
                    <td className="text-xs">{nameOf(c.assigned_to) || <span className="text-ink/40">—</span>}</td>
                    <td className={`text-xs ${overdue ? "font-bold text-brick" : ""}`}>{c.next_followup_at ? fmtDate(c.next_followup_at) : "—"}{overdue ? " (overdue)" : ""}</td>
                    <td className="text-xs">{fmtDate(c.last_contacted_at)}</td>
                    <td className="whitespace-nowrap text-xs">{nameOf(added[c.id]?.by) || nameOf(c.assigned_to) || <span className="text-ink/40">—</span>}<p className="text-ink/55">{fmtFull(added[c.id]?.at || c.created_at)}</p></td>
                    <td className="text-xs">{touched[c.id] ? <>{touched[c.id].what}<p className="text-ink/55">{nameOf(touched[c.id].by) ? `by ${nameOf(touched[c.id].by)} · ` : ""}{fmtFull(touched[c.id].at)}</p></> : <span className="text-ink/40">—</span>}</td>
                    <td className="text-right text-xs">{c.quote_value ? Number(c.quote_value).toLocaleString("en-GB") : "—"}</td>
                    <td className="px-4 text-right">{c.status !== "do_not_contact" && <NavButton href={`/admin/outreach/company/${c.id}#composer`} variant="primary">Compose</NavButton>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {rows.length === 300 && <p className="text-xs text-ink/55">Showing the 300 most recently updated. Use the filters to narrow down.</p>}
    </div>
  );
}
