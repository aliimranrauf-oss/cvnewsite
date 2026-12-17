"use client";
// Client-side UI kit for the outreach admin.
// Every button here changes colour the moment it is pressed (active), shows a spinner while the
// server is working (amber) and flashes green with a tick when it finished.
import { createContext, useContext, useEffect, useRef, useState, useTransition } from "react";
import { useFormStatus } from "react-dom";
import Link, { useLinkStatus } from "next/link";
import { usePathname, useRouter } from "next/navigation";

export const Spinner = ({ className = "h-3.5 w-3.5" }) => (
  <svg className={`${className} animate-spin`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity=".25" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
const Tick = () => (
  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

const base = "inline-flex select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition-all duration-150 active:scale-95 disabled:cursor-wait";
const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-4 py-2 text-sm" };
const looks = {
  ghost: "border border-line bg-white text-ink hover:border-brand/40 hover:bg-mint active:border-brand active:bg-brand active:text-white",
  primary: "border border-brand bg-brand text-white shadow-sm hover:border-ink hover:bg-ink active:bg-navy",
  ok: "border border-emerald-600/60 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white active:bg-emerald-700 active:text-white",
  danger: "border border-brick/50 bg-white text-brick hover:bg-brick hover:text-white active:bg-brick active:text-white",
  mail: "border border-brand bg-white text-brand hover:bg-brand hover:text-white active:bg-navy active:text-white",
  wa: "border border-[#1faa59] bg-white text-[#168a47] hover:bg-[#1faa59] hover:text-white active:bg-[#128040] active:text-white",
  amber: "border border-amber-500 bg-amber-500 text-white hover:bg-amber-600 active:bg-amber-700",
};
const busyLook = "!border-amber-500 !bg-amber-500 !text-white";
const doneLook = "!border-emerald-600 !bg-emerald-600 !text-white";
export const look = (variant = "ghost", size = "sm", extra = "") => `${base} ${sizes[size]} ${looks[variant]} ${extra}`;

/** Use inside any <form action={...}>. */
export function SubmitButton({ children, pendingText = "Working…", doneText = "Done", variant = "ghost", size = "sm", confirmText, className = "", ...rest }) {
  const { pending } = useFormStatus();
  const [done, setDone] = useState(false);
  const was = useRef(false);
  useEffect(() => {
    if (pending) { was.current = true; return; }
    if (was.current) { was.current = false; setDone(true); const t = setTimeout(() => setDone(false), 1800); return () => clearTimeout(t); }
  }, [pending]);
  return (
    <button
      {...rest}
      disabled={pending || rest.disabled}
      onClick={(e) => { if (confirmText && !window.confirm(confirmText)) e.preventDefault(); }}
      className={look(variant, size, `${pending ? busyLook : done ? doneLook : ""} ${className}`)}
    >
      {pending ? <><Spinner />{pendingText}</> : done ? <><Tick />{doneText}</> : children}
    </button>
  );
}

/** Plain button (not in a form) with busy / success states. */
export function Btn({ children, busy, success, busyText = "Working…", doneText = "Done", variant = "primary", size = "md", className = "", ...rest }) {
  return (
    <button {...rest} disabled={busy || rest.disabled} className={look(variant, size, `disabled:opacity-60 ${busy ? busyLook : success ? doneLook : ""} ${className}`)}>
      {busy ? <><Spinner />{busyText}</> : success ? <><Tick />{doneText}</> : children}
    </button>
  );
}

/** A Link that looks like a button and shows a spinner while the next page loads. */
function LinkInner({ children }) {
  const { pending } = useLinkStatus();
  return <>{pending && <Spinner />}{children}</>;
}
export function NavButton({ href, children, variant = "ghost", size = "sm", className = "" }) {
  return <Link href={href} className={look(variant, size, className)}><LinkInner>{children}</LinkInner></Link>;
}

// ---------- rows that disappear as soon as you act on them ----------
const RowCtx = createContext(null);
export function Row({ children, className = "" }) {
  const [gone, setGone] = useState(false);
  return (
    <RowCtx.Provider value={() => setGone(true)}>
      <div className={`${className} transition-all duration-300 ${gone ? "pointer-events-none !mt-0 max-h-0 overflow-hidden !border-0 !p-0 opacity-0" : "max-h-[700px]"}`}>{children}</div>
    </RowCtx.Provider>
  );
}

/** One-click server action without a <form>. `fields` become the FormData. */
export function QuickAction({ action, fields = {}, children, pendingText = "Saving…", doneText = "Done", variant = "ghost", size = "sm", hideRow = true, confirmText }) {
  const hide = useContext(RowCtx);
  const [st, setSt] = useState("idle");
  const [, start] = useTransition();
  const run = () => {
    if (confirmText && !window.confirm(confirmText)) return;
    setSt("busy");
    start(async () => {
      try {
        const fd = new FormData();
        for (const [k, v] of Object.entries(fields)) fd.set(k, v ?? "");
        await action(fd);
        setSt("done");
        if (hideRow && hide) setTimeout(hide, 650); else setTimeout(() => setSt("idle"), 1800);
      } catch { setSt("idle"); }
    });
  };
  return <Btn type="button" onClick={run} busy={st === "busy"} success={st === "done"} busyText={pendingText} doneText={doneText} variant={variant} size={size}>{children}</Btn>;
}

const fillUrl = {
  email: (to, d) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(d.subject || "")}&body=${encodeURIComponent(d.body || "")}`,
  whatsapp: (to, d) => `https://wa.me/${String(to).replace(/\D/g, "")}?text=${encodeURIComponent(d.body || "")}`,
};

/**
 * Follow-up / send button for ONE channel.
 * Step 1: opens Gmail compose or the WhatsApp chat with the message already written.
 * Step 2: the button turns amber -> "I sent it, mark done" which logs it and moves the next follow-up date.
 */
export function FollowUpChannel({ channel, contact, draft, companyId, action, label }) {
  const hide = useContext(RowCtx);
  const [step, setStep] = useState("idle"); // idle | opened | busy | done
  const [, start] = useTransition();
  const mail = channel === "email";
  const name = mail ? "Email" : "WhatsApp";
  if (!contact) {
    return <span className="inline-flex items-center rounded-full border border-dashed border-line px-3 py-1.5 text-xs text-ink/40" title={`No ${name} saved for this lead`}>No {name} saved</span>;
  }
  const open = () => { window.open(fillUrl[channel](contact, draft), "_blank", "noopener"); setStep("opened"); };
  const confirm = () => {
    setStep("busy");
    start(async () => {
      try {
        const fd = new FormData();
        fd.set("id", companyId); fd.set("channel", channel); fd.set("body", draft.body || ""); fd.set("subject", draft.subject || "");
        (draft.services || []).forEach((x) => fd.append("services", x));
        await action(fd);
        setStep("done");
        if (hide) setTimeout(hide, 650);
      } catch { setStep("opened"); }
    });
  };
  if (step === "idle") {
    return (
      <Btn type="button" variant={mail ? "mail" : "wa"} size="sm" onClick={open} title={contact}>
        {mail ? "✉" : "💬"} {label || (mail ? "Follow up by Email" : "Follow up by WhatsApp")}
      </Btn>
    );
  }
  if (step === "done") return <Btn type="button" success doneText={`${name} sent`} size="sm" />;
  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      <Btn type="button" variant="amber" size="sm" busy={step === "busy"} busyText="Saving…" onClick={confirm}>✓ I sent the {name} · mark done</Btn>
      {step === "opened" && <>
        <button type="button" onClick={open} className="rounded-full px-2 py-1 text-xs font-semibold text-brand hover:bg-mint active:scale-95">Open again</button>
        <button type="button" onClick={() => setStep("idle")} aria-label="Cancel" className="rounded-full px-2 py-1 text-xs text-ink/50 hover:bg-slate-100 active:scale-95">✕</button>
      </>}
    </span>
  );
}

// ---------- navigation ----------
function PillInner({ children }) {
  const { pending } = useLinkStatus();
  return <span className={pending ? "animate-pulse" : ""}>{children}</span>;
}
export function NavLinks({ items }) {
  const path = usePathname() || "";
  const active = (h) => (h === "/admin/outreach" ? path === h || path.startsWith("/admin/outreach/company") : path.startsWith(h));
  return (
    <nav className="no-scrollbar -mb-1 flex gap-1 overflow-x-auto pb-1 text-sm font-semibold">
      {items.map(([l, h]) => (
        <Link key={h} href={h} aria-current={active(h) ? "page" : undefined}
          className={`shrink-0 rounded-full px-3.5 py-1.5 transition-all duration-150 active:scale-95 ${active(h) ? "bg-ink text-white shadow-sm" : "text-ink/65 hover:bg-mint hover:text-ink active:bg-brand active:text-white"}`}>
          <PillInner>{l}</PillInner>
        </Link>
      ))}
    </nav>
  );
}

export function SearchBox() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [v, setV] = useState("");
  return (
    <form onSubmit={(e) => { e.preventDefault(); const q = v.trim(); if (q) start(() => router.push(`/admin/outreach/search?q=${encodeURIComponent(q)}`)); }} className="relative min-w-[200px] flex-1">
      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40">{pending ? <Spinner className="h-4 w-4" /> : <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>}</span>
      <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Search website, email, WhatsApp number or name…" className="w-full rounded-full border border-line bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm transition-shadow focus:border-brand focus:shadow-md focus:outline-none" />
    </form>
  );
}
