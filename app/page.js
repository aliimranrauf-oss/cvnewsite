import Link from "next/link";
import HeroCV from "./HeroCV";
import Button, { Check, WhatsAppIcon } from "../components/Button";
import ScoreRing from "../components/ScoreRing";
import ReviewsSection from "../components/ReviewsSection";
import LatestPosts from "../components/LatestPosts";
import { wa, packages } from "../lib/site";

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
  ["Is the free ATS checker really free?", "Yes. Upload your CV, add the job you are targeting and get a score with the fixes that matter most. We ask for your email so we can send the report and follow up once."],
  ["Do you work with clients outside the UAE and Saudi Arabia?", "Yes. We focus on Gulf careers, but the process works for professionals anywhere who are applying to Gulf employers."],
  ["How do I pay?", "We send a secure payment link on WhatsApp or email. Pricing is shown in AED."],
  ["How many revisions do I get?", "Each package lists its revision rounds. Starter includes one and Professional includes two."],
  ["Is my information kept private?", "Your CV and details are used only for your project and are not shared. See our privacy policy for details."],
];

// Reviews and blog blocks read Supabase; refresh at most every 5 minutes.
export const revalidate = 300;

export default function Home() {
  return (
    <main id="top">
      {/* Hero */}
      <section className="hero-bg relative overflow-hidden">
        <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pt-24">
          <div>
            <h1 className="font-serif text-5xl leading-[1.03] tracking-tight sm:text-6xl xl:text-[5.25rem]">Your CV is the first interview. Make it count in the Gulf.</h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/70">ATS-ready CVs, LinkedIn profiles and AI portfolio websites for professionals building careers in the UAE and Saudi Arabia.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/ats-checker">Check your CV free</Button>
              <Button href={wa("Hi, I want a free CV review.")} variant="outline"><WhatsAppIcon /> Talk to us</Button>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-2.5 text-sm text-ink/70">
              {["Delivered in 48 hours", "Pricing in AED", "Replies on WhatsApp"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald" />{t}</li>
              ))}
            </ul>
          </div>
          <HeroCV />
        </div>
        <div className="relative border-t border-line bg-white/60">
          <p className="mx-auto max-w-6xl px-5 py-4 text-sm text-ink/60">Written for applications to employers in Dubai, Abu Dhabi, Sharjah, Riyadh, Jeddah and Dammam.</p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">Everything a recruiter sees, handled.</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">Your CV, your LinkedIn and your personal site, written to say the same thing in the same voice.</p>

        <div className="mt-14 grid gap-5 lg:grid-cols-6">
          <article className="rounded-3xl border border-line bg-white p-8 lg:col-span-4">
            <h3 className="text-2xl font-semibold"><Link href="/services/ats-cv-writing" className="hover:text-emerald hover:underline">ATS CV writing</Link></h3>
            <p className="mt-2 max-w-md leading-relaxed text-ink/70">A single-column CV built to pass applicant tracking systems and read well to the person who opens it.</p>
            <div className="mt-8 rounded-xl bg-paper p-5">
              <p className="text-sm text-ink/60">Keywords matched to the job ad</p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                {["IFRS reporting", "Month-end close", "SAP S/4HANA", "VAT (UAE)", "Audit liaison", "Budget variance"].map((k) => (
                  <span key={k} className="flex items-center gap-1.5 rounded-full bg-mint px-3 py-1.5 font-medium text-emerald"><Check className="h-3.5 w-3.5" />{k}</span>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-3xl bg-ink p-8 text-white lg:col-span-2">
            <h3 className="text-2xl font-semibold"><Link href="/services/linkedin-optimisation" className="hover:underline">LinkedIn optimisation</Link></h3>
            <p className="mt-2 leading-relaxed text-white/70">Headline, About section and keywords so recruiters in Dubai, Abu Dhabi and Riyadh find you.</p>
            <div className="mt-8 rounded-xl bg-white/10 p-4 text-sm">
              <div className="flex items-center gap-3">
                <span aria-hidden className="h-10 w-10 rounded-full bg-sand/80" />
                <div><p className="font-semibold">Ahmed Raza</p><p className="text-xs text-white/60">Dubai, United Arab Emirates</p></div>
              </div>
              <p className="mt-3 leading-snug text-white/90">Senior Accountant | IFRS | Month-end close | Open to roles in the UAE</p>
            </div>
          </article>

          <article className="rounded-3xl bg-mint p-8 lg:col-span-2">
            <h3 className="text-2xl font-semibold"><Link href="/services/ai-portfolio-website" className="hover:text-emerald hover:underline">AI portfolio website</Link></h3>
            <p className="mt-2 leading-relaxed text-ink/70">A personal site with your work, your story and an AI assistant that answers recruiter questions.</p>
            <div className="mt-8 overflow-hidden rounded-xl border border-emerald/15 bg-white">
              <div className="flex gap-1.5 border-b border-line px-3 py-2" aria-hidden>
                <span className="h-2 w-2 rounded-full bg-line" /><span className="h-2 w-2 rounded-full bg-line" /><span className="h-2 w-2 rounded-full bg-line" />
              </div>
              <div className="space-y-2.5 p-4 text-xs">
                <p className="font-serif text-base">Ahmed Raza</p>
                <p className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm bg-emerald px-3 py-2 text-white">Does he have SAP experience?</p>
                <p className="w-fit max-w-[90%] rounded-xl rounded-bl-sm bg-paper px-3 py-2 text-ink/80">Yes. 4 years on S/4HANA, including a migration for a 4-entity group.</p>
              </div>
            </div>
          </article>

          <article className="rounded-3xl border border-line bg-white p-8 lg:col-span-4">
            <h3 className="text-2xl font-semibold">Cover letters and Arabic CV</h3>
            <p className="mt-2 max-w-md leading-relaxed text-ink/70">Role-specific letters, plus an Arabic version for employers who ask for one.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-paper p-5 text-sm leading-relaxed">
                <p className="text-xs text-ink/55">English</p>
                <p className="mt-1 font-semibold">Professional summary</p>
                <p className="mt-1 text-ink/75">Senior Accountant with 7 years of experience in the UAE.</p>
              </div>
              <div dir="rtl" lang="ar" className="rounded-xl bg-paper p-5 text-sm leading-loose">
                <p className="text-xs text-ink/55">العربية</p>
                <p className="mt-1 font-semibold">الملخص المهني</p>
                <p className="mt-1 text-ink/75">محاسب أول بخبرة ٧ سنوات في دولة الإمارات.</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Gulf */}
      <section id="gulf" className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">Gulf hiring has its own rules.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/70">A CV that works in London or New York can miss the mark in Dubai or Riyadh. We write for the market you are applying to.</p>
            <div className="mt-9 max-w-md rounded-2xl border border-line bg-paper p-5 text-sm">
              <p className="text-xs text-ink/55">What a Gulf CV header carries</p>
              <p className="mt-2 font-serif text-xl">Ahmed Raza</p>
              <p className="text-ink/75">Senior Accountant | Dubai, UAE</p>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-t border-line pt-3 text-ink/75">
                <dt className="text-ink/55">Nationality</dt><dd>Pakistani</dd>
                <dt className="text-ink/55">Visa status</dt><dd>Employment, transferable</dd>
                <dt className="text-ink/55">Notice period</dt><dd>30 days</dd>
              </dl>
            </div>
          </div>
          <dl className="divide-y divide-line self-center">
            {gulf.map(([t, d]) => (
              <div key={t} className="grid gap-1 py-6 first:pt-0 last:pb-0 sm:grid-cols-[210px_1fr] sm:gap-8">
                <dt className="text-lg font-semibold">{t}</dt>
                <dd className="leading-relaxed text-ink/70">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Free tool */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">See how an ATS reads your CV, free.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/70">Upload your CV and the job you want. In about a minute you get a score and the fixes that will move it most.</p>
            <div className="mt-8"><Button href="/ats-checker" variant="light">Check your CV free</Button></div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-ink">
            <p className="text-xs text-ink/55">Example report</p>
            <div className="mt-3 flex items-center gap-5">
              <ScoreRing value={64} size={92} stroke={8}><span className="font-serif text-3xl leading-none">64</span></ScoreRing>
              <p className="text-sm leading-snug text-ink/75">Passable, but easy to beat. Two fixes would add the most points.</p>
            </div>
            <div className="mt-5 space-y-3 text-sm">
              {[["Format and structure", 82], ["Keyword match", 48], ["Results and impact", 55], ["Contact and Gulf details", 70]].map(([l, v]) => (
                <div key={l}>
                  <div className="flex justify-between"><span>{l}</span><span className="text-ink/55">{v}</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-line"><div className="h-full rounded-full" style={{ width: `${v}%`, background: v >= 75 ? "#0b4d3a" : v >= 50 ? "#b8893b" : "#a4452c" }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="bg-emerald text-white">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <h2 className="font-serif text-4xl sm:text-5xl">Simple packages, priced in AED.</h2>
          <p className="mt-4 max-w-xl text-lg text-white/70">Pick the one that fits where you are in your search. Each package lists exactly what you get.</p>
          <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
            {packages.map((p) => (
              <div key={p.name} className={`flex flex-col rounded-3xl p-8 ${p.featured ? "bg-white text-ink shadow-2xl shadow-black/20 md:-my-4 md:py-12" : "border border-white/25"}`}>
                <p className={`text-sm font-medium ${p.featured ? "text-sand" : "text-white/70"}`}>{p.note}</p>
                <h3 className="mt-1 text-2xl font-semibold">{p.name}</h3>
                <p className="mt-5 flex items-baseline gap-2"><span className={`text-sm ${p.featured ? "text-ink/55" : "text-white/70"}`}>AED</span><span className="font-serif text-6xl leading-none">{p.price}</span></p>
                <ul className="mt-8 flex-1 space-y-3 text-sm">
                  {p.items.map((i) => <li key={i} className="flex gap-3"><Check className={`mt-0.5 ${p.featured ? "text-emerald" : "text-sand"}`} />{i}</li>)}
                </ul>
                <a href={wa(`Hi, I'm interested in the ${p.name} package.`)} className={`mt-9 rounded-full px-6 py-3.5 text-center text-sm font-semibold transition-colors ${p.featured ? "bg-emerald text-white hover:bg-ink" : "bg-white text-emerald hover:bg-mint"}`}>Choose {p.name}</a>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-white/70">Express 24-hour delivery and interview prep are available as add-ons.</p>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="font-serif text-4xl sm:text-5xl">From first message to final file.</h2>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
          <div className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] bg-line md:block" aria-hidden />
          {steps.map(([t, d], i) => (
            <li key={t} className="relative">
              <span className="relative grid h-10 w-10 place-items-center rounded-full bg-emerald font-serif text-lg text-white">{i + 1}</span>
              <h3 className="mt-5 text-lg font-semibold">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Client reviews (hidden until you approve one) */}
      <ReviewsSection />

      {/* FAQ */}
      <section id="faq" className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl">Questions, answered.</h2>
            <p className="mt-4 max-w-xs leading-relaxed text-ink/70">Something missing? Message us on WhatsApp and we will reply the same day.</p>
            <div className="mt-6"><Button href={wa("Hi, I have a question.")} variant="outline"><WhatsAppIcon /> Ask on WhatsApp</Button></div>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex items-center justify-between gap-6 font-semibold">{q}<span aria-hidden className="text-xl text-emerald transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Latest blog posts */}
      <LatestPosts />

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="rounded-[2rem] bg-emerald px-6 py-16 text-center text-white sm:px-12">
          <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">Send us your CV. We will tell you what is holding it back.</h2>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href="/ats-checker" variant="light">Check your CV free</Button>
            <Button href={wa("Hi, I want a free CV review.")} variant="outlineLight"><WhatsAppIcon /> Chat on WhatsApp</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
