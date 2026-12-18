"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Icon from "./icons";

const NAV = [
  ["Today", "", "today", "#1560e8"], ["Leads", "/pipeline", "leads", "#2563ff"], ["Add lead", "/add", "add", "#2563ff"],
  ["Compose", "/compose", "compose", "#0891b2"], ["Enquiries", "/enquiries", "enquiries", "#7c3aed"], ["Log WhatsApp", "/whatsapp", "whatsapp", "#16a34a"],
  ["Import", "/import", "import", "#4f46e5"], ["Templates", "/templates", "templates", "#9333ea"], ["Stats", "/stats", "stats", "#ea580c"], ["Settings", "/settings", "settings", "#475569"],
];

const ADMIN_NAV = [["Activity", "/activity", "activity", "#0f766e"]];

export default function Shell({ enquiries, top, isOwner = false, children }) {
  const path = usePathname() || "";
  const router = useRouter();
  const [open, setOpen] = useState(false);
  // Installed app (PWA): no browser back button, so show our own on every page except Today.
  const [installed, setInstalled] = useState(false);
  useEffect(() => setInstalled(window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true), []);
  useEffect(() => setOpen(false), [path]);
  const sub = path.replace("/admin/outreach", "");
  const items = isOwner ? [...NAV.slice(0, 9), ...ADMIN_NAV, NAV[9]] : NAV;   // Activity log is for the Admin only
  const current = items.find(([, h]) => h && sub.startsWith(h)) || (sub.startsWith("/company") ? NAV[1] : NAV[0]);
  return (
    <div className="admin-ui min-h-screen" style={{ "--accent": current[3] }}>
      {open && <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-ink/50 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-60 flex-col overflow-y-auto bg-ink p-3 text-white lg:visible lg:translate-x-0 ${open ? "" : "invisible -translate-x-full"}`}>
        <p className="flex items-center gap-2.5 px-2 pb-5 pt-2 font-bold"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-sm font-extrabold">OT</span>Oxford Resume</p>
        <nav className="space-y-1 text-sm font-semibold">
          {items.map(([label, h, icon, color]) => {
            const on = current[1] === h;
            return (
              <Link key={label} href={`/admin/outreach${h}`} aria-current={on ? "page" : undefined} onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors ${on ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg text-white" style={{ background: color }}><Icon name={icon} className="h-4 w-4" /></span>
                {label}
                {h === "/enquiries" && enquiries > 0 && <span className="ml-auto rounded-full bg-red-600 px-2 text-xs">{enquiries}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 flex flex-wrap items-center gap-3 border-b border-line bg-white px-4 py-3 sm:px-6">
          <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="rounded-xl border border-line p-2 lg:hidden"><Icon name="menu" /></button>
          {installed && sub !== "" && (
            <button type="button" aria-label="Go back" onClick={() => (window.history.length > 1 ? router.back() : router.push("/admin/outreach"))} className="rounded-xl border border-line p-2"><Icon name="back" /></button>
          )}
          {top}
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
