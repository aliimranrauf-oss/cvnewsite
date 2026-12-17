import { label as statusLabel } from "../../../lib/outreach/constants";
// Small shared UI bits for the outreach admin (Tailwind classes only, no extra deps).
export const card = "o-card rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(10,20,48,0.04)]";
export const input = "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm transition-shadow focus:border-brand focus:shadow-[0_0_0_3px_rgba(21,96,232,0.12)] focus:outline-none";
// Class strings for plain <Link>s / legacy use. For real buttons use SubmitButton / Btn / NavButton from ./Buttons.
export const btn = "inline-flex items-center justify-center rounded-full border border-brand bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-ink active:scale-95 active:bg-navy disabled:opacity-50";
export const btnGhost = "inline-flex items-center justify-center rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-all duration-150 hover:bg-mint active:scale-95 active:bg-brand active:text-white";
export const label = "mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/60";

const tone = {
  new: "bg-slate-100 text-slate-700", contacted: "bg-blue-50 text-blue-700", followup_due: "bg-amber-100 text-amber-800",
  replied: "bg-emerald-100 text-emerald-800", interested: "bg-emerald-100 text-emerald-800", won: "bg-emerald-600 text-white",
  demo_requested: "bg-violet-100 text-violet-800", proposal_sent: "bg-indigo-100 text-indigo-800", negotiation: "bg-orange-100 text-orange-800", lost: "bg-slate-300 text-slate-700",
  not_interested: "bg-slate-200 text-slate-600", bad_email: "bg-red-100 text-red-700", closed: "bg-slate-200 text-slate-600", do_not_contact: "bg-red-600 text-white",
};
export function Badge({ status }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone[status] || tone.new}`}>{statusLabel(status)}</span>;
}
export const ChannelTag = ({ channel }) => channel ? (
  <span className={`rounded px-1.5 py-0.5 text-[11px] font-semibold uppercase ${channel === "whatsapp" ? "bg-green-100 text-green-700" : "bg-mint text-brand"}`}>{channel === "whatsapp" ? "WhatsApp" : "Email"}</span>
) : null;

const tiles = { blue: "bg-mint text-brand", amber: "bg-amber-100 text-amber-700", green: "bg-emerald-100 text-emerald-700", red: "bg-red-100 text-brick" };
export const Stat = ({ title, value, hint, warn, icon, color = "blue" }) => (
  <div className={`${card} flex items-start gap-3 ${warn ? "!border-brick/60" : ""}`}>
    {icon && <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${warn ? tiles.red : tiles[color]}`}>{icon}</span>}
    <div className="min-w-0">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-ink/55">{title}</p>
      <p className={`text-2xl font-bold leading-tight ${warn ? "text-brick" : ""}`}>{value}</p>
      {hint && <p className="text-xs text-ink/55">{hint}</p>}
    </div>
  </div>
);
export const PageTitle = ({ children, sub }) => (
  <div className="mb-1"><h1 className="text-2xl font-bold tracking-tight">{children}</h1>{sub && <p className="mt-1 text-sm text-ink/65">{sub}</p>}</div>
);

export const Chip = ({ children, tone = "slate" }) => {
  const t = { slate: "bg-slate-100 text-slate-700", blue: "bg-mint text-brand", amber: "bg-amber-100 text-amber-800", red: "bg-red-100 text-red-700", green: "bg-emerald-100 text-emerald-800" };
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${t[tone] || t.slate}`}>{children}</span>;
};
