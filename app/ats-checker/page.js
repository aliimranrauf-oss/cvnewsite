import Checker from "./Checker";
import { Check } from "../../components/Button";

export const metadata = {
  title: "Free ATS CV Score Checker for UAE and Saudi Jobs",
  description: "Upload your CV and the job you want. Get a free ATS score, the keywords you are missing and the fixes that matter most for UAE and Saudi employers.",
};

const checks = [
  ["Format and structure", "Standard headings, sensible length, no layout that trips parsers."],
  ["Keyword match", "How much of the job ad your CV actually echoes."],
  ["Results and impact", "Numbers, action verbs and filler phrases."],
  ["Contact and Gulf details", "Visa status, nationality, notice period and location."],
];

export default function Page() {
  return (
    <main>
      <section className="hero-bg relative overflow-hidden border-b border-line">
        <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-14 lg:pt-20">
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">Free ATS score for your CV, in about a minute.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">Upload your CV and tell us the job you want. We show what an applicant tracking system is likely to miss, and what to fix first for UAE and Saudi employers.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 lg:grid-cols-[1.35fr_1fr]">
        <Checker />
        <aside className="space-y-8 lg:pt-2">
          <div>
            <h2 className="font-serif text-2xl">What we check</h2>
            <dl className="mt-5 space-y-5">
              {checks.map(([t, d]) => (
                <div key={t} className="flex gap-3">
                  <Check className="mt-1 h-4 w-4 text-emerald" />
                  <div><dt className="font-semibold">{t}</dt><dd className="text-sm leading-relaxed text-ink/70">{d}</dd></div>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl border border-line bg-white p-5 text-sm leading-relaxed text-ink/70">
            <p className="font-semibold text-ink">Your CV stays private</p>
            <p className="mt-1.5">We read your CV once to score it and do not keep the file. We save your name, email and score so we can send follow-up tips. You can ask us to delete them at any time.</p>
          </div>
          <div className="rounded-2xl bg-mint p-5 text-sm leading-relaxed text-ink/75">
            <p className="font-semibold text-ink">An estimate, not a verdict</p>
            <p className="mt-1.5">Every employer configures their ATS differently. Use this score to find weak spots, not as a guarantee.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
