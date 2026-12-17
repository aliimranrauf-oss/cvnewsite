import { requireAdmin, getActor } from "../../../lib/outreach/auth";
import { logoutAction } from "../login/actions";
import { dbReady, count } from "../../../lib/outreach/db";
import { SearchBox, SubmitButton, NavButton } from "./Buttons";
import Shell from "./Shell";
import "./admin.css";

export const metadata = { title: "Sales", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function OutreachLayout({ children }) {
  await requireAdmin();
  const [actor, newEnquiries] = await Promise.all([getActor(), count("enquiries", "status=eq.new")]);
  const top = (
    <>
      <SearchBox />
      <NavButton href="/admin/outreach/compose" variant="primary" size="md">Compose</NavButton>
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-sm font-bold uppercase text-brand">{(actor?.name || "A")[0]}</span>
        <span className="hidden text-sm font-semibold sm:block">{actor?.name || "Admin"}</span>
      </div>
      <form action={logoutAction}><SubmitButton pendingText="Leaving…" doneText="Bye">Log out</SubmitButton></form>
    </>
  );
  return (
    <Shell enquiries={newEnquiries} top={top}>
      {!dbReady() && <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-brick">Supabase env vars are missing (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY).</p>}
      {children}
    </Shell>
  );
}
