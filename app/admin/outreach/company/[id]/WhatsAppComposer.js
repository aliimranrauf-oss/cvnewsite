"use client";
import { useState } from "react";
import ServicePicker from "./ServicePicker";
import { FollowUpChannel } from "../../Buttons";
import { buildServiceMessage } from "../../../../../lib/outreach/servicecopy";

export default function WhatsAppComposer({ companyId, company, domain, firstName, contact, templates, initialServices, initialKind, initialText, action }) {
  const [services, setServices] = useState(initialServices);
  const [kind, setKind] = useState(initialKind);
  const [text, setText] = useState(initialText);
  const [copied, setCopied] = useState(false);
  const change = (s, k) => {
    setServices(s); setKind(k);
    const m = buildServiceMessage({ services: s, kind: k, channel: "whatsapp", templates, name: firstName, company, domain });
    setText(m ? m.body : "");
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };
  return (
    <div className="space-y-3">
      <ServicePicker services={services} kind={kind} onChange={change} />
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={7} aria-label="WhatsApp message" placeholder="Tick a service, or type your message." className="w-full rounded-xl border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none" />
      <div className="flex flex-wrap items-center gap-2">
        {text.trim() && <FollowUpChannel channel="whatsapp" contact={contact} draft={{ body: text, services }} companyId={companyId} action={action} label="Open in WhatsApp" />}
        <button type="button" onClick={copy} disabled={!text.trim()} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold disabled:opacity-50">{copied ? "Copied ✓" : "Copy text"}</button>
      </div>
    </div>
  );
}
