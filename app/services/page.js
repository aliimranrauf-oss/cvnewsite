import Link from "next/link";
import Button from "../../components/Button";
import PageHero from "../../components/PageHero";
import { services } from "../../lib/content";

export const metadata = {
  title: "CV, Cover Letter, LinkedIn and Portfolio Services",
  description: "CV writing, LinkedIn, cover letters, portfolio websites and personal AI assistants for UK job seekers, plus an AI receptionist and website chatbot for businesses in the UK, USA, Australia, UAE and KSA.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return (
    <main>
      <PageHero eyebrow="Services" title="Everything a recruiter sees, handled.">
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">A CV that passes screening, a LinkedIn profile that gets found, and the documents that go with them.</p>
      </PageHero>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => (
            <Link key={s.slug} href={s.path} className={`group flex flex-col rounded-3xl p-7 transition-shadow hover:shadow-xl sm:p-8 ${i % 3 === 1 ? "bg-ink text-white" : i % 3 === 2 ? "bg-mint" : "border border-line bg-white"}`}>
              <h2 className="text-2xl font-semibold">{s.name}</h2>
              <p className={`mt-3 flex-1 leading-relaxed ${i % 3 === 1 ? "text-white/70" : "text-ink/70"}`}>{s.summary}</p>
              <span className={`mt-8 text-sm font-semibold group-hover:underline ${i % 3 === 1 ? "text-white" : "text-brand"}`}>Learn more</span>
            </Link>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href="/prices">See prices</Button>
          <Button href="/ats-checker" variant="outline">Check your CV free</Button>
        </div>
      </section>
    </main>
  );
}
