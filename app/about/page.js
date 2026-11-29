import Button from "../../components/Button";
import { site, wa } from "../../lib/site";
import { disclaimers } from "../../lib/legal";

export const metadata = {
  title: "About",
  description: "Who we are at Oxford Resume, how we write CVs for job seekers, and what we will never do.",
  alternates: { canonical: "/about" },
};

const principles = [
  ["We write from your facts", "Your CV is only as strong as what is true. We ask questions until we have real numbers, real scope and real outcomes, and we never invent experience."],
  ["We write for the UK market", "UK recruiters expect a concise, honest CV with the strongest evidence first. We build every document around the employers you are applying to."],
  ["We say what we can't promise", "No one can guarantee an interview. We promise a clear, honest, well-built document, delivered on time."],
  ["We keep it simple", "One conversation, one set of files, one price shown in GBP. No surprises."],
];

export default function Page() {
  const f = site.founder;
  return (
    <main className="mx-auto max-w-4xl px-5 py-16 lg:py-20">
      <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">We help job seekers get shortlisted.</h1>
      <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink/75">{site.name} writes professional CVs, cover letters and LinkedIn profiles for job seekers in the UK and around the world, from graduates to senior leaders.</p>

      <h2 className="mt-16 font-serif text-3xl sm:text-4xl">How we work</h2>
      <dl className="mt-6 divide-y divide-line border-y border-line">
        {principles.map(([t, d]) => (
          <div key={t} className="grid gap-1 py-6 sm:grid-cols-[250px_1fr] sm:gap-8">
            <dt className="text-lg font-semibold">{t}</dt>
            <dd className="leading-relaxed text-ink/70">{d}</dd>
          </div>
        ))}
      </dl>

      {f && (
        <section className="mt-16 rounded-3xl bg-mint p-8">
          <h2 className="font-serif text-3xl"><span className="text-ink/55">Meet </span>{f.name}</h2>
          <p className="text-sm text-ink/60">{f.role}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink/75">{f.bio}</p>
        </section>
      )}

      <section className="mt-16">
        <h2 className="font-serif text-3xl sm:text-4xl">What we offer, and what is coming</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink/75">Today we write ATS-friendly CVs and cover letters, optimise LinkedIn profiles and build personal portfolio websites. We also build personal AI assistants for websites, and more career services are coming soon. We work with clients around the world.</p>
      </section>

      <section className="mt-16 rounded-3xl border border-line bg-white p-8">
        <h2 className="font-serif text-2xl">Important information</h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/70">
          {disclaimers.map(([h, paras]) => (
            <div key={h}><p className="font-semibold text-ink">{h}</p>{paras.map((t) => <p key={t}>{t}</p>)}</div>
          ))}
        </div>
      </section>

      <div className="mt-16 flex flex-wrap gap-3">
        <Button href="/ats-checker">Check your CV free</Button>
        <Button href={wa("Hi, I have a question.")} variant="outline">Message us on WhatsApp</Button>
      </div>
    </main>
  );
}
