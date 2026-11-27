import HeroCV from "./HeroCV";
import { site, wa, packages } from "../lib/site";

const services = [
  ["ATS CV writing", "A single-column CV built to pass applicant tracking systems and read well to the person who opens it."],
  ["LinkedIn optimisation", "Headline, About section and keywords so recruiters in Dubai, Abu Dhabi and Riyadh find you."],
  ["AI portfolio website", "A personal site with your work, your story and an AI assistant that answers recruiter questions."],
  ["Cover letters and Arabic CV", "Role-specific letters, plus an Arabic version for employers who ask for one."],
];
const gulf = [
  ["Personal details", "Nationality, visa status and notice period are expected on Gulf CVs. We place them cleanly, not cluttered."],
  ["Saudization and Emiratisation", "Roles and wording that fit how Saudi and UAE employers hire and what they screen for."],
  ["Photo and format norms", "We tell you when a photo helps and when it hurts, by industry and employer."],
  ["Salary and benefits context", "Your target level, written so it matches the market without pricing you out."],
];
const steps = [
  ["Tell us about you", "Share your current CV, target role and a few job ads."],
  ["We write the first draft", "Delivered within 48 hours on the Professional and Premium packages."],
  ["You review and revise", "Request changes until it says what you want it to say."],
  ["Apply with confidence", "Final files, plus tips for where and how to apply."],
];
const faqs = [
  ["What is an ATS and why does my CV need to pass it?", "Most large employers use applicant tracking software that scans CVs for keywords and structure before a person sees them. A CV with tables, columns or missing keywords can be filtered out."],
  ["Do you work with clients outside the UAE and Saudi Arabia?", "Yes. We focus on Gulf careers, but the process works for professionals anywhere who are applying to Gulf employers."],
  ["How do I pay?", "We send a secure payment link on WhatsApp or email. Pricing is shown in AED."],
  ["How many revisions do I get?", "Each package lists its revision rounds. Starter includes one and Professional includes two."],
  ["Is my information kept private?", "Your CV and details are used only for your project and are not shared. See our privacy policy for details."],
];

const Btn = ({ href, children, solid = true }) => (
  <a href={href} className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors ${solid ? "bg-emerald text-white hover:bg-ink" : "border border-ink/20 text-ink hover:border-emerald hover:text-emerald"}`}>{children}</a>
);

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <a href="#top" className="font-serif text-2xl font-medium tracking-tight">{site.name}</a>
          <div className="hidden gap-8 text-sm md:flex">
            {[["Services", "#services"], ["Gulf CVs", "#gulf"], ["Packages", "#packages"], ["FAQ", "#faq"]].map(([l, h]) => <a key={l} href={h} className="text-ink/70 hover:text-emerald">{l}</a>)}
          </div>
          <Btn href={wa()}>Chat on WhatsApp</Btn>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 md:grid-cols-[1.1fr_1fr] md:pt-20">
          <div>
            <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">Your CV is the first interview. Make it count in the Gulf.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">ATS-ready CVs, LinkedIn profiles and AI portfolio websites for professionals building careers in the UAE and Saudi Arabia.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href={wa("Hi, I want a free CV review.")}>Get a free CV review</Btn>
              <Btn href="#packages" solid={false}>See packages</Btn>
            </div>
            <p className="mt-6 text-sm text-ink/55">Delivered in 48 hours · Pricing in AED · Replies on WhatsApp</p>
          </div>
          <HeroCV />
        </section>

        <section id="services" className="border-y border-line bg-white">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">Everything a recruiter sees, handled.</h2>
            <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {services.map(([t, d]) => (
                <div key={t} className="border-t border-ink pt-5">
                  <h3 className="text-xl font-semibold">{t}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-ink/70">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="gulf" className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="font-serif text-4xl leading-tight sm:text-5xl">Gulf hiring has its own rules.</h2>
              <p className="mt-5 max-w-md leading-relaxed text-ink/70">A CV that works in London or New York can miss the mark in Dubai or Riyadh. We write for the market you are applying to.</p>
            </div>
            <dl className="divide-y divide-line">
              {gulf.map(([t, d]) => (
                <div key={t} className="grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <dt className="font-semibold">{t}</dt>
                  <dd className="leading-relaxed text-ink/70">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="packages" className="bg-emerald text-white">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="font-serif text-4xl sm:text-5xl">Simple packages, priced in AED.</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {packages.map((p) => (
                <div key={p.name} className={`flex flex-col rounded-2xl p-7 ${p.featured ? "bg-white text-ink" : "border border-white/25"}`}>
                  <p className={`text-sm ${p.featured ? "text-sand" : "text-white/70"}`}>{p.note}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{p.name}</h3>
                  <p className="mt-4 font-serif text-5xl">AED {p.price}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 text-sm">
                    {p.items.map((i) => <li key={i} className="flex gap-2"><span aria-hidden>✓</span>{i}</li>)}
                  </ul>
                  <a href={wa(`Hi, I'm interested in the ${p.name} package.`)} className={`mt-8 rounded-full px-6 py-3 text-center text-sm font-semibold ${p.featured ? "bg-emerald text-white hover:bg-ink" : "bg-white text-emerald hover:bg-mint"}`}>Choose {p.name}</a>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-white/70">Express 24-hour delivery and interview prep are available as add-ons.</p>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-serif text-4xl sm:text-5xl">From first message to final file.</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="border-l-2 border-sand pl-5">
                <p className="font-serif text-3xl text-sand">{i + 1}</p>
                <h3 className="mt-2 font-semibold">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="border-t border-line bg-white">
          <div className="mx-auto max-w-3xl px-5 py-20">
            <h2 className="font-serif text-4xl sm:text-5xl">Questions, answered.</h2>
            <div className="mt-10 divide-y divide-line border-y border-line">
              {faqs.map(([q, a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex items-center justify-between gap-6 font-semibold">{q}<span aria-hidden className="text-xl text-emerald transition-transform group-open:rotate-45">+</span></summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-24 text-center">
          <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">Send us your CV. We'll tell you what is holding it back.</h2>
          <div className="mt-8 flex justify-center"><Btn href={wa("Hi, I want a free CV review.")}>Get a free CV review on WhatsApp</Btn></div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-ink/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Serving professionals in the UAE, Saudi Arabia and worldwide.</p>
          <p className="flex gap-5"><a href="#">Privacy</a><a href="#">Terms</a><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </footer>

      <a href={wa()} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 rounded-full bg-emerald px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-ink md:hidden">WhatsApp</a>
    </>
  );
}
