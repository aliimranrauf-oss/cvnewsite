"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createLeadAction } from "../actions";
import { SubmitButton } from "../Buttons";
import { SERVICES, LEAD_SOURCES } from "../../../../lib/outreach/constants";

const field = "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none";
const lab = "mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/60";
const stamp = (v) => new Date(v).toLocaleString("en-GB", { timeZone: "Asia/Karachi", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const d = (v) => (v ? new Date(v).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—");

export default function AddForm({ team = [], meId = "" }) {
  const [state, action, pending] = useActionState(createLeadAction, null);
  const [v, setV] = useState({ website: "", email: "", whatsapp: "" });
  const [matches, setMatches] = useState([]);
  const timer = useRef();
  const formRef = useRef(null);
  const router = useRouter();
  const [closedKey, setClosedKey] = useState(null);   // the "saved" prompt the person already answered

  // After a successful save: clear every field (including the controlled ones) so the next lead can be typed straight away.
  useEffect(() => {
    if (!state?.ok) return;
    formRef.current?.reset();
    setV({ website: "", email: "", whatsapp: "" });
    setMatches([]);
  }, [state]);

  const addAnother = () => {
    setClosedKey(state?.key);
    setTimeout(() => formRef.current?.querySelector("input[name=name]")?.focus(), 50);
  };
  const showPrompt = state?.ok && state.key !== closedKey;

  // Live duplicate check, debounced ~300 ms.
  useEffect(() => {
    clearTimeout(timer.current);
    if (!v.website && !v.email && !v.whatsapp) { setMatches([]); return; }
    timer.current = setTimeout(async () => {
      try {
        const r = await fetch(`/api/outreach/check?${new URLSearchParams(v)}`);
        if (r.ok) setMatches((await r.json()).matches || []);
      } catch {}
    }, 300);
    return () => clearTimeout(timer.current);
  }, [v]);

  const on = (k) => (e) => { setV((p) => ({ ...p, [k]: e.target.value })) };
  const dnc = matches.find((m) => m.status === "do_not_contact");

  return (
    <form ref={formRef} action={action} className="space-y-4">
      {state?.ok && !showPrompt && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-900" role="status">
          <b>✓ Last saved:</b> {state.name} — by {state.by}, {stamp(state.at)}.{" "}
          <Link href={`/admin/outreach/company/${state.id}`} className="font-semibold underline">Open lead</Link>
        </div>
      )}
      {showPrompt && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/60 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="saved-title">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <p className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-xl text-emerald-700">✓</p>
            <h2 id="saved-title" className="text-lg font-bold">Lead saved</h2>
            <p className="mt-1 text-sm text-ink/70"><b>{state.name}</b> was added by {state.by} on {stamp(state.at)}.</p>
            <p className="mt-3 text-sm font-semibold">What would you like to do next?</p>
            <div className="mt-3 flex flex-col gap-2">
              <button type="button" onClick={addAnother} autoFocus className="rounded-full border border-brand bg-brand px-4 py-2.5 text-sm font-semibold text-white active:scale-95">+ Save &amp; add another lead</button>
              <button type="button" onClick={() => router.push(`/admin/outreach/company/${state.id}${state.email ? `?to=${encodeURIComponent(state.email)}` : ""}#composer`)} className="rounded-full border border-brand bg-white px-4 py-2.5 text-sm font-semibold text-brand active:scale-95">✉ Send email now</button>
              <button type="button" onClick={() => router.push("/admin/outreach")} className="rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink active:scale-95">Exit to main page</button>
            </div>
          </div>
        </div>
      )}
      {matches.map((m) => (
        <div key={m.id} className="rounded-xl border border-brick bg-red-50 p-4 text-sm text-brick">
          <b>{m.status === "do_not_contact" ? "DO NOT CONTACT." : "Already in your list."}</b>{" "}
          {m.name}: {m.last_contacted_at ? `contacted on ${d(m.last_contacted_at)} via ${m.last_channel || "—"}. ` : "added but not contacted yet. "}
          Status: {m.status.replace(/_/g, " ")}. Next follow-up: {d(m.next_followup_at)}. <span className="opacity-70">({m.reason})</span>{" "}
          <Link href={`/admin/outreach/company/${m.id}`} className="font-semibold underline">Open company</Link>
        </div>
      ))}
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={lab}>Company name</label><input name="name" className={field} /></div>
        <div><label className={lab}>Website</label><input name="website" value={v.website} onChange={on("website")} placeholder="https://www.example.com" className={field} /></div>
        <div><label className={lab}>Email</label><input name="email" value={v.email} onChange={on("email")} className={field} /></div>
        <div><label className={lab}>WhatsApp number</label><input name="whatsapp" value={v.whatsapp} onChange={on("whatsapp")} placeholder="0300 1234567 or +44…" className={field} /></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className={lab}>Contact person</label><input name="contact_name" className={field} /></div>
        <div><label className={lab}>Country</label><input name="country" className={field} /></div>
        <div><label className={lab}>Industry</label><input name="industry" placeholder="e.g. dental clinic" className={field} /></div>
        <div><label className={lab}>Lead source</label><select name="source" defaultValue="Cold email" className={field}>{LEAD_SOURCES.map((x) => <option key={x}>{x}</option>)}</select></div>
        <div><label className={lab}>Assigned to</label><select name="assigned_to" defaultValue={meId} className={field}><option value="">Unassigned</option>{team.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></div>
      </div>
      <div><label className={lab}>Services they may want</label><div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">{SERVICES.map((x) => <label key={x} className="flex items-center gap-1.5"><input type="checkbox" name="services" value={x} /> {x}</label>)}</div></div>
      <div><label className={lab}>Notes</label><textarea name="notes" rows={3} className={field} /></div>
      {state?.error && <p className="text-sm text-brick">{state.error}</p>}
      <div className="flex flex-wrap gap-3">
        {/* Always the first submit button: when a duplicate is found it is disabled, so pressing Enter can never trigger "Add anyway". */}
        <SubmitButton variant="primary" size="md" pendingText="Saving…" doneText="Saved" disabled={matches.length > 0} className="disabled:opacity-50">Save lead</SubmitButton>
        {matches.length > 0 && !dnc && (
          <SubmitButton name="force" value="1" variant="danger" size="md" pendingText="Saving…" doneText="Saved">Add anyway</SubmitButton>
        )}
      </div>
    </form>
  );
}
