"use client";
// Email composer: templates, AI assistant, and a human-approved send. Nothing is ever sent without the
// "Review & send" click followed by "Yes, send".
import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { sendEmailAction, aiAssistAction } from "../../actions";
import { Btn } from "../../Buttons";
import ServicePicker from "./ServicePicker";
import { buildServiceMessage, serviceVars, OFFER } from "../../../../../lib/outreach/servicecopy";

const fill = (text, vars) => String(text || "").replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (vars[k] ? vars[k] : m));
const cls = "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm focus:border-brand focus:outline-none";
const lab = "mb-1 block text-xs font-semibold uppercase tracking-wide text-ink/60";

export default function Composer({ companyId, company, domain, firstName, emails, templates, categories, senders, defaultFrom, aiOn, sendOn, hasThread, lastSubject, followup, signature, footer, sentToday, limit, initialServices }) {
  const router = useRouter();
  const [to, setTo] = useState(emails[0] || "");
  const [cc, setCc] = useState("");
  const [from, setFrom] = useState(defaultFrom || senders[0] || "");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [templateId, setTemplateId] = useState("");
  const [person, setPerson] = useState(firstName || "");
  const [instruction, setInstruction] = useState("");
  const [inThread, setInThread] = useState(Boolean(hasThread && followup));
  const [footerOn, setFooterOn] = useState(true);
  const [aiUsed, setAiUsed] = useState(false);
  const [subjects, setSubjects] = useState([]);
  const [busy, setBusy] = useState("");
  const [step, setStep] = useState("edit"); // edit | confirm | dup | sent
  const [msg, setMsg] = useState(null);
  const [, start] = useTransition();
  const [leaving, setLeaving] = useState(false); // after a first email: heading to the new-leads list
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const [services, setServices] = useState(initialServices);
  const [kind, setKind] = useState(followup ? "followup" : "first");
  const [auto, setAuto] = useState(null); // last generated text, so hand edits are never overwritten silently
  const vars = { ...serviceVars(services), name: person || "there", first_name: person || "there", company, business_name: company, domain, website: domain };
  const generate = (s, k) => {
    const m = buildServiceMessage({ services: s, kind: k, templates, name: person, company, domain, lastSubject });
    if (!m) return;
    setSubject(m.subject); setBody(m.body); setTemplateId(m.templateId); setAuto({ subject: m.subject, body: m.body }); setAiUsed(false);
  };
  // On open, a first email is pre-filled: ticked services, or the New Year offer (chatbot + receptionist) when none are ticked.
  useEffect(() => {
    if (followup || subject || body) return;
    const s = services.length ? services : OFFER.active ? OFFER.services : [];
    if (s.length) generate(s, kind);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const untouched = (!subject && !body) || (auto && auto.subject === subject && auto.body === body);
  const changeServices = (s, k) => { setServices(s); setKind(k); if (untouched) generate(s, k); };
  const applyTemplate = (id) => {
    setTemplateId(id);
    const t = templates.find((x) => x.id === id);
    if (!t) return;
    setSubject(fill(t.subject, vars) || (followup && lastSubject ? (/^re:/i.test(lastSubject) ? lastSubject : `Re: ${lastSubject}`) : ""));
    setBody(fill(t.body, vars));
    setAuto(null);
  };

  const ai = (mode) => {
    setMsg(null); setBusy(mode);
    start(async () => {
      try {
        const r = await aiAssistAction({ companyId, mode, instruction, subject, body });
        if (r?.error) setMsg({ bad: true, text: r.error });
        else if (r?.subjects) setSubjects(r.subjects);
        else if (r?.ok) { if (r.subject) setSubject(r.subject); setBody(r.body || ""); setAiUsed(true); setSubjects([]); setMsg({ text: "AI draft ready. Read it, edit anything, then send. Nothing has been sent." }); }
      } catch { setMsg({ bad: true, text: "AI request failed. Try again." }); }
      setBusy("");
    });
  };

  const send = (confirmDup = false) => {
    setMsg(null); setBusy("send");
    start(async () => {
      try {
        const r = await sendEmailAction({ companyId, to, cc, from, subject, body, templateId, services, inThread, includeFooter: footerOn, aiAssisted: aiUsed, confirmDup });
        if (r?.warn) { setStep("dup"); setMsg({ bad: true, text: r.message }); }
        else if (r?.error) { setStep("edit"); setMsg({ bad: true, text: r.error }); }
        else { setStep("sent"); setMsg({ text: r.warning || "✓ Email sent. It is saved in the timeline and replies will appear here." }); setBody(""); setSubject(""); setTemplateId(""); setAiUsed(false); router.refresh();
          // First email to a new lead: show "sent", then go to the list of new leads so the next one is one click away.
          if (!followup) { setLeaving(true); timer.current = setTimeout(() => router.push("/admin/outreach/pipeline?status=new"), 1600); }
        }
      } catch { setStep("edit"); setMsg({ bad: true, text: "Sending failed. Check your connection and the timeline before retrying." }); }
      setBusy("");
    });
  };

  const aiBtn = (mode, text, needsDraft = true) => (
    <Btn type="button" variant="ghost" size="sm" busy={busy === mode} busyText="Thinking…" disabled={!aiOn || Boolean(busy) || (needsDraft && !body.trim())} onClick={() => ai(mode)}>{text}</Btn>
  );

  if (!sendOn) return <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Sending from the dashboard is not connected yet. Add a Gmail token with the <b>gmail.send</b> permission (SALES_UPGRADE.md, step 3). Until then use “Open in Gmail” below.</p>;

  return (
    <div className="space-y-3">
      <ServicePicker services={services} kind={kind} onChange={changeServices} />
      {services.length > 0 && !untouched && <button type="button" onClick={() => generate(services, kind)} className="text-xs font-semibold text-brand hover:underline">Replace my text with a message for the ticked services</button>}
      <div className="grid gap-3 sm:grid-cols-2">
        <div><span className={lab}>To</span>
          <input list="lead-emails" value={to} onChange={(e) => setTo(e.target.value)} placeholder="name@company.com" className={cls} />
          <datalist id="lead-emails">{emails.map((e) => <option key={e} value={e} />)}</datalist></div>
        <div><span className={lab}>CC (optional)</span><input value={cc} onChange={(e) => setCc(e.target.value)} placeholder="comma separated" className={cls} /></div>
        <div><span className={lab}>From</span>
          <select value={from} onChange={(e) => setFrom(e.target.value)} className={cls}>{senders.map((s) => <option key={s}>{s}</option>)}</select></div>
        <div><span className={lab}>Template</span>
          <select value={templateId} onChange={(e) => applyTemplate(e.target.value)} className={cls}>
            <option value="">— none —</option>
            {categories.map(([k, l]) => { const list = templates.filter((t) => t.category === k); return list.length ? <optgroup key={k} label={l}>{list.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</optgroup> : null; })}
            {templates.some((t) => !t.category) && <optgroup label="Your templates">{templates.filter((t) => !t.category).map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</optgroup>}
          </select></div>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-ink/60">
        <span>Their first name for {"{{name}}"}:</span>
        <input value={person} onChange={(e) => setPerson(e.target.value)} placeholder="e.g. Sara" className="w-32 rounded-lg border border-line bg-white px-2 py-1 text-sm" />
        {templateId && <button type="button" onClick={() => applyTemplate(templateId)} className="font-semibold text-brand hover:underline">Re-apply template</button>}
      </div>

      <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-3">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-violet-800">✨ AI writing assistant {!aiOn && <span className="normal-case text-violet-700/70">(add ANTHROPIC_API_KEY to enable)</span>}</p>
        <div className="flex flex-wrap gap-2">
          <input value={instruction} onChange={(e) => setInstruction(e.target.value)} placeholder="Tell AI what to write, e.g. “intro our AI receptionist, offer a demo”" className="min-w-[220px] flex-1 rounded-xl border border-line bg-white px-3 py-2 text-sm" />
          <Btn type="button" variant="primary" size="sm" busy={busy === "draft"} busyText="Writing…" disabled={!aiOn || Boolean(busy)} onClick={() => ai("draft")}>Write draft</Btn>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          <Btn type="button" variant="ghost" size="sm" busy={busy === "followup"} busyText="Thinking…" disabled={!aiOn || Boolean(busy)} onClick={() => ai("followup")}>Follow-up from thread</Btn>
          <Btn type="button" variant="ghost" size="sm" busy={busy === "reply"} busyText="Thinking…" disabled={!aiOn || Boolean(busy)} onClick={() => ai("reply")}>Reply to latest email</Btn>
          {aiBtn("rewrite", "Rewrite")}{aiBtn("grammar", "Fix grammar")}{aiBtn("shorter", "Shorter")}{aiBtn("persuasive", "More persuasive")}{aiBtn("subjects", "Subject ideas")}
        </div>
        {subjects.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">{subjects.map((s) => <button key={s} type="button" onClick={() => { setSubject(s); setSubjects([]); }} className="rounded-full border border-violet-300 bg-white px-2.5 py-1 text-xs hover:bg-violet-100 active:scale-95">{s}</button>)}</div>}
        <p className="mt-2 text-[11px] text-ink/55">AI only writes text for you to edit. It never sends anything and never agrees prices or dates for you: check every [bracket].</p>
      </div>

      <div><span className={lab}>Subject</span><input value={subject} onChange={(e) => setSubject(e.target.value)} className={cls} /></div>
      <div><span className={lab}>Message</span><textarea value={body} onChange={(e) => setBody(e.target.value)} rows={10} className={cls} placeholder="Write here, pick a template, or let AI draft it." />
        {(signature || (footerOn && footer)) && <p className="mt-1 whitespace-pre-wrap rounded-lg bg-paper px-3 py-2 text-xs text-ink/55">{[signature, footerOn ? footer : ""].filter(Boolean).join("\n\n")}<span className="mt-1 block italic">↑ added automatically when sent</span></p>}</div>
      <div className="flex flex-wrap items-center gap-4 text-xs text-ink/70">
        <label className="flex items-center gap-1.5"><input type="checkbox" checked={footerOn} onChange={(e) => setFooterOn(e.target.checked)} /> Include opt-out line</label>
        {hasThread && <label className="flex items-center gap-1.5"><input type="checkbox" checked={inThread} onChange={(e) => setInThread(e.target.checked)} /> Reply inside the existing Gmail thread</label>}
        <span className={sentToday >= limit ? "font-bold text-brick" : ""}>Sent today: {sentToday}/{limit}</span>
      </div>

      {msg && <p className={`rounded-lg px-3 py-2 text-sm ${msg.bad ? "bg-red-50 text-brick" : "bg-emerald-50 text-emerald-800"}`}>{msg.text}</p>}
      {leaving && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg bg-sky-50 px-3 py-2 text-sm text-sky-900">
          <span>Taking you to your new leads…</span>
          <button type="button" onClick={() => { clearTimeout(timer.current); setLeaving(false); }} className="font-semibold text-brand hover:underline">Stay on this lead</button>
        </div>
      )}

      {step === "dup" ? (
        <div className="flex flex-wrap gap-2"><Btn type="button" variant="danger" size="md" busy={busy === "send"} busyText="Sending…" onClick={() => send(true)}>Send anyway</Btn><Btn type="button" variant="ghost" size="md" onClick={() => { setStep("edit"); setMsg(null); }}>Cancel</Btn></div>
      ) : step === "confirm" ? (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm">
          <span>Send this to <b>{to}</b> from <b>{from}</b> now?</span>
          <Btn type="button" variant="primary" size="md" busy={busy === "send"} busyText="Sending…" onClick={() => send(false)}>Yes, send</Btn>
          <Btn type="button" variant="ghost" size="md" onClick={() => setStep("edit")}>Back to edit</Btn>
        </div>
      ) : (
        <Btn type="button" variant="primary" size="md" disabled={!to.trim() || !subject.trim() || !body.trim() || Boolean(busy)} onClick={() => { setMsg(null); setStep("confirm"); }}>Review & send</Btn>
      )}
    </div>
  );
}
