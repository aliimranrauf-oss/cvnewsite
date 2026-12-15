import { select } from "../../../../lib/outreach/db";
import { saveTemplate, deleteTemplate } from "../actions";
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
      <div><span className={label}>Body — use {"{{name}}"} and {"{{company}}"}</span><textarea name="body" required rows={t ? 5 : 6} defaultValue={t?.body} className={input} /></div>
      <SubmitButton variant={t ? "ghost" : "primary"} size={t ? "sm" : "md"} doneText={t ? "Saved" : "Added"}>{t ? "Save changes" : "Add template"}</SubmitButton>
    </form>
  );
}

export default async function Templates() {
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
  return (
    <div className="max-w-3xl space-y-5">
      <h1 className="text-2xl font-bold">Templates</h1>
      <div className={card}><h2 className="mb-3 font-bold">New template</h2><Form /></div>
      {templates.map((t) => { const st = stat(t.id); return (
        <details key={t.id} className={card}>
          <summary className="flex flex-wrap items-center justify-between gap-2"><span className="font-semibold">{t.name} <span className="text-xs font-normal text-ink/60">({t.channel})</span></span><span className="text-xs text-ink/60">sent {st.sent} · replies {st.replies}{st.sent ? ` · ${Math.round((st.replies / st.sent) * 100)}%` : ""}</span></summary>
          <div className="mt-4 space-y-3"><Form t={t} /><form action={deleteTemplate}><input type="hidden" name="id" value={t.id} /><SubmitButton variant="danger" confirmText="Delete this template?" pendingText="Deleting…" doneText="Deleted">Delete template</SubmitButton></form></div>
        </details>); })}
      <p className="rounded-xl bg-mint p-3 text-xs text-ink/70">Tip: name follow-up templates “Follow up 1”, “Follow up 2”… The Today screen picks them automatically for the 1st, 2nd… follow-up. Use {"{{name}}"} and {"{{company}}"} inside the text.</p>
      <p className="text-xs text-ink/60">Template stats count WhatsApp messages logged with the template selected. Emails sent from Gmail are not linked to a template.</p>
    </div>
  );
}
