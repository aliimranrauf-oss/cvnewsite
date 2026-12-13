import Link from "next/link";
import Button, { WhatsAppIcon } from "./Button";
import VoiceDemo from "./VoiceDemo";
import RegionPricing from "./RegionPricing";
import { JsonLd } from "./ContentPage";
import { niches, ukFrom } from "../lib/voice";
import { site, wa, gbp } from "../lib/site";

export default function NichePage({ n }) {
  const url = `${site.url}${n.path}`;
  const ld = [
    {
      "@context": "https://schema.org", "@type": "Service", name: n.h1, description: n.metaDesc, url, serviceType: "AI voice receptionist and chatbot",
      provider: { "@type": "Organization", name: site.name, url: site.url },
      areaServed: ["United Kingdom", "United States", "Australia", "United Arab Emirates", "Saudi Arabia"].map((c) => ({ "@type": "Country", name: c })),
      availableLanguage: ["English", "Arabic"],
      offers: { "@type": "Offer", price: String(ukFrom.voiceMonthly), priceCurrency: "GBP", description: "Monthly plan plus one-time setup." },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: n.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "AI call agent", item: `${site.url}/services/ai-call-agent` },
      { "@type": "ListItem", position: 3, name: n.name, item: url },
    ] },
  ];
  const others = niches.filter((x) => x.slug !== n.slug);
  return (
    <main>
      <JsonLd data={ld} />
      <section className="hero-dark relative overflow-hidden text-white">
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:pb-24 lg:pt-20">
          <p className="glass inline-block rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm">{n.name} · AI call agent and chatbot</p>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight sm:text-6xl">{n.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{n.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#demo" variant="sky" className="!py-3.5">Hear how it answers</Button>
            <Button href={wa(`Hi, I want an AI call agent for my ${n.name.toLowerCase()} business.`)} variant="outlineLight" className="!py-3.5"><WhatsAppIcon /> Get a free demo</Button>
          </div>
          <p className="mt-6 text-sm text-white/70">From {gbp(ukFrom.voiceMonthly)} a month plus {gbp(ukFrom.voiceSetup)} setup in the UK. Fixed prices for USA, Australia, UAE and KSA below. English and Arabic included.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <h2 className="font-serif text-3xl sm:text-4xl">Where {n.name.toLowerCase()} lose enquiries</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {n.pains.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-line bg-white p-5">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl">What your AI call agent does</h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {n.does.map(([t, d]) => (
                <div key={t} className="py-4">
                  <dt className="font-semibold">{t}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink/70">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-5">
            <div className="rounded-3xl bg-mint p-6">
              <h3 className="font-semibold">A sample call</h3>
              <div className="mt-4 space-y-3 text-sm">
                {n.sample.map(([who, line]) => (
                  <p key={line} className={`rounded-2xl px-4 py-3 leading-relaxed ${who === "Agent" ? "bg-white" : "bg-sky/30"}`}><span className="block text-xs font-semibold uppercase tracking-wider text-ink/50">{who === "Agent" ? "AI agent" : "Caller"}</span>{line}</p>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-line p-6">
              <h3 className="font-semibold">What it will not do</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{n.notDo}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="scroll-mt-20 bg-mint/60">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <h2 className="font-serif text-3xl sm:text-4xl">Try it: a simulated call for {n.name.toLowerCase()}</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">Start the call, switch to Arabic, change the persona, and tap a question. A simulation: your real agent uses AI voice. {n.chatbotLine}</p>
          <div className="mt-8"><VoiceDemo initial={n.demo} /></div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <h2 className="font-serif text-3xl sm:text-4xl">Plans for {n.name.toLowerCase()}</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">A setup fee, then a monthly plan with included minutes. Persona edits by call, WhatsApp or form. Inbound calls only.</p>
        <div className="mt-8"><RegionPricing kind="both" /></div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-14 sm:pb-20">
        <h2 className="font-serif text-3xl sm:text-4xl">Questions</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {n.faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 font-semibold">{q}<span aria-hidden className="text-xl text-brand transition-transform group-open:rotate-45">+</span></summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-mint p-6">
          <h2 className="font-semibold">Other industries</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {others.map((o) => <li key={o.slug}><Link href={o.path} className="text-brand hover:underline">{o.name}</Link></li>)}
            <li><Link href="/services/ai-call-agent" className="text-brand hover:underline">All about the AI call agent</Link></li>
            <li><Link href="/services/ai-chatbot-for-business" className="text-brand hover:underline">AI chatbot for business</Link></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
