import { select } from "../../../../lib/outreach/db";
import { isOwner } from "../../../../lib/outreach/auth";
import { saveTemplate, deleteTemplate, duplicateTemplate } from "../actions";
import { TEMPLATE_CATEGORIES, SERVICES } from "../../../../lib/outreach/constants";
import { card, input, label } from "../ui";
import { SubmitButton } from "../Buttons";

function Form({ t }) {
  return (
    <form action={saveTemplate} className="space-y-3">
      {t && <input type="hidden" name="id" value={t.id} />}
      <div className="grid gap-3 sm:grid-cols-3">
        <div><span className={label}>Name</span><input name="name" required defaultValue={t?.name} className={input} /></div>
        <div><span className={label}>Channel</span><select name="channel" defaultValue={t?.channel || "email"} className={input}><option value="email">Email</option><option value="whatsapp">WhatsApp</option></select></div>
        <div><span className={label}>Subject (email)</span><input name="subject" defaultValue={t?.subject || ""} className={input} /></div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div><span className={label}>Category</span><select name="category" defaultValue={t?.category || ""} className={input}><option value="">— none (auto-pick by name) —</option>{TEMPLATE_CATEGORIES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
        <div><span className={label}>Service</span><select name="service" defaultValue={t?.service || ""} className={input}><option value="">Any</option>{SERVICES.map((x) => <option key={x}>{x}</option>)}</select></div>
      </div>
      <div><span className={label}>Body — use {"{{name}}"}, {"{{company}}"}, {"{{services}}"} and {"{{service_details}}"} (offer: {"{{offer_discount}}"}, {"{{offer_end}}"})</span><textarea name="body" required rows={t ? 5 : 6} defaultValue={t?.body} className={input} /></div>
      <SubmitButton variant={t ? "ghost" : "primary"} size={t ? "sm" : "md"} doneText={t ? "Saved" : "Added"}>{t ? "Save changes" : "Add template"}</SubmitButton>
    </form>
  );
}

export default async function Templates() {
  const owner = await isOwner();
  const [templates, msgs] = await Promise.all([
    select("ot_templates", "order=created_at.desc"),
    select("ot_messages", "select=company_id,direction,template_id&template_id=not.is.null&limit=100000"),
  ]);
  const stat = (id) => {
    const mine = msgs.filter((m) => m.template_id === id && m.direction === "outbound");
    const sentTo = new Set(mine.map((m) => m.company_id));
    const replied = new Set(msgs.filter((m) => m.direction === "inbound" && sentTo.has(m.company_id)).map((m) => m.company_id));
    return { sent: mine.length, replies: replied.size };
  };
  const groups = [...TEMPLATE_CATEGORIES.map(([k, l]) => [k, l, templates.filter((t) => t.category === k)]), ["_none", "Your templates (auto-picked by name)", templates.filter((t) => !t.category || !TEMPLATE_CATEGORIES.some(([k]) => k === t.category))]];
  return (
    <div className="max-w-3xl space-y-5">
      <h1 className="text-2xl font-bold">Templates</h1>
      <div className={card}><h2 className="mb-3 font-bold">New template</h2><Form /></div>
      {groups.map(([gk, gl, list]) => list.length ? (
        <div key={gk} className="space-y-3"><h2 className="pt-2 text-sm font-bold uppercase tracking-wide text-ink/55">{gl}</h2>
      {list.map((t) => { const st = stat(t.id); return (
        <details key={t.id} className={card}>
          <summary className="flex flex-wrap items-center justify-between gap-2"><span className="font-semibold">{t.name} <span className="text-xs font-normal text-ink/60">({t.channel}{t.service ? ` · ${t.service}` : ""})</span></span><span className="text-xs text-ink/60">sent {st.sent} · replies {st.replies}{st.sent ? ` · ${Math.round((st.replies / st.sent) * 100)}%` : ""}</span></summary>
          <div className="mt-4 space-y-3"><Form t={t} /><div className="flex gap-2"><form action={duplicateTemplate}><input type="hidden" name="id" value={t.id} /><SubmitButton doneText="Duplicated">Duplicate</SubmitButton></form>{owner && <form action={deleteTemplate}><input type="hidden" name="id" value={t.id} /><SubmitButton variant="danger" confirmText="Delete this template?" pendingText="Deleting…" doneText="Deleted">Delete template</SubmitButton></form>}</div></div>
        </details>); })}
        </div>) : null)}
      <p className="rounded-xl bg-mint p-3 text-xs text-ink/70">Tip: name follow-up templates “Follow up 1”, “Follow up 2”… The Today screen picks them automatically for the 1st, 2nd… follow-up. Use {"{{name}}"} and {"{{company}}"} inside the text.</p>
      <p className="text-xs text-ink/60">Template stats count messages sent with the template selected (dashboard emails and logged WhatsApp). Emails written in Gmail itself are not linked to a template. Starter templates contain [bracketed] spots to fill in before sending.</p>
    </div>
  );
}
