import Link from "next/link";
import { select, inList, q } from "../../../../lib/outreach/db";
import { getSettings, findMatches, fmtDate } from "../../../../lib/outreach/logic";
import { classifyQuery } from "../../../../lib/outreach/normalize";
import { Badge, card } from "../ui";
import { NavButton } from "../Buttons";

export default async function Search({ searchParams }) {
  const { q: raw = "" } = await searchParams;
  const s = await getSettings();
  const query = classifyQuery(raw, s.default_country_code);
  let companies = [];
  if (raw.trim()) {
    if (query.kind === "name") companies = await select("ot_companies", `name=ilike.*${q(query.value.replace(/[*%]/g, ""))}*&limit=25`);
    else {
      const m = await findMatches({ domain: query.kind === "domain" ? query.value : null, email: query.kind === "email" ? query.value : null, phone: query.kind === "phone" ? query.value : null });
      companies = m.map((x) => x.company);
    }
  }
  const ids = inList(companies.map((c) => c.id));
  const [msgs, contacts] = companies.length
    ? await Promise.all([select("ot_messages", `select=id,company_id,direction,subject,body,sent_at&company_id=${ids}&order=sent_at.desc&limit=300`), select("ot_contacts", `company_id=${ids}`)])
    : [[], []];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Search: <span className="text-ink/60">{raw}</span></h1>
      {!raw.trim() && <p className="text-sm text-ink/70">Type a website, email, WhatsApp number or company name in the bar above.</p>}
      {raw.trim() && companies.length === 0 && (
        <div className={card}>
          <p className="font-semibold">Not contacted yet</p>
          <p className="mb-3 text-sm text-ink/70">Nothing in your list matches “{raw}”.</p>
          <NavButton href="/admin/outreach/add" variant="primary" size="md">Add it</NavButton>
        </div>
      )}
      {companies.map((c) => (
        <div key={c.id} className={card}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <Link href={`/admin/outreach/company/${c.id}`} className="text-lg font-bold hover:text-brand">{c.name}</Link> <Badge status={c.status} />
              <p className="text-xs text-ink/60">{c.domain || "no website"} · {contacts.filter((x) => x.company_id === c.id).map((x) => x.value).join(", ") || "no contacts"}</p>
              <p className="text-xs text-ink/60">Last contacted {fmtDate(c.last_contacted_at)} · next follow-up {fmtDate(c.next_followup_at)}</p>
            </div>
            <Link href={`/admin/outreach/company/${c.id}`} className="text-sm font-semibold text-brand">Open →</Link>
          </div>
          <div className="mt-3 space-y-1.5 border-t border-line pt-3">
            {msgs.filter((m) => m.company_id === c.id).slice(0, 5).map((m) => (
              <p key={m.id} className="truncate text-sm"><span className={m.direction === "inbound" ? "font-semibold text-emerald-700" : "text-ink/60"}>{m.direction === "inbound" ? "← received" : "→ sent"}</span> {fmtDate(m.sent_at)} · {m.subject ? m.subject + " — " : ""}{m.body.replace(/\s+/g, " ").slice(0, 120)}</p>
            ))}
            {msgs.every((m) => m.company_id !== c.id) && <p className="text-sm text-ink/60">No messages logged.</p>}
          </div>
        </div>
      ))}
    </div>
  );
}
