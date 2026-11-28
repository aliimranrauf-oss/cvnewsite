import Link from "next/link";
import HeroCV from "./HeroCV";
import Button, { Check, WhatsAppIcon } from "../components/Button";
import ScoreRing from "../components/ScoreRing";
import PackagesTabs from "../components/PackagesTabs";
import ReviewsSection from "../components/ReviewsSection";
import LatestPosts from "../components/LatestPosts";
import { services } from "../lib/content";
import { wa, packageGroups, site } from "../lib/site";

const why = [
  ["Simple ordering", "Send your CV and a few job ads on WhatsApp. It takes a few minutes, and we ask for anything we are missing."],
  ["Written by a real person", "Your CV is written around your facts and your target job, not poured into a template."],
  ["Delivered on time", `Your first draft arrives within ${site.turnaround} of us having everything we need.`],
  ["Cover letter included", "CV and Complete packages include a cover letter and a thank-you note at no extra charge."],
  ["Revisions included", "Tell us what to change. We update the wording until it says what you want it to say."],
  ["Support on WhatsApp", "Message us any time and get a reply from the person doing your CV."],
];
const uk = [
  ["Two pages, not five", "Most UK employers expect a CV of up to two pages. We edit hard so the strongest evidence comes first."],
  ["No photo or personal details", "UK CVs usually leave out a photo, date of birth and marital status. We tell you if your industry is an exception."],
  ["UK spelling and conventions", "UK English, degree classifications, A-levels and GCSEs, and job titles presented the way UK recruiters read them."],
  ["Availability, shown clearly", "Where it helps, we show your location, notice period and right to work so recruiters are not left guessing."],
];
const steps = [
  ["Tell us about you", "Share your current CV, target role and a few job ads."],
  ["We write the first draft", `Delivered within ${site.turnaround} once we have everything we need.`],
  ["You review and revise", "Request changes until it says what you want it to say."],
  ["Apply with confidence", "Final files, plus tips for where and how to apply."],
];
const faqs = [
  ["What is an ATS and why does my CV need to pass it?", "Most large employers use applicant tracking software that scans CVs for keywords and structure before a person sees them. A CV with tables, columns or missing keywords can be filtered out."],
  ["Is the free ATS checker really free?", "Yes. Upload your CV, add the job you are targeting and get a score with the fixes that matter most. We ask for your email so we can send the report and follow up once."],
  ["Is the cover letter really included?", "Yes. CV and Complete packages include a cover letter and a thank-you note. CV packages also include an interview follow-up email."],
  ["Who will write my CV?", "Every CV is written and checked by a real person, working from your details and the job ads you send. It is not a template with your name dropped in."],
  ["How do I pay?", "We send a secure payment link on WhatsApp or email. Prices are shown in GBP and payable before we start."],
  ["How many revisions do I get?", "Each package includes revisions to the content and wording within the original scope. Tell us what to change and we will update it."],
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
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-24">
          <div>
            <h1 className="text-balance font-serif text-5xl leading-[1.03] tracking-tight sm:text-6xl xl:text-[5.25rem]">A CV that gets you the interview.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">Professional CV, cover letter and LinkedIn writing for UK job seekers. Written around the job you want, to the standard UK employers expect.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/prices">View packages and prices</Button>
              <Button href="/ats-checker" variant="outline">Check your CV free</Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2.5 text-sm text-ink/70">
              {["Cover letter included", "Prices in GBP", "Replies on WhatsApp"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald" />{t}</li>
              ))}
            </ul>
          </div>
          <HeroCV />
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">Why people choose us.</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">A good CV is more than good wording. It is the right facts, in the right order, for the right job.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {why.map(([t, d]) => (
              <div key={t} className="rounded-3xl border border-line bg-paper p-6">
                <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-mint text-emerald"><Check className="h-5 w-5" /></span>
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">Everything a recruiter sees, handled.</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/70">Your CV, your LinkedIn and the documents that go with them, written to say the same thing in the same voice.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <Link key={s.slug} href={s.path} className={`group flex flex-col rounded-3xl p-7 transition-shadow hover:shadow-xl ${i === 1 ? "bg-ink text-white" : i === 2 ? "bg-mint" : "border border-line bg-white"}`}>
              <h3 className="text-xl font-semibold">{s.name}</h3>
              <p className={`mt-3 flex-1 text-sm leading-relaxed ${i === 1 ? "text-white/70" : "text-ink/70"}`}>{s.summary}</p>
              <span className={`mt-7 text-sm font-semibold group-hover:underline ${i === 1 ? "text-white" : "text-emerald"}`}>Learn more</span>
            </Link>
          ))}
        </div>
      </section>

      {/* UK standards */}
      <section id="uk" className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">Built for the UK job market.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/70">UK recruiters read CVs in a particular way. We write to that standard, whatever your sector.</p>
            <div className="mt-8 max-w-md rounded-2xl border border-line bg-paper p-5 text-sm">
              <p className="text-xs text-ink/55">What a UK CV header carries</p>
              <p className="mt-2 font-serif text-xl">Sarah Ahmed</p>
              <p className="text-ink/75">Senior Accountant | Manchester</p>
              <p className="mt-3 border-t border-line pt-3 text-ink/70">sarah@email.com  |  07xxx xxxxxx  |  linkedin.com/in/sarahahmed</p>
              <p className="mt-2 text-xs text-ink/55">No photo, date of birth or marital status.</p>
            </div>
          </div>
          <dl className="divide-y divide-line self-center">
            {uk.map(([t, d]) => (
              <div key={t} className="grid gap-1 py-6 first:pt-0 last:pb-0 sm:grid-cols-[210px_1fr] sm:gap-8">
                <dt className="text-lg font-semibold">{t}</dt>
                <dd className="leading-relaxed text-ink/70">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Free tool */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-ink p-7 text-white sm:p-12 lg:grid-cols-[1.1fr_1fr]">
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
              {[["Format and structure", 82], ["Keyword match", 48], ["Results and impact", 55], ["Contact details", 70]].map(([l, v]) => (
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
      <section id="packages" className="scroll-mt-20 bg-emerald text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <h2 className="font-serif text-4xl sm:text-5xl">Simple packages, priced in GBP.</h2>
          <p className="mt-4 max-w-xl text-lg text-white/70">Choose a package, then the level that matches your experience. Each one lists exactly what you get.</p>
          <div className="mt-10"><PackagesTabs groups={packageGroups} dark /></div>
          <p className="mt-10 text-sm text-white/70">Not sure which level fits? <a href={wa("Hi, which package suits me?")} className="font-semibold underline">Message us your CV</a> and we will tell you. <Link href="/prices" className="ml-1 font-semibold underline">See the prices page</Link></p>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <h2 className="font-serif text-4xl sm:text-5xl">From first message to final file.</h2>
        <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 md:mt-16 md:grid-cols-4 md:gap-8">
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
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl">Questions, answered.</h2>
            <p className="mt-4 max-w-xs leading-relaxed text-ink/70">Something missing? Message us on WhatsApp and we will reply the same day.</p>
            <div className="mt-6"><Button href={wa("Hi, I have a question.")} variant="outline"><WhatsAppIcon /> Ask on WhatsApp</Button></div>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-6 font-semibold">{q}<span aria-hidden className="text-xl text-emerald transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Latest blog posts */}
      <LatestPosts />

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="rounded-[2rem] bg-emerald px-6 py-14 text-center text-white sm:px-12 sm:py-16">
          <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">Send us your CV. We will tell you what is holding it back.</h2>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/ats-checker" variant="light">Check your CV free</Button>
            <Button href={wa("Hi, I want a free CV review.")} variant="outlineLight"><WhatsAppIcon /> Chat on WhatsApp</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
