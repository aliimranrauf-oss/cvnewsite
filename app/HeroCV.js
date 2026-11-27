"use client";
import { useState } from "react";

const before = {
  score: 38,
  headline: "Objective: Seeking a challenging position in a reputed organisation.",
  bullets: ["Responsible for preparing reports", "Worked on various projects", "Good communication skills"],
  checks: ["No keywords from the job ad", "Tables and images block ATS parsing", "No visa status or notice period"],
};
const after = {
  score: 92,
  headline: "Senior Accountant | 7 years in UAE | Cut month-end close from 9 to 5 days",
  bullets: ["Led IFRS reporting for 4 entities across Dubai and Abu Dhabi", "Reduced audit adjustments by 31% in one year", "Managed a team of 5 across AED 80M in revenue"],
  checks: ["Keywords matched to the role", "Clean single-column ATS format", "Visa status and notice period shown"],
};

export default function HeroCV() {
  const [fixed, setFixed] = useState(false);
  const d = fixed ? after : before;
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_20px_60px_-30px_rgba(11,77,58,0.35)] sm:p-7">
      <div className="mb-5 inline-flex rounded-full bg-mint p-1 text-sm font-medium" role="group" aria-label="CV version">
        {[["Before", false], ["After", true]].map(([label, val]) => (
          <button key={label} aria-pressed={fixed === val} onClick={() => setFixed(val)}
            className={`rounded-full px-5 py-2 transition-colors ${fixed === val ? "bg-emerald text-white" : "text-emerald"}`}>
            {label}
          </button>
        ))}
      </div>

      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-ink/60">ATS score</p>
          <p className="font-serif text-6xl leading-none" aria-live="polite">{d.score}<span className="text-2xl text-ink/40">/100</span></p>
        </div>
        <div className="h-2 w-40 overflow-hidden rounded-full bg-line sm:w-56">
          <div className={`h-full rounded-full transition-all duration-700 ${fixed ? "bg-emerald" : "bg-sand"}`} style={{ width: `${d.score}%` }} />
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed">
        <p className="font-semibold">{d.headline}</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink/75">
          {d.bullets.map((b) => <li key={b}>{b}</li>)}
        </ul>
        <p className="mt-3 border-t border-line pt-3 text-xs text-ink/55">Nationality: Pakistani · Visa: Employment (transferable) · Notice: 30 days</p>
      </div>

      <ul className="mt-5 space-y-2 text-sm">
        {d.checks.map((c) => (
          <li key={c} className="flex gap-2">
            <span aria-hidden className={fixed ? "text-emerald" : "text-sand"}>{fixed ? "✓" : "✕"}</span>{c}
          </li>
        ))}
      </ul>
    </div>
  );
}
