"use client";
import { useEffect, useRef, useState } from "react";
import ScoreRing from "../components/ScoreRing";
import { Check, Cross } from "../components/Button";

// **double asterisks** mark keywords the ATS matched; [[double brackets]] mark problems.
const versions = {
  before: {
    score: 38,
    verdict: "Likely filtered out",
    summary: "Objective: Seeking a challenging position in a reputed organisation.",
    role: "Accountant, Northfield Trading Ltd",
    bullets: ["[[Responsible for]] preparing reports", "Worked on [[various projects]]", "[[Good communication skills]]"],
    skills: "MS Office, hardworking, team player",
    footer: "",
    checks: ["No keywords from the job ad", "Tables and images block ATS parsing", "No location or notice period shown"],
  },
  after: {
    score: 92,
    verdict: "Ready to send",
    summary: "**Senior Accountant** with 7 years in UK finance teams. Cut month-end close from 9 to 5 days.",
    role: "Senior Accountant, Northfield Trading Ltd",
    bullets: ["Led **IFRS reporting** for 4 entities across London and Manchester", "Reduced **audit adjustments** by 31% in one year", "Managed a team of 5 across £80M in revenue"],
    skills: "**IFRS**, **SAP S/4HANA**, **Month-end close**, **VAT (UK)**, Audit liaison",
    footer: "Location: Manchester  |  Notice period: 1 month  |  LinkedIn: linkedin.com/in/ahmedraza",
    checks: ["Keywords matched to the role", "Clean single-column ATS format", "Location, LinkedIn and notice period shown"],
  },
};

function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/g).map((p, i) => {
    if (p.startsWith("**")) return <mark key={i} className="kw">{p.slice(2, -2)}</mark>;
    if (p.startsWith("[[")) return <span key={i} className="flag">{p.slice(2, -2)}</span>;
    return p;
  });
}

function useCount(target) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const a = from.current;
    if (a === target) return;
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / 900, 1);
      setV(Math.round(a + (target - a) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

export default function HeroCV() {
  const [fixed, setFixed] = useState(false);
  const d = fixed ? versions.after : versions.before;
  const shown = useCount(d.score);

  return (
    <div className="relative">
      <div className="rounded-3xl border border-line bg-white p-4 shadow-[0_30px_80px_-40px_rgba(11,77,58,0.45)] sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex rounded-full bg-mint p-1 text-sm font-medium" role="group" aria-label="CV version">
            {[["Before", false], ["After", true]].map(([label, val]) => (
              <button key={label} aria-pressed={fixed === val} onClick={() => setFixed(val)}
                className={`rounded-full px-5 py-2 transition-colors ${fixed === val ? "bg-emerald text-white" : "text-emerald"}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-ink/55">ATS score</p>
              <p className="text-sm font-semibold" style={{ color: fixed ? "#0b4d3a" : "#a4452c" }}>{d.verdict}</p>
            </div>
            <ScoreRing value={d.score} size={72} stroke={7}>
              <span className="font-serif text-2xl leading-none" aria-live="polite">{shown}</span>
            </ScoreRing>
          </div>
        </div>

        {/* The CV sheet */}
        <div className="relative mt-5 overflow-hidden rounded-xl border border-line bg-paper p-5 text-[13px] leading-relaxed sm:p-6">
          {fixed && <div key="scan" className="scan-line pointer-events-none absolute inset-x-0 z-10 h-10 bg-gradient-to-b from-transparent via-emerald/20 to-transparent" aria-hidden />}
          <div className="flex items-baseline justify-between border-b border-ink/15 pb-2.5">
            <p className="font-serif text-xl font-medium">Ahmed Raza</p>
            <p className="text-xs text-ink/55">Manchester, UK</p>
          </div>
          <div className="min-h-[15.5rem] sm:min-h-[14.5rem]">
            <p className="mt-3 font-medium"><Rich text={d.summary} /></p>
            <p className="mt-3 text-xs font-semibold text-emerald">{d.role}</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-ink/80">
              {d.bullets.map((b) => <li key={b}><Rich text={b} /></li>)}
            </ul>
            <p className="mt-3 text-xs"><span className="font-semibold text-emerald">Skills </span><span className="text-ink/80"><Rich text={d.skills} /></span></p>
          </div>
          <p className="mt-2 min-h-[1.25rem] border-t border-line pt-2.5 text-[11px] text-ink/55">{d.footer || "Personal details missing"}</p>
        </div>

        <ul className="mt-5 space-y-2 text-sm">
          {d.checks.map((c) => (
            <li key={c} className={`flex items-center gap-2.5 ${fixed ? "text-ink" : "text-ink/75"}`}>
              {fixed ? <Check className="h-4 w-4 text-emerald" /> : <Cross className="h-4 w-4 text-brick" />}{c}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-center text-xs text-ink/50">Illustrative example. Names and figures are not a real client.</p>
    </div>
  );
}
