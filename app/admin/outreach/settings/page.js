import { getSettings } from "../../../../lib/outreach/logic";
import { gmailConfigured } from "../../../../lib/outreach/gmail";
import { sendConfigured } from "../../../../lib/outreach/send";
import { aiConfigured } from "../../../../lib/outreach/ai";
import { allowedEmails, getTeam, getActor, isOwner, roleLabel } from "../../../../lib/outreach/auth";
import { select } from "../../../../lib/outreach/db";
import { saveSettings, saveTeamName, addSuppression, removeSuppression } from "../actions";
import { card, input, label } from "../ui";
import { SubmitButton } from "../Buttons";

const ok = (v) => (v ? "✅" : "❌");

export default async function Settings() {
  const [s, team, actor, sup, owner] = await Promise.all([getSettings(), getTeam(), getActor(), select("ot_suppressions", "order=created_at.desc&limit=300"), isOwner()]);
  const f = (title, name, value, hint, type = "text") => (
    <div><span className={label}>{title}</span><input name={name} type={type} defaultValue={value} className={input} />{hint && <p className="mt-1 text-xs text-ink/50">{hint}</p>}</div>
  );
  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="text-2xl font-bold">Settings</h1>
      {!owner && <p className={`${card} text-sm text-ink/75`}>You are signed in as a <b>Worker</b>. Only the Admin can change the settings or the team. You can still add people to the do-not-contact list below.</p>}
      {owner && <form action={saveSettings} className={`${card} space-y-4`}>
        <div><span className={label}>Sender addresses (your Gmail “Send As” addresses)</span><textarea name="sender_addresses" rows={2} defaultValue={(s.sender_addresses || []).join("\n")} className={input} /><p className="mt-1 text-xs text-ink/50">One per line. Mail from these addresses is treated as outreach, and you can send from them in the composer.</p></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><span className={label}>Default “From” address</span><select name="send_from" defaultValue={s.send_from || ""} className={input}><option value="">First sender address</option>{(s.sender_addresses || []).map((a) => <option key={a}>{a}</option>)}</select></div>
          {f("Gmail label", "gmail_label", s.gmail_label)}
          {f("Default country code", "default_country_code", s.default_country_code, "Used for numbers starting with 0, e.g. +92")}
          {f("Follow-up schedule (days)", "followup_schedule", (s.followup_schedule || []).join(", "), "Days after each send, e.g. 3, 7, 14")}
          {f("Max follow-ups", "max_followups", s.max_followups, "After the last one the lead closes automatically", "number")}
          {f("Daily email limit", "daily_send_limit", s.daily_send_limit, "Start low (10–20 a day) on a new sending address and raise it slowly.", "number")}
        </div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="hard_send_limit" defaultChecked={s.hard_send_limit !== false} /> Block sending once the daily limit is reached (recommended)</label>
        <div><span className={label}>Email signature (added to every email sent from the dashboard)</span><textarea name="signature" rows={4} defaultValue={s.signature || ""} className={input} placeholder={"Grace Michell\nOxford Resume\noxfordresume.com"} /></div>
        <div><span className={label}>Opt-out line (added under the signature)</span><textarea name="unsubscribe_footer" rows={2} defaultValue={s.unsubscribe_footer || ""} className={input} /><p className="mt-1 text-xs text-ink/50">Keep this on every cold email. If someone replies asking to stop, press “Mark Do not contact” on their lead.</p></div>
        <SubmitButton variant="primary" size="md" doneText="Settings saved">Save settings</SubmitButton>
      </form>}

      {owner && <div className={card}>
        <h2 className="font-bold">Connections</h2>
        <ul className="mt-2 space-y-1 text-sm">
          <li>{ok(gmailConfigured())} Gmail reading (reply sync)</li>
          <li>{ok(sendConfigured())} Gmail sending (needs the <code>gmail.send</code> permission)</li>
          <li>{ok(aiConfigured())} AI assistant (<code>ANTHROPIC_API_KEY</code>)</li>
          <li>{ok(allowedEmails().length >= 2)} Two team logins (<code>ADMIN_EMAILS</code> has {allowedEmails().length})</li>
        </ul>
        <p className="mt-2 text-xs text-ink/60">Last sync: {s.gmail_last_sync_at ? new Date(s.gmail_last_sync_at).toLocaleString("en-GB", { timeZone: "Asia/Karachi" }) : "never"}{s.gmail_error ? ` · error: ${s.gmail_error}` : ""}</p>
      </div>}

      <div className={card}>
        <h2 className="font-bold">Team</h2>
        <p className="mb-2 text-xs text-ink/60">Names appear on emails, notes and assignments. People are added automatically the first time they log in (their email must be in <code>ADMIN_EMAILS</code>).</p>
        <div className="space-y-2">
          {team.map((m) => (
            <form key={m.id} action={saveTeamName} className="flex flex-wrap items-center gap-2"><input type="hidden" name="id" value={m.id} />
              <input name="name" defaultValue={m.name} className={`${input} !w-48`} /><span className="text-xs text-ink/55">{m.email}{m.id === actor?.id ? " (you)" : ""}</span><span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold">{roleLabel(m.email)}</span>{owner && <SubmitButton doneText="Saved">Rename</SubmitButton>}</form>
          ))}
        </div>
      </div>

      <div className={card}>
        <h2 className="font-bold">Do-not-contact list</h2>
        <p className="mb-3 text-xs text-ink/60">Checked before every send. Emails are added automatically when you mark a lead “Do not contact”. A <b>domain</b> entry blocks everyone at that company.</p>
        <form action={addSuppression} className="mb-3 flex flex-wrap items-end gap-2">
          <select name="type" className={`${input} !w-auto`}><option value="email">Email</option><option value="domain">Domain</option></select>
          <input name="value" required placeholder="name@company.com or company.com" className={`${input} !w-64`} />
          <input name="reason" placeholder="Reason (optional)" className={`${input} !w-48`} />
          <SubmitButton variant="primary" doneText="Added">Add</SubmitButton>
        </form>
        {sup.length === 0 && <p className="text-sm text-ink/60">Empty.</p>}
        <div className="divide-y divide-line text-sm">
          {sup.map((x) => (
            <div key={x.id} className="flex flex-wrap items-center gap-2 py-1.5"><span className="rounded bg-slate-100 px-1.5 text-[11px] font-semibold uppercase">{x.type}</span><b>{x.value}</b><span className="truncate text-xs text-ink/55">{x.reason}</span>
              {owner && <form action={removeSuppression} className="ml-auto"><input type="hidden" name="id" value={x.id} /><SubmitButton variant="ghost" confirmText="Remove from the do-not-contact list?" doneText="Removed">Remove</SubmitButton></form>}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
