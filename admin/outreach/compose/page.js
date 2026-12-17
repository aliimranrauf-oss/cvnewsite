import { select, q } from "../../../../lib/outreach/db";
import { startEmailAction } from "../actions";
import { Badge, PageTitle, card, input, label } from "../ui";
import { SubmitButton, NavButton } from "../Buttons";

export const metadata = { title: "Compose" };

export default async function Compose({ searchParams }) {
  const sp = await searchParams;
  const text = String(sp.q || "").trim().slice(0, 80);
  const term = q(text.replace(/[*%,()]/g, ""));
  const rows = await select("ot_companies", `select=id,name,status,domain,ot_contacts(type,value)&status=neq.do_not_contact${text ? `&or=(name.ilike.*${term}*,domain.ilike.*${term}*)` : ""}&order=updated_at.desc&limit=30`);

  return (
    <div className="space-y-5">
      <PageTitle sub="Write to a new address, or pick a saved lead.">Compose email</PageTitle>
      {sp.error && <p className="rounded-xl bg-red-50 p-3 text-sm text-brick">{String(sp.error).slice(0, 200)}</p>}

      <form action={startEmailAction} className={`${card} flex flex-wrap items-end gap-3`}>
        <h2 className="w-full font-bold">New email address</h2>
        <label className="min-w-[220px] flex-1"><span className={label}>Email</span><input name="email" type="email" required className={input} /></label>
        <label className="min-w-[180px] flex-1"><span className={label}>Company name (optional)</span><input name="name" className={input} /></label>
        <SubmitButton variant="primary" size="md" pendingText="Opening…">Write email</SubmitButton>
      </form>

      <div className={card}>
        <h2 className="mb-3 font-bold">Saved leads</h2>
        <form action="/admin/outreach/compose" className="mb-2 flex gap-2">
          <input name="q" defaultValue={text} placeholder="Company or website" aria-label="Search leads" className={input} />
          <button className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white">Search</button>
        </form>
        <ul className="divide-y divide-line">
          {rows.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center gap-2 py-2.5 text-sm">
              <b>{c.name}</b><Badge status={c.status} />
              <span className="truncate text-ink/60">{c.ot_contacts?.find((x) => x.type === "email")?.value || "No email saved yet"}</span>
              <span className="ml-auto"><NavButton href={`/admin/outreach/company/${c.id}#composer`} variant="primary">Compose</NavButton></span>
            </li>
          ))}
        </ul>
        {rows.length === 0 && <p className="text-sm text-ink/70">No leads found. Use the email box above.</p>}
      </div>
    </div>
  );
}
