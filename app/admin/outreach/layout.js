import { requireAdmin } from "../../../lib/outreach/auth";
import { logoutAction } from "../login/actions";
import { dbReady } from "../../../lib/outreach/db";
import { NavLinks, SearchBox, SubmitButton } from "./Buttons";

export const metadata = { title: "Outreach tracker", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const nav = [["Today", "/admin/outreach"], ["Add lead", "/admin/outreach/add"], ["Log WhatsApp", "/admin/outreach/whatsapp"], ["Import", "/admin/outreach/import"], ["Templates", "/admin/outreach/templates"], ["Stats", "/admin/outreach/stats"], ["Settings", "/admin/outreach/settings"]];

export default async function OutreachLayout({ children }) {
  await requireAdmin();
  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-6xl space-y-3 px-4 pb-2.5 pt-3 sm:px-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-sky text-sm font-extrabold text-white shadow-sm">OT</span>
              <div className="leading-tight"><p className="text-sm font-bold">Outreach</p><p className="text-[11px] text-ink/55">Admin</p></div>
            </div>
            <SearchBox />
            <form action={logoutAction}><SubmitButton pendingText="Leaving…" doneText="Bye">Log out</SubmitButton></form>
          </div>
          <NavLinks items={nav} />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-5">
        {!dbReady() && <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-brick">Supabase env vars are missing (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY).</p>}
        {children}
      </main>
    </div>
  );
}
