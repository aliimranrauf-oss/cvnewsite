import Link from "next/link";
import { requireAdmin } from "../../../lib/outreach/auth";
import { logoutAction } from "../login/actions";
import { dbReady } from "../../../lib/outreach/db";

export const metadata = { title: "Outreach tracker", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const nav = [["Today", "/admin/outreach"], ["Add lead", "/admin/outreach/add"], ["Log WhatsApp", "/admin/outreach/whatsapp"], ["Import", "/admin/outreach/import"], ["Templates", "/admin/outreach/templates"], ["Stats", "/admin/outreach/stats"], ["Settings", "/admin/outreach/settings"]];

export default async function OutreachLayout({ children }) {
  await requireAdmin();
  return (
    <div className="mx-auto max-w-6xl px-5 py-6">
      <div className="flex flex-wrap items-center gap-3">
        <form action="/admin/outreach/search" className="min-w-[240px] flex-1">
          <input name="q" placeholder="Search website, email, WhatsApp number or name…" className="w-full rounded-full border border-line bg-white px-4 py-2.5 text-sm focus:border-brand focus:outline-none" />
        </form>
        <form action={logoutAction}><button className="text-sm text-ink/60 hover:text-ink">Log out</button></form>
      </div>
      <nav className="mt-4 flex flex-wrap gap-1.5 text-sm font-medium">
        {nav.map(([l, h]) => <Link key={h} href={h} className="rounded-full px-3.5 py-1.5 text-ink/70 hover:bg-mint hover:text-ink">{l}</Link>)}
      </nav>
      {!dbReady() && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-brick">Supabase env vars are missing (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY).</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}
