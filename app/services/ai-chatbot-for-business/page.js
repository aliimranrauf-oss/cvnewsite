import Link from "next/link";
import Button, { Check, WhatsAppIcon } from "../../../components/Button";
import BusinessDemo from "../../../components/BusinessDemo";
import { JsonLd, pageMeta } from "../../../components/ContentPage";
import { services } from "../../../lib/content";
import { site, wa, gbp, prices } from "../../../lib/site";

const p = services.find((x) => x.slug === "ai-chatbot-for-business");
export const metadata = pageMeta(p);

const who = ["Real estate", "Clinics and dentists", "Restaurants and cafés", "Salons and spas", "Hotels and guesthouses", "Gyms and studios", "Schools and training", "Shops and online stores"];
const steps = [
  ["Tell us about your business", "Send your services, prices, opening hours and the questions customers ask most."],
  ["We build and style your chatbot", "We set up its name, tone and answers, add it to your website and create your admin dashboard."],
  ["Test, then go live", "You try it, we adjust it, then it goes live and starts answering customers 24/7."],
  ["Run it yourself", "Switch services on or off, edit prices and change your hours from the dashboard whenever you like."],
];

export default function Page() {
  const url = `${site.url}${p.path}`;
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", name: p.h1, description: p.metaDesc, url, provider: { "@type": "Organization", name: site.name, url: site.url }, offers: { "@type": "Offer", price: String(prices.business), priceCurrency: "GBP" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return (
    <main>
      <JsonLd data={ld} />

      {/* Hero */}
      <section className="hero-dark relative overflow-hidden text-white">
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:pb-24 lg:pt-20">
          <p className="glass inline-block rounded-full px-4 py-1.5 text-xs font-medium sm:text-sm">For any business · replies 24/7</p>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight sm:text-6xl">{p.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{p.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#demo" variant="sky" className="!py-3.5">Try the live demo</Button>
            <Button href={wa(p.cta.msg)} variant="outlineLight" className="!py-3.5"><WhatsAppIcon /> {p.cta.label}</Button>
          </div>
          <p className="mt-6 text-sm text-white/70">Complete package <span className="font-semibold text-white">{gbp(prices.business)}</span>: chatbot, admin dashboard and installation.</p>
        </div>
      </section>

      {/* Who */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <h2 className="font-serif text-3xl sm:text-4xl">Built for businesses, not only portfolios.</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">If customers keep asking about prices, services and opening hours, a chatbot can answer them while your team gets on with the work.</p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {who.map((w) => <li key={w} className="flex items-center gap-2.5 rounded-2xl border border-line bg-white px-4 py-3.5 text-sm font-semibold"><Check className="text-brand" />{w}</li>)}
        </ul>
      </section>

      {/* Features */}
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

      {/* Live demo */}
      <section id="demo" className="scroll-mt-20 bg-mint/60">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <h2 className="font-serif text-3xl sm:text-4xl">Try it live: you run the dashboard, the chatbot follows.</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">Switch a service off, change a price or change the opening hours on the left, then ask the chatbot on the right. This is a simplified demo; your real chatbot uses AI and understands natural questions.</p>
          <div className="mt-8"><BusinessDemo /></div>
        </div>
      </section>

      {/* Price + included */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <div className="grid gap-8 overflow-hidden rounded-[2rem] bg-ink p-7 text-white sm:p-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold text-sky">AI Chatbot for Business</p>
            <p className="mt-3 font-serif text-6xl leading-none">{gbp(prices.business)}</p>
            <p className="mt-4 max-w-sm leading-relaxed text-white/70">One price for the custom chatbot, the admin dashboard and installation on your website. Paid before work starts, by payment link.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={wa(`Hi, I'd like the AI Chatbot for Business package (${gbp(prices.business)}).`)} variant="sky"><WhatsAppIcon /> Order on WhatsApp</Button>
              <Button href="/contact" variant="outlineLight">Use the order form</Button>
            </div>
          </div>
          <ul className="space-y-3 text-[15px]">
            {p.included.map((i) => <li key={i} className="flex gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sky text-ink"><Check className="h-4 w-4" /></span>{i}</li>)}
          </ul>
        </div>
      </section>

      {/* Process */}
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

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <h2 className="font-serif text-3xl sm:text-4xl">Questions</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {p.faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-6 font-semibold">{q}<span aria-hidden className="text-xl text-brand transition-transform group-open:rotate-45">+</span></summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm text-ink/60">Looking for an assistant for a personal or portfolio website instead? See the <Link href="/services/ai-chatbot" className="font-semibold text-brand hover:underline">personal AI assistant</Link>.</p>
      </section>
    </main>
  );
}
