import { requireAdmin, getActor } from "../../../lib/outreach/auth";
import { logoutAction } from "../login/actions";
import { dbReady, count } from "../../../lib/outreach/db";
import { NavLinks, SearchBox, SubmitButton, NavButton } from "./Buttons";
import "./admin.css";

export const metadata = { title: "Sales", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function OutreachLayout({ children }) {
  await requireAdmin();
  const [actor, newEnquiries] = await Promise.all([getActor(), count("enquiries", "status=eq.new")]);
  const nav = [
    ["Today", "/admin/outreach"], ["✉ Compose", "/admin/outreach/compose"], ["Leads", "/admin/outreach/pipeline"], ["Add lead", "/admin/outreach/add"],
    [newEnquiries ? `Enquiries (${newEnquiries})` : "Enquiries", "/admin/outreach/enquiries"], ["Log WhatsApp", "/admin/outreach/whatsapp"],
    ["Import", "/admin/outreach/import"], ["Templates", "/admin/outreach/templates"], ["Stats", "/admin/outreach/stats"], ["Settings", "/admin/outreach/settings"],
  ];
  return (
    <div className="admin-ui min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-6xl space-y-3 px-4 pb-2.5 pt-3 sm:px-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-sky text-sm font-extrabold text-white shadow-sm">OT</span>
              <div className="leading-tight"><p className="text-sm font-bold">Sales</p><p className="text-[11px] text-ink/55">{actor?.name || "Admin"}</p></div>
            </div>
            <SearchBox />
            <NavButton href="/admin/outreach/compose" variant="primary" size="md">✉ Compose</NavButton>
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
