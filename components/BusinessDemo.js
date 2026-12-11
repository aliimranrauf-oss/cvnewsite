"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { gbp } from "../lib/site";

/* ------------------------------------------------------------------
   Live demo: an admin dashboard (left) that controls a chatbot (right).
   It runs fully in the browser and is a simplified simulation, so it
   costs nothing per visit. Real client chatbots use AI.
------------------------------------------------------------------- */

const PRESETS = {
  clinic: {
    label: "Clinic",
    business: "CareFirst Clinic",
    bot: "Mia",
    greeting: "Hi, I'm Mia from CareFirst Clinic. Ask me about our services, prices or opening hours.",
    hours: { open: "09:00", close: "18:00", always: false },
    services: [
      { id: 1, name: "General check-up", price: 45, on: true },
      { id: 2, name: "Dental cleaning", price: 60, on: true },
      { id: 3, name: "Skin consultation", price: 80, on: true },
      { id: 4, name: "Blood test package", price: 95, on: false },
    ],
    chips: ["What services do you offer?", "How much is a dental cleaning?", "Are you open now?", "Blood test price"],
  },
  property: {
    label: "Real estate",
    business: "Skyline Properties",
    bot: "Alex",
    greeting: "Hello, I'm Alex from Skyline Properties. I can help with viewings, valuations and fees.",
    hours: { open: "10:00", close: "19:00", always: false },
    services: [
      { id: 1, name: "Property viewing", price: 0, on: true },
      { id: 2, name: "Free valuation", price: 0, on: true },
      { id: 3, name: "Tenant finding", price: 350, on: true },
      { id: 4, name: "Property management", price: 120, on: false },
    ],
    chips: ["What services do you offer?", "Can I book a viewing?", "Tenant finding fee", "What are your opening hours?"],
  },
  restaurant: {
    label: "Restaurant",
    business: "Olive & Ember",
    bot: "Sam",
    greeting: "Welcome to Olive & Ember! I'm Sam. Ask me about the menu, prices or booking a table.",
    hours: { open: "12:00", close: "23:00", always: false },
    services: [
      { id: 1, name: "Table booking", price: 0, on: true },
      { id: 2, name: "Lunch set menu", price: 18, on: true },
      { id: 3, name: "Tasting menu", price: 55, on: true },
      { id: 4, name: "Private dining room", price: 250, on: false },
    ],
    chips: ["What do you offer?", "Tasting menu price", "Book a table", "When do you close?"],
  },
};

/* ---------- small helpers ---------- */
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9£$ ]+/g, " ").replace(/\s+/g, " ").trim();
const stem = (w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w);
const STOP = new Set(["with", "your", "that", "this", "from", "have", "what", "about", "service", "package", "price", "much", "cost", "does", "free"]);
const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmtTime = (t) => { const [h, m] = t.split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; return `${((h + 11) % 12) + 1}${m ? ":" + String(m).padStart(2, "0") : ""}${ap}`; };
const priceText = (p) => (Number(p) === 0 ? "free" : gbp(p));

function isOpen(hours, now) {
  if (hours.always) return true;
  if (!now) return null;
  const m = now.getHours() * 60 + now.getMinutes();
  const a = toMin(hours.open), b = toMin(hours.close);
  return a <= b ? m >= a && m < b : m >= a || m < b;
}
const hoursText = (h) => (h.always ? "We are open 24/7." : `We are open ${fmtTime(h.open)} to ${fmtTime(h.close)}.`);

function findServices(text, services) {
  const words = new Set(norm(text).split(" ").map(stem));
  return services
    .map((s) => {
      const toks = norm(s.name).split(" ").map(stem).filter((w) => w.length > 3 && !STOP.has(w));
      return { s, score: toks.filter((t) => words.has(t)).length };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.s);
}

function reply(text, cfg, open) {
  const t = norm(text);
  const on = cfg.services.filter((s) => s.on);
  const off = cfg.services.filter((s) => !s.on);
  const status = open === null ? "" : open ? " We're open right now." : " We're closed right now, but you can leave your details and the team will reply when we open.";
  const matched = findServices(text, cfg.services);
  const wantsPrice = /(price|cost|how much|fee|rate|charge|£|\$)/.test(t);
  const wantsBook = /(book|appointment|reserve|reservation|viewing|schedule|visit|table)/.test(t);
  const phone = /\d[\d\s-]{6,}/.test(text);

  if (phone) return { text: `Thank you, I've passed your details to the ${cfg.business} team and they will contact you.${status}`, lead: text };
  if (/^(hi|hello|hey|salam|assalam|good (morning|afternoon|evening))\b/.test(t)) return { text: cfg.greeting };
  if (/(thank|thanks|bye|great|perfect)/.test(t)) return { text: `You're welcome! Anything else I can help with?` };

  if (matched.length) {
    const s = matched[0];
    if (!s.on) {
      const alt = on.slice(0, 3).map((x) => x.name).join(", ");
      return { text: `Sorry, ${s.name} is not available at the moment.${alt ? ` I can help with: ${alt}.` : ""}` };
    }
    if (wantsBook) return { text: `Happy to arrange ${s.name} (${priceText(s.price)}). Please send your name and phone number and the team will confirm a time.${status}` };
    return { text: `${s.name} is ${priceText(s.price)}. Would you like to book it?` };
  }
  const hoursQ = /(hour|open|clos|timing|what time|when)/.test(t);
  if (hoursQ && !(wantsBook && !/(hour|open|clos)/.test(t))) return { text: `${hoursText(cfg.hours)}${status}` };
  if (wantsBook) return { text: `I'd be happy to help with that. Please send your name and phone number, and the team will confirm.${status}` };
  if (/(service|offer|menu|what do you|list|everything|help with|price|cost|how much|fee)/.test(t) || wantsPrice) {
    if (!on.length) return { text: "We don't have any services available right now. Please check back soon." };
    return { text: `Here's what we offer right now:\n${on.map((s) => `• ${s.name}: ${priceText(s.price)}`).join("\n")}` };
  }
  return { text: `I don't have that information, but I can pass your question to the ${cfg.business} team. Please send your name and phone number.` };
}

/* ---------- UI bits ---------- */
function Switch({ on, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? "bg-brand" : "bg-ink/25"}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}
const field = "w-full min-w-0 rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";

export default function BusinessDemo() {
  const [presetKey, setPresetKey] = useState("clinic");
  const [cfg, setCfg] = useState(PRESETS.clinic);
  const [online, setOnline] = useState(true);
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState([]);
  const [leads, setLeads] = useState([]);
  const [now, setNow] = useState(null);
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const scroller = useRef(null);
  const nextId = useRef(100);

  useEffect(() => {
    setNow(new Date());
    const i = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(i);
  }, []);
  useEffect(() => { if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight; }, [msgs]);

  const open = useMemo(() => isOpen(cfg.hours, now), [cfg.hours, now]);
  const stamp = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const log = (key, text) => setLogs((l) => [{ key, text, at: stamp() }, ...(l[0]?.key === key ? l.slice(1) : l)].slice(0, 6));

  function choose(k) {
    setPresetKey(k); setCfg(PRESETS[k]); setMsgs([]); setLogs([]); setLeads([]); setOnline(true);
  }
  const setService = (id, patch, key, text) => {
    setCfg((c) => ({ ...c, services: c.services.map((s) => (s.id === id ? { ...s, ...patch } : s)) }));
    log(key, text);
  };
  const setHours = (patch, text) => { setCfg((c) => ({ ...c, hours: { ...c.hours, ...patch } })); log("hours", text); };

  function send(text) {
    const v = (text ?? input).trim().slice(0, 300);
    if (!v || !online) return;
    const r = reply(v, cfg, open);
    setMsgs((m) => [...m, { role: "user", text: v }, { role: "bot", text: r.text }]);
    if (r.lead) { setLeads((l) => [{ text: r.lead.slice(0, 60), at: stamp() }, ...l].slice(0, 4)); log("lead" + Date.now(), "New lead captured from the chatbot"); }
    setInput("");
  }
  function addService(e) {
    e.preventDefault();
    const name = newName.trim().slice(0, 40);
    if (!name) return;
    const price = Math.max(0, Number(newPrice) || 0);
    setCfg((c) => ({ ...c, services: [...c.services, { id: nextId.current++, name, price, on: true }] }));
    log("add" + name, `Added service "${name}" at ${priceText(price)}`);
    setNewName(""); setNewPrice("");
  }
  const removeService = (s) => { setCfg((c) => ({ ...c, services: c.services.filter((x) => x.id !== s.id) })); log("rm" + s.id, `Removed "${s.name}"`); };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
      {/* ---------------- Admin dashboard ---------------- */}
      <div className="rounded-3xl border border-line bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">Admin dashboard</p>
            <p className="font-serif text-2xl leading-tight">{cfg.business}</p>
          </div>
          <div className="flex items-center gap-2.5 text-sm font-semibold">
            Chatbot {online ? "online" : "offline"}
            <Switch on={online} onChange={(v) => { setOnline(v); log("online", v ? "Chatbot switched on" : "Chatbot switched off"); }} label="Chatbot online" />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choose an example business">
          {Object.entries(PRESETS).map(([k, p]) => (
            <button key={k} type="button" onClick={() => choose(k)} aria-pressed={k === presetKey}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${k === presetKey ? "border-brand bg-brand text-white" : "border-line text-ink/70 hover:border-brand hover:text-brand"}`}>{p.label}</button>
          ))}
        </div>

        {/* Services */}
        <h3 className="mt-6 text-sm font-semibold">Services and prices <span className="font-normal text-ink/55">(try switching one off or changing a price)</span></h3>
        <ul className="mt-3 divide-y divide-line rounded-2xl border border-line">
          {cfg.services.map((s) => (
            <li key={s.id} className="flex items-center gap-3 px-3 py-2.5">
              <Switch on={s.on} onChange={(v) => setService(s.id, { on: v }, "on" + s.id, `${s.name} switched ${v ? "on" : "off"}`)} label={`${s.name} available`} />
              <span className={`min-w-0 flex-1 truncate text-sm ${s.on ? "" : "text-ink/45 line-through"}`}>{s.name}</span>
              <label className="flex items-center gap-1 text-sm text-ink/60">£
                <input type="number" min="0" inputMode="decimal" value={s.price} aria-label={`Price of ${s.name}`}
                  onChange={(e) => { const price = Math.max(0, Number(e.target.value) || 0); setService(s.id, { price }, "p" + s.id, `Price of ${s.name} set to ${priceText(price)}`); }}
                  className={`${field} !w-20`} />
              </label>
              <button type="button" onClick={() => removeService(s)} aria-label={`Remove ${s.name}`} className="px-1 text-lg leading-none text-ink/40 hover:text-ink">×</button>
            </li>
          ))}
        </ul>
        <form onSubmit={addService} className="mt-2.5 flex gap-2">
          <input value={newName} onChange={(e) => setNewName(e.target.value)} maxLength={40} placeholder="New service name" aria-label="New service name" className={field} />
          <input value={newPrice} onChange={(e) => setNewPrice(e.target.value)} type="number" min="0" placeholder="£" aria-label="New service price" className={`${field} !w-20`} />
          <button type="submit" className="shrink-0 rounded-lg bg-ink px-4 text-sm font-semibold text-white hover:bg-brand">Add</button>
        </form>

        {/* Hours */}
        <h3 className="mt-6 flex flex-wrap items-center gap-2 text-sm font-semibold">
          Opening hours
          <span className={`rounded-full px-2.5 py-0.5 text-xs ${open === null ? "bg-line text-ink/50" : open ? "bg-mint text-brand" : "bg-[#f6e4df] text-[#a4452c]"}`}>
            {open === null ? "…" : open ? "Open now" : "Closed now"}
          </span>
          <span className="text-xs font-normal text-ink/55">The chatbot still replies when closed.</span>
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <label className="flex items-center gap-2">Open
            <input type="time" value={cfg.hours.open} disabled={cfg.hours.always} onChange={(e) => e.target.value && setHours({ open: e.target.value }, `Opening time set to ${fmtTime(e.target.value)}`)} className={`${field} !w-28 disabled:opacity-40`} />
          </label>
          <label className="flex items-center gap-2">Close
            <input type="time" value={cfg.hours.close} disabled={cfg.hours.always} onChange={(e) => e.target.value && setHours({ close: e.target.value }, `Closing time set to ${fmtTime(e.target.value)}`)} className={`${field} !w-28 disabled:opacity-40`} />
          </label>
          <span className="flex items-center gap-2">24/7
            <Switch on={cfg.hours.always} onChange={(v) => setHours({ always: v }, v ? "Set to open 24/7" : "Back to set opening hours")} label="Open 24/7" />
          </span>
        </div>

        {/* Greeting */}
        <h3 className="mt-6 text-sm font-semibold">Chatbot greeting</h3>
        <textarea value={cfg.greeting} maxLength={200} rows={2} onChange={(e) => { setCfg((c) => ({ ...c, greeting: e.target.value })); log("greet", "Greeting updated"); }} aria-label="Chatbot greeting" className={`${field} mt-2 resize-none`} />

        {/* Activity */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold">Live changes</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-ink/70" aria-live="polite">
              {logs.length === 0 && <li className="text-ink/45">Changes you make appear here and go live instantly.</li>}
              {logs.map((l) => <li key={l.key + l.at}><span className="text-ink/45">{l.at}</span> {l.text}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Leads <span className="font-normal text-ink/55">({leads.length})</span></h3>
            <ul className="mt-2 space-y-1.5 text-xs text-ink/70">
              {leads.length === 0 && <li className="text-ink/45">Send a name and phone number in the chat to capture a lead.</li>}
              {leads.map((l, i) => <li key={i}><span className="text-ink/45">{l.at}</span> {l.text}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* ---------------- Customer chat ---------------- */}
      <div className="flex flex-col overflow-hidden rounded-3xl border border-line bg-paper lg:sticky lg:top-24 lg:self-start">
        <div className="flex items-center gap-3 bg-ink px-5 py-4 text-white">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-serif text-lg">{cfg.bot[0]}</span>
          <div className="min-w-0">
            <p className="truncate font-semibold leading-tight">{cfg.bot} · {cfg.business}</p>
            <p className="flex items-center gap-1.5 text-xs text-white/70">
              <i className={`h-2 w-2 rounded-full ${online ? "bg-[#4ade80]" : "bg-white/40"}`} /> {online ? "Online · replies 24/7" : "Offline"}
            </p>
          </div>
        </div>
        <div ref={scroller} className="h-[22rem] space-y-3 overflow-y-auto px-4 py-4 text-sm" aria-live="polite">
          <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 leading-relaxed shadow-sm">{online ? cfg.greeting : `${cfg.bot} is switched off. In the live version the customer is shown a message and a contact button instead.`}</div>
          {msgs.map((m, i) => (
            <div key={i} className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-2.5 leading-relaxed ${m.role === "user" ? "ml-auto rounded-br-sm bg-brand text-white" : "rounded-bl-sm bg-white shadow-sm"}`}>{m.text}</div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 border-t border-line px-4 pt-3">
          {cfg.chips.map((c) => (
            <button key={c} type="button" disabled={!online} onClick={() => send(c)} className="rounded-full border border-brand/30 bg-white px-3 py-1.5 text-xs font-medium text-brand transition-colors hover:bg-brand hover:text-white disabled:opacity-40">{c}</button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2 p-4">
          <input value={input} onChange={(e) => setInput(e.target.value)} disabled={!online} maxLength={300} placeholder="Type a question…" aria-label="Type a message to the demo chatbot" className={`${field} !py-2.5 !text-base`} />
          <button type="submit" disabled={!online} className="shrink-0 rounded-lg bg-brand px-5 text-sm font-semibold text-white hover:bg-ink disabled:opacity-40">Send</button>
        </form>
      </div>
    </div>
  );
}
