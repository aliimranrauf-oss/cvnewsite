import Link from "next/link";
import Button, { Check } from "./Button";
import { ServiceIcon, Shield, User, Flag, Team } from "./Icons";
import { services } from "../lib/content";
import { gbp, wa } from "../lib/site";
import { ukFrom } from "../lib/voice";
import SlotImage from "./SlotImage";
import HeroHeadline from "./HeroHeadline";

/* ---------- placeholder artwork (shown until you add images in lib/site.js) ---------- */
function CvSheet({ className = "", style }) {
  return (
    <div aria-hidden className={`rounded-xl bg-white p-4 text-ink shadow-2xl ${className}`} style={style}>
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-full bg-mint" />
        <div className="flex-1 space-y-1.5"><div className="h-2.5 w-2/3 rounded bg-ink/80" /><div className="h-1.5 w-1/2 rounded bg-brand/60" /></div>
      </div>
      {[0, 1, 2].map((b) => (
        <div key={b} className="mt-4 space-y-1.5">
          <div className="h-2 w-1/3 rounded bg-brand" />
          <div className="h-1.5 rounded bg-ink/15" /><div className="h-1.5 w-11/12 rounded bg-ink/15" /><div className="h-1.5 w-4/5 rounded bg-ink/15" />
        </div>
      ))}
    </div>
  );
}
function BrowserMock({ className = "", style }) {
  return (
    <div aria-hidden className={`overflow-hidden rounded-xl bg-white shadow-2xl ${className}`} style={style}>
      <div className="flex items-center gap-1.5 bg-ink/90 px-3 py-2"><i className="h-2 w-2 rounded-full bg-white/40" /><i className="h-2 w-2 rounded-full bg-white/40" /><i className="h-2 w-2 rounded-full bg-white/40" /></div>
      <div className="bg-gradient-to-br from-navy to-brand p-5"><div className="h-2.5 w-1/2 rounded bg-white/90" /><div className="mt-2 h-1.5 w-2/3 rounded bg-white/50" /><div className="mt-4 h-5 w-20 rounded-full bg-sky" /></div>
      <div className="grid grid-cols-3 gap-2 p-3"><div className="h-12 rounded bg-mint" /><div className="h-12 rounded bg-mint" /><div className="h-12 rounded bg-mint" /></div>
    </div>
  );
}

/* ---------- hero ---------- */
const floaters = [
  ["ai-chatbot-for-business", "AI Chatbot for Business", "Replies to customers 24/7"],
  ["portfolio-website", "Portfolio Website", "Showcase your work"],
  ["ats-cv-writing", "ATS-friendly CV", "Written for your target job"],
  ["linkedin-optimisation", "LinkedIn Profile", "Stand out to recruiters"],
];

export function Hero() {
  return (
    <section className="hero-dark relative overflow-hidden text-white">
      <div aria-hidden className="orbit orbit-spin pointer-events-none absolute -right-40 top-0 hidden h-[640px] w-[640px] lg:block"><i className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky shadow-[0_0_18px_6px_rgba(43,179,255,0.6)]" /></div>
      <div aria-hidden className="glow-pulse pointer-events-none absolute right-[8%] top-[18%] hidden h-72 w-72 rounded-full bg-sky/20 blur-3xl lg:block" />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 pb-32 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pb-44 lg:pt-20">
        <div className="relative z-10">
          <p className="glass fade-up inline-block rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm">Services for freelancers, professionals and businesses</p>
          <HeroHeadline />
          <p className="fade-up mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg" style={{ animationDelay: "0.25s" }}>
            Portfolio websites and AI chatbots that win you clients, plus expertly written CVs, tailored cover letters and LinkedIn profile optimisation, all created by a dedicated professional team for freelancers, professionals and growing businesses.
          </p>
          <div className="fade-up mt-7 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.4s" }}>
            <Button href="#services" variant="sky" className="!py-3.5 sm:min-w-52">Explore Our Services</Button>
            <Button href="/prices" variant="outlineLight" className="!py-3.5 sm:min-w-44">View Packages</Button>
          </div>
          <p className="fade-up mt-6 text-sm text-white/70" style={{ animationDelay: "0.55s" }}>Real professionals. Personal attention. Work built around you.</p>
        </div>

        {/* Right column: your photo if set, otherwise placeholder artwork */}
        <div className="relative lg:min-h-[540px]">
          <div className="hero-pop contents">
          <SlotImage src="/images/hero.webp" width={1200} height={1500} fetchPriority="high"
            className="hero-photo mx-auto block h-auto max-h-[330px] w-auto max-w-full object-contain object-bottom sm:max-h-[400px] lg:absolute lg:bottom-0 lg:left-0 lg:mx-0 lg:h-full lg:max-h-none lg:max-w-none"
            fallback={<div className="float-a absolute left-2 top-16 hidden w-72 lg:block"><CvSheet style={{ transform: "rotate(-5deg)" }} /></div>} />
          </div>
          <div className="hidden lg:block">
            {floaters.map(([slug, t, d], i) => (
              <div key={slug} className="absolute w-60" style={{ top: 20 + i * 108, right: [8, -8, -16, 4][i], transform: `rotate(${[-3, 2, -2, 3][i]}deg)` }}>
                <div className="card-in" style={{ animationDelay: `${0.6 + i * 0.18}s` }}>
                  <div className={`${["float-a", "float-b", "float-a", "float-b"][i]} flex items-center gap-3 rounded-2xl bg-white/95 p-3.5 text-ink shadow-xl`} style={{ animationDelay: `${i * 0.7}s` }}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint text-brand"><ServiceIcon slug={slug} className="h-6 w-6" /></span>
                    <span><span className="block text-sm font-bold leading-tight">{t}</span><span className="block text-xs text-ink/65">{d}</span></span>
                  </div>
                </div>
              </div>
            ))}
            <div className="card-in absolute bottom-24 left-0" style={{ animationDelay: "1.5s" }}>
              <div className="float-b flex items-center gap-2.5 rounded-full bg-white/95 py-2 pl-2 pr-4 text-ink shadow-xl">
                <span className="relative grid h-8 w-8 place-items-center rounded-full bg-brand text-white"><Check className="h-4 w-4" /><span className="absolute inset-0 animate-ping rounded-full bg-brand/40" /></span>
                <span className="text-xs font-bold leading-tight">ATS Score 92<span className="block font-medium text-ink/60">Ready to send</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- services strip (overlaps the hero) ---------- */
const short = {
  "ats-cv-writing": ["CV Writing", "Get hired with ATS-friendly CVs"],
  "cover-letter-writing": ["Cover Letter", "Tailored to every role you apply for"],
  "linkedin-optimisation": ["LinkedIn", "Boost your professional presence"],
  "portfolio-website": ["Portfolio Website", "Showcase your skills and projects"],
  "ai-receptionist": ["AI Receptionist", "Talks to your visitors 24/7"],
  "ai-chatbot-for-business": ["Business AI Chatbot", "24/7 replies with a live admin dashboard"],
  "ai-chatbot": ["Personal AI Assistant", "Answers visitor questions for you"],
  "academic-cv-writing": ["Academic CV", "For research and lecturing roles"],
};
export function ServicesStrip() {
  return (
    <section id="services" aria-label="Our services" className="relative z-10 mx-auto -mt-24 max-w-6xl scroll-mt-24 px-4 sm:px-5 lg:-mt-28">
      <div className="grid grid-cols-3 gap-1 rounded-3xl border border-line bg-white p-2 shadow-[0_30px_70px_-30px_rgba(10,20,48,0.45)] lg:grid-cols-8 lg:p-3">
        {services.map((s) => (
          <Link key={s.slug} href={s.path} className="group flex flex-col items-center rounded-2xl px-2 py-4 text-center transition-colors hover:bg-mint sm:px-3 sm:py-5">
            <span className="text-brand"><ServiceIcon slug={s.slug} className="h-8 w-8" /></span>
            <h2 className="mt-2.5 text-[13px] font-bold leading-tight sm:text-sm">{short[s.slug][0]}</h2>
            <p className="mt-1 hidden text-xs leading-snug text-ink/65 sm:block">{short[s.slug][1]}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------- trust bar ---------- */
export function TrustBar() {
  const items = [[User, "Personal service"], [Shield, "Professionally created"], [Flag, "UK-focused career support"], [Team, "Dedicated human team"]];
  return (
    <section aria-label="Why trust us" className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 px-5 py-10 lg:grid-cols-4">
      {items.map(([Icon, t]) => (
        <div key={t} className="flex items-center gap-3 text-sm font-semibold">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mint text-brand"><Icon className="h-5 w-5" /></span>{t}
        </div>
      ))}
    </section>
  );
}

/* ---------- dark showcase ---------- */
export function Showcase() {
  return (
    <section className="hero-dark text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="order-2 lg:order-1">
          <SlotImage src="/images/showcase.webp" alt="Examples of a CV, a portfolio website and a LinkedIn profile" width={1600} height={1100} loading="lazy" className="h-auto w-full"
            fallback={
              <div aria-hidden className="relative h-64 sm:h-[22rem]">
                <CvSheet className="absolute left-2 top-4 w-48 sm:left-6 sm:w-60" style={{ transform: "perspective(900px) rotateY(18deg) rotateZ(-4deg)" }} />
                <BrowserMock className="absolute right-0 top-14 w-56 sm:right-4 sm:top-16 sm:w-80" style={{ transform: "perspective(900px) rotateY(-16deg) rotateZ(3deg)" }} />
              </div>
            } />
        </div>
        <div className="order-1 lg:order-2">
          <p className="glass fade-up inline-block rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm">One team, every document</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Create. Grow. <span className="text-sky">Achieve.</span></h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/80">From professionally written CVs to custom portfolio websites, our team creates what you need to stand out and move forward with confidence.</p>
          <ul className="mt-6 space-y-3 text-[15px]">
            {["Written by real professionals", "Tailored to your target role", "Revisions included in every package"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-full bg-sky text-ink"><Check className="h-4 w-4" /></span>{t}</li>
            ))}
          </ul>
          <div className="mt-8"><Button href="/prices" variant="sky" className="w-full !py-3.5 sm:w-auto">View packages and prices</Button></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- business chatbot promo ---------- */
export function BusinessChatbotPromo() {
  const points = [
    ["Replies 24/7", "Answers prices, services and opening hours day and night, in your business voice."],
    ["Admin dashboard", "Switch services on or off, edit prices and set your timings live. The chatbot follows instantly."],
    ["Captures leads", "Takes names and phone numbers and hands serious enquiries to your team."],
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-ink p-7 text-white sm:p-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="glass inline-block rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm">For real estate, clinics, restaurants and any business</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">An AI chatbot for your business, working 24/7.</h2>
          <ul className="mt-6 space-y-4">
            {points.map(([t, d]) => (
              <li key={t} className="flex gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sky text-ink"><Check className="h-4 w-4" /></span><span><span className="font-semibold">{t}.</span> <span className="text-white/75">{d}</span></span></li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/services/ai-chatbot-for-business#demo" variant="sky">Try the live demo</Button>
            <Button href={wa("Hi, I want an AI chatbot for my business.")} variant="outlineLight">Order on WhatsApp</Button>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-6 text-ink">
          <p className="text-xs text-ink/55">Monthly plan, from</p>
          <p className="mt-1 font-serif text-6xl leading-none">{gbp(ukFrom.chatMonthly)}<span className="text-xl text-ink/60"> /month</span></p>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">Plus a one-time setup from {gbp(ukFrom.chatSetup)}. Custom chatbot, admin dashboard and installation on your website.</p>
          <div className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
            {["Services on or off in one tap", "Live price editing", "Opening hours and timings", "WhatsApp and email hand-off"].map((x) => (
              <div key={x} className="flex items-center gap-2.5"><Check className="text-brand" />{x}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- AI receptionist promo ---------- */
export function VoiceAgentPromo() {
  const points = [
    ["Talks to every visitor, 24/7", "No lost enquiries while you are busy, away or closed."],
    ["English and Arabic", "Speaks the caller's language, in your business voice. Other languages on request."],
    ["We edit it for you", "Change prices, hours or rules by call, WhatsApp or form. We update the persona."],
  ];
  const niches = [["Real estate", "/ai-receptionist-real-estate"], ["Clinics and dentists", "/ai-receptionist-clinics-dentists"], ["Home services", "/ai-receptionist-home-services"], ["Salons and restaurants", "/ai-receptionist-salons-restaurants"]];
  return (
    <section className="mx-auto max-w-6xl px-5 pt-16 sm:pt-24">
      <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] border border-line bg-white p-7 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="inline-block rounded-full bg-mint px-4 py-1.5 text-xs font-semibold text-brand sm:text-sm">New: AI receptionist and AI voice agent</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">A 24/7 AI receptionist for your website.</h2>
          <ul className="mt-6 space-y-4">
            {points.map(([t, d]) => (
              <li key={t} className="flex gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white"><Check className="h-4 w-4" /></span><span><span className="font-semibold">{t}.</span> <span className="text-ink/70">{d}</span></span></li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/services/ai-receptionist#demo">Try the voice demo</Button>
            <Button href="/services/ai-receptionist#pricing" variant="outline">See plans and prices</Button>
          </div>
          <p className="mt-6 text-sm text-ink/60">Built for: {niches.map(([l, h], i) => <span key={h}>{i > 0 && " · "}<Link href={h} className="font-semibold text-brand hover:underline">{l}</Link></span>)}</p>
        </div>
        <div className="rounded-2xl bg-ink p-6 text-white">
          <p className="text-xs text-white/60">Monthly plan, from</p>
          <p className="mt-1 font-serif text-6xl leading-none">{gbp(ukFrom.voiceMonthly)}<span className="text-xl text-white/60"> /month</span></p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">Plus a one-time setup from {gbp(ukFrom.voiceSetup)}. Fixed prices for the UK, USA, Australia, UAE and KSA.</p>
          <div className="mt-5 space-y-2.5 border-t border-white/15 pt-5 text-sm">
            {["Talks to visitors, 24/7", "Voice minutes included", "Lead details sent to you instantly", "30 days notice, no long contract"].map((x) => (
              <div key={x} className="flex items-center gap-2.5"><Check className="text-sky" />{x}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
