import Link from "next/link";
import Button, { WhatsAppIcon } from "../../../components/Button";
import ServiceHero from "../../../components/ServiceHero";
import VoiceDemo from "../../../components/VoiceDemo";
import RegionPricing from "../../../components/RegionPricing";
import { JsonLd, pageMeta } from "../../../components/ContentPage";
import { services } from "../../../lib/content";
import { niches, ukFrom, voicePlans } from "../../../lib/voice";
import { site, wa, gbp } from "../../../lib/site";

const p = services.find((x) => x.slug === "ai-receptionist");
export const metadata = pageMeta(p);

const steps = [
  ["Tell us about your business", "Send your website, services, prices, opening hours and the 15 questions customers ask most. Use WhatsApp, email or the form."],
  ["We write and test the persona", "We build the agent's name, tone and answers, then test it with your real questions before it answers a customer."],
  ["Add it to your website", "We give you a small snippet, or install it with you, so the voice button appears on your site. We send you a first test."],
  ["Go live, then keep improving", "Conversations, leads and unanswered questions come back to you each month. Send us any change and we edit the persona."],
];

export default function Page() {
  const url = `${site.url}${p.path}`;
  const ld = [
    {
      "@context": "https://schema.org", "@type": "Service", name: p.h1, description: p.metaDesc, url, serviceType: "AI receptionist",
      provider: { "@type": "Organization", name: site.name, url: site.url },
      areaServed: ["United Kingdom", "United States", "Australia", "United Arab Emirates", "Saudi Arabia"].map((n) => ({ "@type": "Country", name: n })),
      availableLanguage: ["English", "Arabic"],
      offers: { "@type": "AggregateOffer", priceCurrency: "GBP", lowPrice: String(ukFrom.voiceMonthly), highPrice: String(voicePlans[2].monthly.uk), offerCount: String(voicePlans.length), description: "Monthly plans plus a one-time setup fee. Voice receptionist on your website." },
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      { "@type": "ListItem", position: 3, name: "AI receptionist", item: url },
    ] },
  ];
  return (
    <main>
      <JsonLd data={ld} />

      <ServiceHero image={p.slug} icon={p.slug} eyebrow="AI receptionist · English and Arabic · 24/7" title={p.h1} intro={p.intro}
        note={<>From <span className="font-semibold text-white">{gbp(ukFrom.voiceMonthly)}</span> a month plus {gbp(ukFrom.voiceSetup)} setup in the UK. Fixed prices for the USA, Australia, UAE and KSA below.</>}>
        <Button href="#demo" variant="sky" className="!py-3.5">Try the voice demo</Button>
        <Button href={wa(p.cta.msg)} variant="outlineLight" className="!py-3.5"><WhatsAppIcon /> {p.cta.label}</Button>
      </ServiceHero>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <h2 className="font-serif text-3xl sm:text-4xl">Built for businesses that cannot always reply.</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">Choose your industry to see how the AI receptionist answers for it.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {niches.map((n) => (
            <Link key={n.slug} href={n.path} className="group rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-xl">
              <h3 className="font-semibold">{n.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{n.h1}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-brand group-hover:underline">See how it works →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:py-20 lg:grid-cols-2">
          {p.sections.slice(0, 2).map((s) => (
            <div key={s.h}>
              <h2 className="font-serif text-3xl sm:text-4xl">{s.h}</h2>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {s.items.map(([t, d]) => (
                  <div key={t} className="py-4">
                    <dt className="font-semibold">{t}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink/70">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section id="demo" className="scroll-mt-20 bg-mint/60">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <h2 className="font-serif text-3xl sm:text-4xl">Try it: change the persona, then ask.</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">Pick a business and a language. Change the agent&apos;s name, a price or the closing time, start the simulated conversation and tap what a visitor might say. This is a simulation; your real agent uses AI voice and understands natural speech.</p>
          <div className="mt-8"><VoiceDemo /></div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <h2 className="font-serif text-3xl sm:text-4xl">A setup fee, then a simple monthly plan</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">Every plan includes voice minutes, English and Arabic, and persona edits by call, WhatsApp or form. Choose your country to see fixed prices in your currency.</p>
        <div className="mt-8"><RegionPricing kind="both" /></div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/60">The AI receptionist lives on your website; phone answering can be quoted separately. Included minutes reset each month. Prices exclude VAT, GST or sales tax where it applies and are fixed per country. Our voice platform is a third-party service, and call quality depends on the phone network. See our <Link href="/terms" className="font-semibold text-brand hover:underline">Terms</Link> and <Link href="/disclaimer" className="font-semibold text-brand hover:underline">Disclaimer</Link>.</p>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <h2 className="font-serif text-3xl sm:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-serif text-lg text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <div className="rounded-3xl bg-ink p-7 text-white sm:p-10">
          <h2 className="font-serif text-3xl sm:text-4xl">{p.sections[2].h}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/80">{p.sections[2].p}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-14 sm:pb-20">
        <h2 className="font-serif text-3xl sm:text-4xl">Questions</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {p.faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 font-semibold">{q}<span aria-hidden className="text-xl text-brand transition-transform group-open:rotate-45">+</span></summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href={wa("Hi, I'd like a free demo agent built from my website.")}><WhatsAppIcon /> Ask for a free demo from your website</Button>
          <Button href="/contact" variant="outline">Use the order form</Button>
        </div>
      </section>
    </main>
  );
}
