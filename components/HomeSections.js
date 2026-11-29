import Link from "next/link";
import Button, { Check } from "./Button";
import { ServiceIcon, Shield, User, Flag, Team } from "./Icons";
import { services } from "../lib/content";
import { images } from "../lib/site";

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
  ["ats-cv-writing", "ATS-friendly CV", "Written for your target job"],
  ["linkedin-optimisation", "LinkedIn Profile", "Stand out to recruiters"],
  ["portfolio-website", "Portfolio Website", "Showcase your work"],
  ["ai-chatbot", "Personal AI Assistant", "Answers visitor questions"],
];

export function Hero() {
  return (
    <section className="hero-dark relative overflow-hidden text-white">
      <div aria-hidden className="orbit pointer-events-none absolute -right-40 top-0 hidden h-[640px] w-[640px] lg:block" />
      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 pb-32 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pb-44 lg:pt-20">
        <div className="relative z-10">
          <p className="glass inline-block rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm">Professional career and personal branding services</p>
          <h1 className="mt-5 text-balance text-[2.5rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
            Make Your Next Career Move <span className="text-sky">Count.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Expertly written CVs, tailored cover letters, LinkedIn profile optimisation and personal portfolio websites, created by a dedicated professional team.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href="#services" variant="sky" className="!py-3.5 sm:min-w-52">Explore Our Services</Button>
            <Button href="/prices" variant="outlineLight" className="!py-3.5 sm:min-w-44">View Packages</Button>
          </div>
          <p className="mt-6 text-sm text-white/70">Real professionals. Personal attention. Work built around you.</p>
        </div>

        {/* Right column: your photo if set, otherwise placeholder artwork */}
        <div className="absolute inset-y-0 right-0 w-[55%] lg:relative lg:min-h-[540px] lg:w-auto">
          {images.hero ? (
            <>
              <img src={images.hero} alt="" width={1200} height={1500} fetchPriority="high"
                className="absolute bottom-0 right-0 h-full w-auto max-w-none object-contain object-bottom opacity-80 lg:left-0 lg:right-auto lg:opacity-100"
                style={{ maskImage: "linear-gradient(to bottom, #000 82%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, #000 82%, transparent)" }} />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent lg:hidden" />
            </>
          ) : (
            <CvSheet className="absolute left-2 top-16 hidden w-72 lg:block" style={{ transform: "rotate(-5deg)" }} />
          )}
          <div className="hidden lg:block">
            {floaters.map(([slug, t, d], i) => (
              <div key={slug} className="absolute flex w-60 items-center gap-3 rounded-2xl bg-white/95 p-3.5 text-ink shadow-xl"
                style={{ top: 20 + i * 108, right: [8, -8, -16, 4][i], transform: `rotate(${[-3, 2, -2, 3][i]}deg)` }}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mint text-brand"><ServiceIcon slug={slug} className="h-6 w-6" /></span>
                <span><span className="block text-sm font-bold leading-tight">{t}</span><span className="block text-xs text-ink/65">{d}</span></span>
              </div>
            ))}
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
  "ai-chatbot": ["AI Assistant", "Answers visitor questions for you"],
  "academic-cv-writing": ["Academic CV", "For research and lecturing roles"],
};
export function ServicesStrip() {
  return (
    <section id="services" aria-label="Our services" className="relative z-10 mx-auto -mt-24 max-w-6xl scroll-mt-24 px-4 sm:px-5 lg:-mt-28">
      <div className="grid grid-cols-3 gap-1 rounded-3xl border border-line bg-white p-2 shadow-[0_30px_70px_-30px_rgba(10,20,48,0.45)] lg:grid-cols-6 lg:p-3">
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
          {images.showcase ? (
            <img src={images.showcase} alt="Examples of a CV, a portfolio website and a LinkedIn profile" width={1600} height={1100} loading="lazy" className="h-auto w-full" />
          ) : (
            <div aria-hidden className="relative h-64 sm:h-[22rem]">
              <CvSheet className="absolute left-2 top-4 w-48 sm:left-6 sm:w-60" style={{ transform: "perspective(900px) rotateY(18deg) rotateZ(-4deg)" }} />
              <BrowserMock className="absolute right-0 top-14 w-56 sm:right-4 sm:top-16 sm:w-80" style={{ transform: "perspective(900px) rotateY(-16deg) rotateZ(3deg)" }} />
            </div>
          )}
        </div>
        <div className="order-1 lg:order-2">
          <p className="glass inline-block rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm">One team, every document</p>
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
