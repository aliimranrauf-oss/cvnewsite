import { site } from "../lib/site";

export default function LegalPage({ doc }) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-16 lg:py-20">
      <h1 className="font-serif text-4xl sm:text-5xl">{doc.title}</h1>
      <p className="mt-3 text-sm text-ink/55">Last updated {site.legalUpdated}</p>
      <p className="mt-8 text-lg leading-relaxed text-ink/75">{doc.intro}</p>
      <div className="mt-10 space-y-9">
        {doc.sections.map(([h, paras]) => (
          <section key={h}>
            <h2 className="text-xl font-semibold">{h}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-ink/75">{paras.map((t) => <p key={t}>{t}</p>)}</div>
          </section>
        ))}
      </div>
    </main>
  );
}
