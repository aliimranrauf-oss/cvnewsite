import Link from "next/link";
import Button, { Check, WhatsAppIcon } from "./Button";
import ServiceHero from "./ServiceHero";
import { site, wa } from "../lib/site";

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function pageMeta(p) {
  return {
    title: p.metaTitle,
    description: p.metaDesc,
    alternates: { canonical: p.path },
    openGraph: { title: p.metaTitle, description: p.metaDesc, url: p.path, type: "website" },
  };
}

export default function ContentPage({ page: p }) {
  const url = `${site.url}${p.path}`;
  const ld = [
    { "@context": "https://schema.org", "@type": "Service", name: p.h1, description: p.metaDesc, url, areaServed: "United Kingdom", provider: { "@type": "Organization", name: site.name, url: site.url } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return (
    <main>
      <JsonLd data={ld} />
      <ServiceHero image={p.slug} icon={p.slug} eyebrow={`${site.name} · career services`} title={p.h1} intro={p.intro}>
        <Button href={wa(p.cta.msg)} variant="sky" className="!py-3.5"><WhatsAppIcon /> {p.cta.label}</Button>
        <Button href="/ats-checker" variant="outlineLight" className="!py-3.5">Check your CV free</Button>
      </ServiceHero>

      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-14">
          {p.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-serif text-3xl leading-tight sm:text-4xl">{s.h}</h2>
              {s.p && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">{s.p}</p>}
              {s.items && (
                <dl className="mt-6 divide-y divide-line border-y border-line">
                  {s.items.map(([t, d]) => (
                    <div key={t} className="grid gap-1 py-5 sm:grid-cols-[220px_1fr] sm:gap-8">
                      <dt className="font-semibold">{t}</dt>
                      <dd className="leading-relaxed text-ink/70">{d}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
          ))}

          <section>
            <h2 className="font-serif text-3xl sm:text-4xl">Questions</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {p.faqs.map(([q, a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex items-center justify-between gap-6 font-semibold">{q}<span aria-hidden className="text-xl text-brand transition-transform group-open:rotate-45">+</span></summary>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-line bg-white p-6">
            <h2 className="font-serif text-2xl">What is included</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {p.included.map((i) => <li key={i} className="flex gap-3"><Check className="mt-0.5 text-brand" />{i}</li>)}
            </ul>
            <Button href={wa(p.cta.msg)} className="mt-6 w-full">{p.cta.label}</Button>
            <Link href="/#packages" className="mt-3 block text-center text-sm font-semibold text-brand hover:underline">See packages and prices</Link>
          </div>
          <div className="rounded-3xl bg-mint p-6">
            <h2 className="font-semibold">Keep reading</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {p.related.map((r) => <li key={r.href}><Link href={r.href} className="text-brand hover:underline">{r.label}</Link></li>)}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
