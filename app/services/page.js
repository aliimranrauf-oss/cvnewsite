import Link from "next/link";
import Button, { Check } from "../../components/Button";
import { services, landing } from "../../lib/content";
import { packages } from "../../lib/site";

export const metadata = {
  title: "CV, LinkedIn and Portfolio Services for UAE and Saudi Careers",
  description: "ATS CV writing, LinkedIn optimisation and AI portfolio websites for professionals in the UAE and Saudi Arabia. See what each service includes.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return (
    <main>
      <section className="hero-bg relative overflow-hidden border-b border-line">
        <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-14 lg:pt-20">
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">Services for Gulf careers</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">Three services that work together: a CV that passes screening, a LinkedIn profile that gets found, and a personal site that proves your work.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((s, i) => (
            <Link key={s.slug} href={s.path} className={`group flex flex-col rounded-3xl p-8 transition-shadow hover:shadow-xl ${i === 0 ? "bg-white border border-line" : i === 1 ? "bg-ink text-white" : "bg-mint"}`}>
              <h2 className="text-2xl font-semibold">{s.name}</h2>
              <p className={`mt-3 flex-1 leading-relaxed ${i === 1 ? "text-white/70" : "text-ink/70"}`}>{s.summary}</p>
              <span className={`mt-8 text-sm font-semibold ${i === 1 ? "text-white" : "text-emerald"} group-hover:underline`}>Learn more</span>
            </Link>
          ))}
        </div>

        <h2 className="mt-24 font-serif text-3xl sm:text-4xl">Which package includes what</h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-ink"><th className="py-3 pr-4 font-semibold">Package</th><th className="py-3 pr-4 font-semibold">Price</th><th className="py-3 font-semibold">Includes</th></tr></thead>
            <tbody className="divide-y divide-line">
              {packages.map((p) => (
                <tr key={p.name}><td className="py-4 pr-4 font-semibold">{p.name}</td><td className="py-4 pr-4 whitespace-nowrap">AED {p.price}</td><td className="py-4 text-ink/75"><ul className="flex flex-wrap gap-x-5 gap-y-1">{p.items.map((i) => <li key={i} className="flex gap-1.5"><Check className="mt-0.5 h-3.5 w-3.5 text-emerald" />{i}</li>)}</ul></td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-24 font-serif text-3xl sm:text-4xl">Guides by city and topic</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
          {landing.map((l) => <li key={l.slug}><Link href={l.path} className="text-emerald hover:underline">{l.h1}</Link></li>)}
        </ul>
        <div className="mt-14"><Button href="/ats-checker">Check your CV free</Button></div>
      </section>
    </main>
  );
}
