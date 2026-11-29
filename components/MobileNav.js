"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Button, { WhatsAppIcon } from "./Button";

// Accessible slide-in drawer: Esc closes, focus moves in and returns, page scroll is locked while open.
export default function MobileNav({ links, waHref }) {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const first = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    first.current?.focus();
    const button = btn.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      button?.focus();
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button ref={btn} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Open menu"
        className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white">
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      </button>
      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} aria-hidden />
          <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-ink p-5 text-white shadow-2xl">
            <button ref={first} type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="ml-auto grid h-11 w-11 place-items-center rounded-full border border-white/25">
              <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            <nav aria-label="Mobile" className="mt-4 flex-1 overflow-y-auto">
              {links.map(([l, h]) => (
                <Link key={l} href={h} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 text-lg font-semibold">{l}</Link>
              ))}
            </nav>
            <Button href={waHref} variant="sky" className="mt-4 w-full !py-4"><WhatsAppIcon /> WhatsApp us</Button>
          </div>
        </div>
      )}
    </div>
  );
}
