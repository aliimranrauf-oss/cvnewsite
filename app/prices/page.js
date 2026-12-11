import PageHero from "../../components/PageHero";
import PackagesTabs from "../../components/PackagesTabs";
import Button, { Check, WhatsAppIcon } from "../../components/Button";
import { packageGroups, wa, site } from "../../lib/site";

export const metadata = {
  title: "Prices: CV, LinkedIn, portfolio website, AI assistant and business chatbot",
  description: "Clear GBP prices for professional CV writing, cover letters, LinkedIn profiles, personal portfolio websites, AI assistants and the AI chatbot for business.",
  alternates: { canonical: "/prices" },
};

const how = [
  ["Choose a package", "Pick the type and the level that matches your experience."],
  ["Message us", "Tap Order and message us on WhatsApp. For CVs, send your current CV, target role and a few job ads. For the business chatbot, tell us about your business and services."],
  ["Pay securely", "We send a payment link. Prices are in GBP and payable before we start."],
  ["Get your files", `First draft within ${site.turnaround}, then revisions until it is right.`],
];

export default function Page() {
  return (
    <main>
      <PageHero eyebrow="Prices" title="Clear prices, in pounds.">
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">Choose the package, then your level. Every package lists exactly what you get, with no hidden extras.</p>
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <PackagesTabs groups={packageGroups} />
        <p className="mt-8 text-sm text-ink/60">Not sure which level fits? Message us your current CV and we will tell you.</p>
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
