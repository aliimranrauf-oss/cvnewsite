import { getSettings } from "../../../../lib/outreach/logic";
import { gmailConfigured } from "../../../../lib/outreach/gmail";
import { saveSettings } from "../actions";
import { card, input, label } from "../ui";
import { SubmitButton } from "../Buttons";

export default async function Settings() {
  const s = await getSettings();
  const f = (title, name, value, hint, type = "text") => (
    <div><span className={label}>{title}</span><input name={name} type={type} defaultValue={value} className={input} />{hint && <p className="mt-1 text-xs text-ink/50">{hint}</p>}</div>
  );
  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="text-2xl font-bold">Settings</h1>
      <form action={saveSettings} className={`${card} space-y-4`}>
        <div><span className={label}>Sender addresses (your Send As addresses)</span><textarea name="sender_addresses" rows={2} defaultValue={(s.sender_addresses || []).join("\n")} className={input} /><p className="mt-1 text-xs text-ink/50">One per line. Only mail from these addresses, carrying the Gmail label, is treated as outreach.</p></div>
        <div className="grid gap-4 sm:grid-cols-2">
          {f("Gmail label", "gmail_label", s.gmail_label)}
          {f("Default country code", "default_country_code", s.default_country_code, "Used for numbers starting with 0, e.g. +92")}
          {f("Follow-up schedule (days)", "followup_schedule", (s.followup_schedule || []).join(", "), "Days after each send, e.g. 3, 7, 14")}
          {f("Max follow-ups", "max_followups", s.max_followups, "After the last one the lead closes automatically", "number")}
          {f("Daily email limit warning", "daily_send_limit", s.daily_send_limit, null, "number")}
        </div>
        <SubmitButton variant="primary" size="md" doneText="Settings saved">Save settings</SubmitButton>
      </form>
      <div className={card}>
        <h2 className="font-bold">Gmail connection</h2>
        <p className="mt-1 text-sm">{gmailConfigured() ? "✅ Credentials found in environment variables (read-only sync)." : "❌ Not connected. Add GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET and GMAIL_REFRESH_TOKEN on Vercel (same values as your other site)."}</p>
        <p className="mt-1 text-xs text-ink/60">Last sync: {s.gmail_last_sync_at ? new Date(s.gmail_last_sync_at).toLocaleString("en-GB", { timeZone: "Asia/Karachi" }) : "never"}{s.gmail_error ? ` · error: ${s.gmail_error}` : ""}</p>
      </div>
    </div>
  );
}
