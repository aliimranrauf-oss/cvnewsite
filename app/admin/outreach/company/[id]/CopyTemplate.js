"use client";
import { useState } from "react";
import { serviceVars } from "../../../../../lib/outreach/servicecopy";

const fill = (text, vars) => String(text || "").replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => (vars[k] ? vars[k] : m));

export default function CopyTemplate({ templates, company, domain, services }) {
  const [id, setId] = useState(templates[0]?.id || "");
  const [person, setPerson] = useState("");
  const [done, setDone] = useState(false);
  if (!templates.length) return <p className="text-sm text-ink/60">No templates yet. Add some under Templates.</p>;
  const t = templates.find((x) => x.id === id);
  const vars = { ...serviceVars(services), name: person || "there", first_name: person || "there", company, business_name: company, domain, website: domain };
  const copy = async () => {
    const text = (t.subject ? `Subject: ${fill(t.subject, vars)}\n\n` : "") + fill(t.body, vars);
    try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500); } catch { window.prompt("Copy:", text); }
  };
  const cls = "rounded-xl border border-line bg-white px-3 py-2 text-sm";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <select value={id} onChange={(e) => setId(e.target.value)} className={cls}>{templates.map((x) => <option key={x.id} value={x.id}>{x.name} ({x.channel})</option>)}</select>
      <input value={person} onChange={(e) => setPerson(e.target.value)} placeholder="Their first name" className={cls} />
      <button type="button" onClick={copy} className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-150 active:scale-95 ${done ? "border-emerald-600 bg-emerald-600 text-white" : "border-line bg-white hover:bg-mint active:bg-brand active:text-white"}`}>{done ? "Copied ✓" : "Copy filled template"}</button>
    </div>
  );
}
