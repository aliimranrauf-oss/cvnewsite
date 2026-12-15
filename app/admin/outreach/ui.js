// Small shared UI bits for the outreach admin (Tailwind classes only, no extra deps).
export const card = "rounded-2xl border border-line bg-white p-5";
export const input = "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none";
export const btn = "rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink disabled:opacity-50";
export const btnGhost = "rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-mint";
export const label = "mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/60";

const tone = {
  new: "bg-slate-100 text-slate-700", contacted: "bg-blue-50 text-blue-700", followup_due: "bg-amber-100 text-amber-800",
  replied: "bg-emerald-100 text-emerald-800", interested: "bg-emerald-100 text-emerald-800", won: "bg-emerald-600 text-white",
  not_interested: "bg-slate-200 text-slate-600", bad_email: "bg-red-100 text-red-700", closed: "bg-slate-200 text-slate-600", do_not_contact: "bg-red-600 text-white",
};
export function Badge({ status }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone[status] || tone.new}`}>{String(status).replace(/_/g, " ")}</span>;
}
export const ChannelTag = ({ channel }) => channel ? <span className="rounded bg-mint px-1.5 py-0.5 text-[11px] font-semibold uppercase text-brand">{channel === "whatsapp" ? "WhatsApp" : "Email"}</span> : null;
export const Stat = ({ title, value, hint, warn }) => (
  <div className={`${card} ${warn ? "border-brick" : ""}`}><p className="text-xs font-semibold uppercase tracking-wide text-ink/60">{title}</p><p className={`mt-1 text-3xl font-bold ${warn ? "text-brick" : ""}`}>{value}</p>{hint && <p className="mt-1 text-xs text-ink/60">{hint}</p>}</div>
);
