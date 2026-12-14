"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import useRegion from "./useRegion";
import { REGIONS, money } from "../lib/voice";

/* ------------------------------------------------------------------
   Simulated voice demo. Runs fully in the browser (no real conversation, no cost).
   It shows how an AI receptionist answers in English or Arabic, and how a
   persona edit (name, a price, closing time) changes the next answer.
   The real agent uses AI voice and understands natural speech.
------------------------------------------------------------------- */

const fmt = (h) => { const ap = h >= 12 ? "pm" : "am"; return `${((h + 11) % 12) + 1}${ap}`; };
const fmtAr = (h) => `${((h + 11) % 12) + 1} ${h >= 12 ? "مساءً" : "صباحاً"}`;

const BIZ = {
  property: {
    label: "Real estate", labelAr: "عقارات", name: "Skyline Properties", nameAr: "سكاي لاين للعقارات", agent: "Alex", agentAr: "أليكس",
    item: "Tenant finding fee", itemAr: "رسوم إيجاد المستأجر", price: 350, open: 10, close: 19,
    qs: [
      { en: "Can I book a viewing?", ar: "هل يمكنني حجز معاينة؟", lead: true,
        a: (c) => `Of course. I'll take a viewing request. May I have your name, number and the property you like? The team will confirm a time.${c.status.en}`,
        r: (c) => `بكل سرور. سأسجّل طلب المعاينة. هل يمكنني الحصول على اسمك ورقمك والعقار الذي يهمّك؟ سيؤكد الفريق الموعد.${c.status.ar}` },
      { en: "What is your tenant finding fee?", ar: "كم رسوم إيجاد المستأجر؟",
        a: (c) => `Our tenant finding fee is ${c.p(c.price)}. The team can explain exactly what it covers.`,
        r: (c) => `رسوم إيجاد المستأجر لدينا ${c.p(c.price)}. يمكن للفريق شرح ما تشمله بالتفصيل.` },
      { en: "Are you open now?", ar: "هل أنتم مفتوحون الآن؟",
        a: (c) => `We are open ${fmt(c.openH)} to ${fmt(c.closeH)}.${c.status.en}`,
        r: (c) => `ساعات عملنا من ${fmtAr(c.openH)} إلى ${fmtAr(c.closeH)}.${c.status.ar}` },
      { en: "Will my offer be accepted?", ar: "هل سيتم قبول عرضي؟",
        a: () => "I can't advise on offers or negotiate prices. I'll pass your details to an agent who can help. May I take your name and number?",
        r: () => "لا أستطيع تقديم المشورة بشأن العروض أو التفاوض على الأسعار. سأحوّل بياناتك إلى وكيل يمكنه مساعدتك. هل يمكنني أخذ اسمك ورقمك؟" },
    ],
  },
  clinic: {
    label: "Clinic", labelAr: "عيادة", name: "CareFirst Clinic", nameAr: "عيادة كير فيرست", agent: "Mia", agentAr: "ميا",
    item: "Dental cleaning", itemAr: "تنظيف الأسنان", price: 60, open: 9, close: 18,
    qs: [
      { en: "I'd like an appointment", ar: "أريد حجز موعد", lead: true,
        a: (c) => `Happy to help. I'll take an appointment request: your name, number and the treatment you need. The team will confirm a time.${c.status.en}`,
        r: (c) => `يسعدني ذلك. سأسجّل طلب الموعد: اسمك ورقمك والعلاج المطلوب. سيؤكد الفريق الوقت.${c.status.ar}` },
      { en: "How much is a dental cleaning?", ar: "كم سعر تنظيف الأسنان؟",
        a: (c) => `A dental cleaning is ${c.p(c.price)}. Would you like me to take an appointment request?`,
        r: (c) => `تنظيف الأسنان بسعر ${c.p(c.price)}. هل تريد أن أسجّل طلب موعد؟` },
      { en: "What are your opening hours?", ar: "ما هي ساعات العمل؟",
        a: (c) => `We are open ${fmt(c.openH)} to ${fmt(c.closeH)}.${c.status.en}`,
        r: (c) => `نعمل من ${fmtAr(c.openH)} إلى ${fmtAr(c.closeH)}.${c.status.ar}` },
      { en: "I have severe chest pain", ar: "أشعر بألم شديد في الصدر",
        a: () => "That sounds serious. I can't give medical advice. Please contact your local emergency services right now.",
        r: () => "يبدو هذا خطيراً. لا أستطيع تقديم نصائح طبية. يرجى الاتصال برقم الطوارئ المحلي فوراً." },
      { en: "Do you accept my insurance?", ar: "هل تقبلون التأمين الخاص بي؟",
        a: () => "I don't have that information. May I take your details so the team can answer you?",
        r: () => "لا تتوفر لدي هذه المعلومة. هل يمكنني أخذ بياناتك ليجيبك الفريق؟" },
    ],
  },
  home: {
    label: "Home services", labelAr: "خدمات منزلية", name: "RapidFix Plumbing", nameAr: "رابيد فيكس للسباكة", agent: "Jordan", agentAr: "جوردان",
    item: "Call-out fee", itemAr: "رسوم الزيارة", price: 60, open: 8, close: 18,
    qs: [
      { en: "My boiler stopped, can someone come today?", ar: "توقف السخان، هل يمكن لأحد الحضور اليوم؟", lead: true,
        a: () => "I'm sorry to hear that. I'm the AI receptionist. I'll take your name, address and number and flag this as urgent so the team can contact you as soon as possible.",
        r: () => "يؤسفني سماع ذلك. أنا المساعد الذكي. سأسجّل اسمك وعنوانك ورقمك وأضع علامة عاجل ليتصل بك الفريق في أقرب وقت." },
      { en: "How much is the call-out fee?", ar: "كم رسوم الزيارة؟",
        a: (c) => `The call-out fee is ${c.p(c.price)}. The team gives a quote after seeing the job.`,
        r: (c) => `رسوم الزيارة ${c.p(c.price)}. يقدّم الفريق عرض السعر بعد معاينة العمل.` },
      { en: "Which areas do you cover?", ar: "ما المناطق التي تغطونها؟",
        a: () => "We cover the city and nearby towns. The team confirms by postcode or area. Shall I take your location?",
        r: () => "نغطي المدينة والمناطق المجاورة. يؤكد الفريق حسب المنطقة. هل أسجّل موقعك؟" },
      { en: "Are you open now?", ar: "هل أنتم مفتوحون الآن؟",
        a: (c) => `Our team works ${fmt(c.openH)} to ${fmt(c.closeH)}.${c.status.en}`,
        r: (c) => `يعمل فريقنا من ${fmtAr(c.openH)} إلى ${fmtAr(c.closeH)}.${c.status.ar}` },
    ],
  },
  salon: {
    label: "Salon / restaurant", labelAr: "صالون / مطعم", name: "Noor Salon & Spa", nameAr: "نور صالون وسبا", agent: "Sara", agentAr: "سارة",
    item: "Haircut and blow-dry", itemAr: "قص وتصفيف الشعر", price: 35, open: 10, close: 20,
    qs: [
      { en: "I'd like to book for Saturday", ar: "أريد الحجز يوم السبت", lead: true,
        a: (c) => `Lovely. I'll take a booking request: name, number, treatment and preferred time. The team will confirm.${c.status.en}`,
        r: (c) => `رائع. سأسجّل طلب الحجز: الاسم والرقم والخدمة والوقت المفضّل. سيؤكد الفريق.${c.status.ar}` },
      { en: "How much is a haircut and blow-dry?", ar: "كم سعر القص والتصفيف؟",
        a: (c) => `A haircut and blow-dry is ${c.p(c.price)}. Would you like to book?`,
        r: (c) => `القص والتصفيف بسعر ${c.p(c.price)}. هل تودّين الحجز؟` },
      { en: "Do you take walk-ins?", ar: "هل تستقبلون بدون حجز؟",
        a: () => "Walk-ins are welcome when there is space, but booking is best. Shall I take a booking request?",
        r: () => "نرحّب بالزبائن بدون حجز عند توفر مكان، لكن الحجز المسبق أفضل. هل أسجّل طلب حجز؟" },
      { en: "Can I pay a deposit by card here?", ar: "هل يمكنني دفع عربون بالبطاقة هنا؟",
        a: () => "I can't take card details in this conversation. The team will send you a secure payment link.",
        r: () => "لا أستطيع أخذ بيانات البطاقة عبر الهاتف. سيرسل لك الفريق رابط دفع آمن." },
    ],
  },
};

const GREET = {
  en: (b, a) => `Hello, welcome to ${b}. I'm ${a}, the AI receptionist. How can I help?`,
  ar: (b, a) => `مرحباً، أهلاً بك في ${b}. أنا ${a}، موظف الاستقبال الذكي. كيف يمكنني مساعدتك؟`,
};

function Wave({ on }) {
  return (
    <div aria-hidden className="flex h-6 items-end gap-[3px]">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <span key={i} className="w-[3px] rounded-full bg-sky" style={{ height: on ? undefined : 4, animation: on ? `vd-wave 0.9s ${i * 0.09}s ease-in-out infinite` : "none", minHeight: 4, maxHeight: 24 }} />
      ))}
    </div>
  );
}

export default function VoiceDemo({ initial = "property" }) {
  const [region] = useRegion();
  const R = REGIONS[region];
  const [biz, setBiz] = useState(BIZ[initial] ? initial : "property");
  const [lang, setLang] = useState("en");
  const [live, setLive] = useState(false);
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);
  const [secs, setSecs] = useState(0);
  const [speak, setSpeak] = useState(false);
  const [lead, setLead] = useState(null);
  const [agentOverride, setAgentOverride] = useState({});
  const [priceOverride, setPriceOverride] = useState({});
  const [closeOverride, setCloseOverride] = useState({});
  const timers = useRef([]);
  const endRef = useRef(null);

  const b = BIZ[biz];
  const ar = lang === "ar";
  const agentName = agentOverride[biz] ?? (ar ? b.agentAr : b.agent);
  const price = priceOverride[biz] ?? Math.max(5, Math.round((b.price * R.fx) / 5) * 5);
  const closeH = closeOverride[biz] ?? b.close;
  const p = (n) => money(region, n);

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const stopSpeech = () => { try { window.speechSynthesis?.cancel(); } catch {} };

  const hang = () => { clearTimers(); stopSpeech(); setLive(false); setBusy(false); };
  useEffect(() => () => { clearTimers(); stopSpeech(); }, []);
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [live]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [log, busy]);

  // Changing business or language ends the current conversation so the transcript never mixes languages.
  useEffect(() => { hang(); setLog([]); setLead(null); setSecs(0); }, [biz, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  const say = (text) => {
    if (!speak) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = ar ? "ar-SA" : "en-GB";
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {}
  };

  const ctx = () => {
    const now = new Date();
    const h = now.getHours() + now.getMinutes() / 60;
    const open = h >= b.open && h < closeH;
    return {
      price, openH: b.open, closeH, p,
      status: {
        en: open ? " We're open right now." : " We're closed right now, but I can take your details and the team will reply when we open.",
        ar: open ? " نحن مفتوحون الآن." : " نحن مغلقون الآن، لكن يمكنني أخذ بياناتك وسيردّ الفريق عند الافتتاح.",
      },
    };
  };

  const start = () => {
    setLog([]); setLead(null); setSecs(0); setLive(true);
    const text = GREET[lang](ar ? b.nameAr : b.name, agentName);
    setBusy(true);
    timers.current.push(setTimeout(() => { setLog([{ who: "agent", text }]); setBusy(false); say(text); }, 700));
  };

  const ask = (q) => {
    if (!live || busy) return;
    const you = ar ? q.ar : q.en;
    setLog((l) => [...l, { who: "caller", text: you }]);
    setBusy(true);
    const c = ctx();
    const text = (ar ? q.r : q.a)(c);
    timers.current.push(setTimeout(() => {
      setLog((l) => [...l, { who: "agent", text }]);
      setBusy(false);
      say(text);
      if (q.lead) setLead({ time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }), kind: q.en });
    }, 900));
  };

  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss = String(secs % 60).padStart(2, "0");
  const hourOptions = useMemo(() => Array.from({ length: 24 - b.open - 1 }, (_, i) => b.open + 1 + i), [b.open]);

  const input = "block w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <style>{`@keyframes vd-wave{0%,100%{height:5px}50%{height:22px}} @media (prefers-reduced-motion: reduce){[style*="vd-wave"]{animation:none!important}}`}</style>

      {/* Persona sheet */}
      <div className="rounded-3xl border border-line bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold">Your persona sheet</h3>
          <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-brand">We edit it for you</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink/65">In real life you tell us by call, WhatsApp or form, and we update it. Try a change here, then start the demo.</p>

        <div className="mt-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink/50">Business type</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(BIZ).map(([k, v]) => (
              <button key={k} type="button" onClick={() => setBiz(k)} className={`rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors ${k === biz ? "border-brand bg-brand text-white" : "border-line text-ink/70 hover:border-brand hover:text-brand"}`}>{v.label}</button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink/50">Visitor language</p>
          <div className="inline-flex rounded-full border border-line p-1">
            {[["en", "English"], ["ar", "العربية"]].map(([k, l]) => (
              <button key={k} type="button" onClick={() => setLang(k)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${lang === k ? "bg-ink text-white" : "text-ink/70"}`}>{l}</button>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink/55">English and Arabic are included. Other languages: ask us first, we test the voice before we promise it.</p>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm"><span className="mb-1.5 block font-medium">Agent name</span>
            <input className={input} value={agentName} maxLength={20} onChange={(e) => setAgentOverride({ ...agentOverride, [biz]: e.target.value })} />
          </label>
          <label className="block text-sm"><span className="mb-1.5 block font-medium">{b.item} ({R.currency})</span>
            <input className={input} type="number" min="0" value={price} onChange={(e) => setPriceOverride({ ...priceOverride, [biz]: Math.max(0, Number(e.target.value) || 0) })} />
          </label>
          <label className="block text-sm sm:col-span-2"><span className="mb-1.5 block font-medium">Closing time</span>
            <select className={input} value={closeH} onChange={(e) => setCloseOverride({ ...closeOverride, [biz]: Number(e.target.value) })}>
              {hourOptions.map((h) => <option key={h} value={h}>{fmt(h)}</option>)}
            </select>
          </label>
        </div>

        <div className="mt-5 rounded-2xl bg-paper p-4 text-sm leading-relaxed text-ink/70">
          <p className="font-semibold text-ink">Always in the persona</p>
          <ul className="mt-2 space-y-1.5">
            <li>• Says it is an AI.</li>
            <li>• Only answers from approved information.</li>
            <li>• No card numbers by voice; sends a payment link.</li>
            <li>• No medical, legal or financial advice. Emergencies go to local services.</li>
          </ul>
        </div>
      </div>

      {/* Demo panel */}
      <div className="flex flex-col overflow-hidden rounded-3xl bg-ink text-white">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <p className="font-semibold">{ar ? b.nameAr : b.name}</p>
            <p className="text-xs text-white/60">{live ? `${agentName} (AI) · ${mm}:${ss}` : "Simulated demo, not a real conversation"}</p>
          </div>
          <Wave on={live && busy} />
        </div>

        <div className="min-h-[260px] flex-1 space-y-3 overflow-y-auto px-5 py-4" style={{ maxHeight: 360 }} aria-live="polite">
          {!live && log.length === 0 && <p className="pt-10 text-center text-sm text-white/60">Press “Start demo”, then tap what a visitor might say.</p>}
          {log.map((m, i) => (
            <div key={i} className={`flex ${m.who === "caller" ? "justify-end" : "justify-start"}`}>
              <p dir={ar ? "rtl" : "ltr"} className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.who === "caller" ? "bg-sky text-ink" : "bg-white/10"}`}>{m.text}</p>
            </div>
          ))}
          {busy && <p className="text-xs text-white/50">{agentName} is speaking…</p>}
          {lead && (
            <div className="rounded-2xl border border-white/15 bg-white p-4 text-ink">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">Sent to your WhatsApp · {lead.time}</p>
              <p className="mt-1 text-sm font-semibold">New request: {lead.kind}</p>
              <p className="text-sm text-ink/65">Visitor name, number and a short summary arrive here after every conversation.</p>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="border-t border-white/10 px-5 py-4">
          {live ? (
            <>
              <div className="flex flex-wrap gap-2">
                {b.qs.map((q) => (
                  <button key={q.en} type="button" disabled={busy} onClick={() => ask(q)} dir={ar ? "rtl" : "ltr"} className="rounded-full border border-white/25 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10 disabled:opacity-50 sm:text-sm">{ar ? q.ar : q.en}</button>
                ))}
              </div>
              <button type="button" onClick={hang} className="mt-4 w-full rounded-full bg-brick px-6 py-3 text-sm font-semibold text-white">End demo</button>
            </>
          ) : (
            <button type="button" onClick={start} className="w-full rounded-full bg-sky px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white">Start voice demo</button>
          )}
          <label className="mt-3 flex items-center gap-2 text-xs text-white/65">
            <input type="checkbox" checked={speak} onChange={(e) => { setSpeak(e.target.checked); if (!e.target.checked) stopSpeech(); }} />
            Read replies aloud using your browser voice (quality varies; the real agent uses a professional AI voice)
          </label>
        </div>
      </div>
    </div>
  );
}
