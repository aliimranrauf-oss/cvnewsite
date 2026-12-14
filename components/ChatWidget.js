"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site, wa } from "../lib/site";
import { WhatsAppIcon } from "./Button";

const STORE = "oxr-chat-v1";
const MAX_LEN = 800;
const CHIPS = ["How much is a CV?", "AI receptionist for my business", "AI chatbot for my business", "How does ordering work?"];
const TAGS = /\[\[(LEAD|WHATSAPP|EMAIL|FORM)\]\]/g;

// Strip action tags from text and report which ones were present.
function parse(text) {
  const tags = [...text.matchAll(TAGS)].map((m) => m[1]);
  const clean = text.replace(TAGS, "").replace(/\[\[[A-Z]*$/, "").replace(/\n{3,}/g, "\n\n").trim();
  return { clean, tags: [...new Set(tags)] };
}

// Safe inline formatting: links for page paths, URLs and emails. Everything else stays plain text.
const LINK = /(\/(?:prices|contact|about|reviews|blog|refund|terms|privacy|disclaimer|ats-checker|services(?:\/[a-z-]+)?)(?![\w/-])|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.-]+[\w])/g;
function Rich({ text, onNavigate }) {
  const out = [];
  let last = 0, i = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const v = m[0];
    const cls = "font-semibold text-brand underline underline-offset-2 break-words";
    if (v.startsWith("/")) out.push(<Link key={i++} href={v} onClick={onNavigate} className={cls}>{v}</Link>);
    else if (v.includes("@") && !v.startsWith("http")) out.push(<a key={i++} href={`mailto:${v}`} className={cls}>{v}</a>);
    else out.push(<a key={i++} href={v} target="_blank" rel="noopener noreferrer" className={cls}>{v}</a>);
    last = m.index + v.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Dots() {
  return (
    <span className="inline-flex items-center gap-1" aria-label="Assistant is typing">
      {[0, 1, 2].map((d) => <i key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink/40" style={{ animationDelay: `${d * 0.15}s` }} />)}
    </span>
  );
}

function LeadForm({ note, onDone }) {
  const [state, setState] = useState({ status: "idle", message: "" });
  const [at] = useState(() => String(Date.now()));
  const inp = "block w-full min-w-0 rounded-xl border border-line bg-white px-3 py-2.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState({ status: "sending", message: "" });
    try {
      const res = await fetch("/api/chat/lead", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: f.get("name"), email: f.get("email"), phone: f.get("phone"), hp: f.get("hp_chat_9z"), renderedAt: at, consent: f.get("consent") === "on", note }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return setState({ status: "error", message: data.error || "Something went wrong. Please try again." });
      onDone();
    } catch {
      setState({ status: "error", message: "Connection problem. Please try again." });
    }
  }

  return (
    <form onSubmit={submit} className="mt-3 space-y-2.5 rounded-2xl border border-line bg-white p-3.5 text-ink">
      <div aria-hidden style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Leave empty<input name="hp_chat_9z" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <input name="name" required maxLength={80} autoComplete="name" placeholder="Your name" aria-label="Your name" className={inp} />
      <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="Email" aria-label="Email" className={inp} />
      <input name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="WhatsApp or phone (optional)" aria-label="WhatsApp or phone, optional" className={inp} />
      <label className="flex items-start gap-2 text-xs leading-snug text-ink/70">
        <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-brand" />
        <span>I agree to my details being used to reply, as described in the <Link href="/privacy" className="font-semibold text-brand underline">Privacy Policy</Link>.</span>
      </label>
      {state.status === "error" && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">{state.message}</p>}
      <button type="submit" disabled={state.status === "sending"} className="w-full rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink disabled:opacity-60">
        {state.status === "sending" ? "Sending…" : "Send my details"}
      </button>
    </form>
  );
}

function Actions({ tags, leadDone, note, onLeadDone, onNavigate }) {
  const btn = "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors";
  return (
    <div className="mt-3 flex flex-col gap-2">
      {tags.includes("LEAD") && !leadDone && <LeadForm note={note} onDone={onLeadDone} />}
      <div className="flex flex-wrap gap-2">
        {tags.includes("WHATSAPP") && <a href={wa("Hi, I was chatting on your website and have a question.")} target="_blank" rel="noopener noreferrer" className={`${btn} bg-brand text-white hover:bg-ink`}><WhatsAppIcon /> WhatsApp us</a>}
        {tags.includes("EMAIL") && <a href={`mailto:${site.email}`} className={`${btn} border border-ink/20 bg-white text-ink hover:border-brand hover:text-brand`}>Email us</a>}
        {tags.includes("FORM") && <Link href="/contact#order" onClick={onNavigate} className={`${btn} border border-ink/20 bg-white text-ink hover:border-brand hover:text-brand`}>Open the form</Link>}
      </div>
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]); // {role, content}
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [leadDone, setLeadDone] = useState(false);
  const [nudge, setNudge] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  // Restore the conversation for this browser tab.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) || "null");
      if (saved?.msgs?.length) setMsgs(saved.msgs);
      if (saved?.leadDone) setLeadDone(true);
      if (!saved?.nudged) {
        const t = setTimeout(() => { setNudge(true); }, 8000);
        return () => clearTimeout(t);
      }
    } catch { /* storage unavailable */ }
  }, []);
  useEffect(() => {
    try { sessionStorage.setItem(STORE, JSON.stringify({ msgs: msgs.slice(-30), leadDone, nudged: true })); } catch { /* ignore */ }
  }, [msgs, leadDone]);

  // Keep the newest message in view.
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end", behavior: "smooth" }); }, [msgs, open, leadDone]);

  // On phones the chat is full screen: stop the page behind it from scrolling, close with Escape.
  useEffect(() => {
    if (!open) return;
    const phone = window.matchMedia("(max-width: 639px)").matches;
    const prev = document.body.style.overflow;
    if (phone) document.body.style.overflow = "hidden";
    else inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const closeOnPhone = () => { if (window.matchMedia("(max-width: 639px)").matches) setOpen(false); };

  async function send(text) {
    const content = text.trim().slice(0, MAX_LEN);
    if (!content || busy) return;
    const history = [...msgs, { role: "user", content }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const setLast = (t) => setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content: t }]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST", headers: { "content-type": "application/json" }, signal: ctrl.signal,
        body: JSON.stringify({ messages: history.slice(-12).map((m) => ({ role: m.role, content: parse(m.content).clean })) }),
      });
      if ((res.headers.get("content-type") || "").includes("application/json")) {
        const data = await res.json().catch(() => ({}));
        setLast(data.error === "not-configured" || data.error === "busy"
          ? "Sorry, the chat is not available right now. Please message us on WhatsApp or use the contact form.\n[[WHATSAPP]]\n[[FORM]]"
          : data.error || "Something went wrong. Please try again.");
      } else if (!res.body) {
        setLast("Sorry, something went wrong. Please try again.");
      } else {
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let acc = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += dec.decode(value, { stream: true });
          setLast(acc);
        }
        if (!acc.trim()) setLast("Sorry, I could not answer that. Please try again or message us on WhatsApp.\n[[WHATSAPP]]");
      }
    } catch (e) {
      if (e.name !== "AbortError") setLast("Connection problem. Please check your internet and try again.");
    } finally {
      setBusy(false);
    }
  }

  const userNote = msgs.filter((m) => m.role === "user").slice(-4).map((m) => `Visitor: ${m.content}`).join("\n");

  function reset() {
    abortRef.current?.abort();
    setMsgs([]); setLeadDone(false); setBusy(false);
  }

  return (
    <>
      {/* Floating button. Sits above the WhatsApp button on phones. */}
      {!open && (
        <div className="fixed bottom-[5.25rem] right-5 z-40 flex flex-col items-end gap-2 md:bottom-5">
          {nudge && (
            <div className="relative max-w-[220px] rounded-2xl bg-white px-4 py-3 text-sm font-medium text-ink shadow-xl ring-1 ring-line">
              Questions about CVs, chatbots or prices? Ask me.
              <button onClick={() => setNudge(false)} aria-label="Dismiss" className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-ink text-xs text-white">×</button>
            </div>
          )}
          <button onClick={() => { setOpen(true); setNudge(false); }} aria-label="Open chat assistant"
            className="group flex items-center gap-2.5 rounded-full bg-ink py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-xl transition hover:bg-brand">
            <span className="relative grid h-6 w-6 place-items-center">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6"><path d="M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v8a2.5 2.5 0 01-2.5 2.5H11l-4.2 3.6a.6.6 0 01-1-.46V16H6.5A2.5 2.5 0 014 13.5v-8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-ink" />
            </span>
            Chat with us
          </button>
        </div>
      )}

      {open && (
        <div role="dialog" aria-label={`${site.name} chat assistant`}
          className="fixed inset-0 z-50 flex h-dvh w-full flex-col overflow-hidden bg-paper sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[620px] sm:max-h-[calc(100dvh-2.5rem)] sm:w-[400px] sm:rounded-3xl sm:border sm:border-line sm:shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 bg-ink px-4 py-3.5 text-white" style={{ paddingTop: "max(0.875rem, env(safe-area-inset-top))" }}>
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold">OR
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-ink" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold leading-tight">{site.name} Assistant</p>
              <p className="truncate text-xs text-white/70">AI assistant · replies instantly</p>
            </div>
            {msgs.length > 0 && <button onClick={reset} className="rounded-full px-3 py-1.5 text-xs font-medium text-white/80 hover:bg-white/10" aria-label="Start a new chat">New chat</button>}
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>

          {/* Messages */}
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
            <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-white px-4 py-3 text-sm leading-relaxed text-ink shadow-sm ring-1 ring-line">
              Hi, I&apos;m the {site.name} AI assistant. I can help with our CV, cover letter, LinkedIn and portfolio website services, an AI receptionist and AI chatbots for businesses, prices and how ordering works. What would you like to know?
            </div>
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {CHIPS.map((c) => <button key={c} onClick={() => send(c)} className="rounded-full border border-brand/30 bg-white px-3.5 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white">{c}</button>)}
                <a href={wa("Hi, I would like to talk to a person.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3.5 py-2 text-sm font-medium text-ink hover:border-brand hover:text-brand"><WhatsAppIcon /> Talk to a person</a>
              </div>
            )}
            {msgs.map((m, i) => {
              if (m.role === "user") return <div key={i} className="ml-auto max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-md bg-brand px-4 py-3 text-sm leading-relaxed text-white">{m.content}</div>;
              const { clean, tags } = parse(m.content);
              const isLast = i === msgs.length - 1;
              return (
                <div key={i} className="max-w-[92%]">
                  <div className="whitespace-pre-wrap break-words rounded-2xl rounded-tl-md bg-white px-4 py-3 text-sm leading-relaxed text-ink shadow-sm ring-1 ring-line">
                    {clean ? <Rich text={clean} onNavigate={closeOnPhone} /> : <Dots />}
                  </div>
                  {tags.length > 0 && !(isLast && busy) && <Actions tags={tags} leadDone={leadDone} note={userNote} onLeadDone={() => { setLeadDone(true); setMsgs((x) => [...x, { role: "assistant", content: "Thank you. We have your details and will reply soon, usually within one working day." }]); }} onNavigate={closeOnPhone} />}
                </div>
              );
            })}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="border-t border-line bg-white px-3 pt-3" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
            <div className="flex items-end gap-2">
              <textarea ref={inputRef} value={input} onChange={(e) => setInput(e.target.value.slice(0, MAX_LEN))} rows={1} maxLength={MAX_LEN}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
                placeholder="Type your question…" aria-label="Type your message"
                className="max-h-28 min-h-[46px] w-full min-w-0 flex-1 resize-none rounded-2xl border border-line bg-paper px-4 py-3 text-base leading-snug outline-none focus:border-brand focus:ring-2 focus:ring-brand/15" />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-brand text-white transition-colors hover:bg-ink disabled:opacity-40">
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5"><path d="M3.1 3.4a.8.8 0 011.1-.9l12.6 6.6a.8.8 0 010 1.4L4.2 17.1a.8.8 0 01-1.1-.9L4.7 11l6-1-6-1-1.6-5.6z" /></svg>
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] leading-snug text-ink/50">AI assistant. Please don&apos;t share sensitive documents here.</p>
          </form>
        </div>
      )}
    </>
  );
}
