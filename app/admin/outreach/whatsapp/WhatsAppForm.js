"use client";
import { useActionState } from "react";
import { logWhatsApp } from "../actions";

const field = "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none";
const lab = "mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/60";

export default function WhatsAppForm({ companyId, companyName, number, templates, nowLocal }) {
  const [state, action, pending] = useActionState(logWhatsApp, null);
  return (
    <form action={action} className="space-y-4">
      {companyId && <input type="hidden" name="company_id" value={companyId} />}
      {companyName && <p className="rounded-xl bg-mint p-3 text-sm">Company: <b>{companyName}</b></p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={lab}>WhatsApp number</label><input name="number" required defaultValue={number || ""} placeholder="0300 1234567 or +44…" className={field} /></div>
        {!companyId && <div><label className={lab}>Company name (only needed for a new number)</label><input name="name" className={field} /></div>}
        <div><label className={lab}>Date and time</label><input type="datetime-local" name="date" defaultValue={nowLocal} className={field} /></div>
        <div><label className={lab}>Template used (optional)</label>
          <select name="template_id" className={field}><option value="">—</option>{templates.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
      </div>
      <div><label className={lab}>Message text (optional)</label><textarea name="body" rows={4} className={field} /></div>
      <fieldset className="flex gap-5 text-sm">
        <label className="flex items-center gap-2"><input type="radio" name="direction" value="outbound" defaultChecked /> I sent this</label>
        <label className="flex items-center gap-2"><input type="radio" name="direction" value="inbound" /> Log reply received (stops follow-ups)</label>
      </fieldset>
      {state?.error && <p className="text-sm text-brick">{state.error}</p>}
      <button disabled={pending} className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink disabled:opacity-50">{pending ? "Saving…" : "Save"}</button>
    </form>
  );
}
