import Link from "next/link";
import PageHero from "../../components/PageHero";
import PackagesTabs from "../../components/PackagesTabs";
import Button, { Check, WhatsAppIcon } from "../../components/Button";
import RegionPricing from "../../components/RegionPricing";
import { packageGroups, wa, site } from "../../lib/site";

export const metadata = {
  title: "Prices: CV, LinkedIn, Portfolio, AI Receptionist and Business Chatbot",
  description: "Clear prices for CV writing, LinkedIn, portfolio websites and personal AI assistants in GBP, plus fixed monthly plans for the AI receptionist and business chatbot in GBP, USD, AUD, AED and SAR.",
  alternates: { canonical: "/prices" },
};

const how = [
  ["Choose a package", "Pick the type and the level that matches your experience."],
  ["Message us", "Tap Order and message us on WhatsApp. For CVs, send your current CV, target role and a few job ads. For the business chatbot, tell us about your business and services."],
  ["Pay securely", "We send a payment link. Career packages are in GBP. AI receptionist and chatbot plans are in your local currency. Setup fees are payable before we start, then monthly."],
  ["Get your files", `First draft within ${site.turnaround}, then revisions until it is right.`],
];

export default function Page() {
  return (
    <main>
      <PageHero eyebrow="Prices" title="Clear prices, in your currency.">
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">Choose the package, then your level. Every package lists exactly what you get, with no hidden extras.</p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <PackagesTabs groups={packageGroups} />
        <p className="mt-8 text-sm text-ink/60">Not sure which level fits? Message us your current CV and we will tell you.</p>
      </section>

      <section id="business" className="scroll-mt-20 border-t border-line bg-mint/50">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">For businesses</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">AI receptionist and business chatbot: setup plus monthly</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">An AI receptionist that talks to your website visitors 24/7 in English and Arabic, and a website chatbot with an admin dashboard. Fixed prices for the UK, USA, Australia, UAE and Saudi Arabia. <Link href="/services/ai-receptionist" className="font-semibold text-brand hover:underline">See the AI receptionist and demo</Link>.</p>
          <div className="mt-8"><RegionPricing kind="both" /></div>
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <h2 className="font-serif text-3xl sm:text-4xl">How ordering works</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {how.map(([t, d], i) => (
              <li key={t}>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-serif text-lg text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button href={wa("Hi, I have a question about your prices.")}><WhatsAppIcon /> Ask on WhatsApp</Button>
            <Button href="/ats-checker" variant="outline">Check your CV free first</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
