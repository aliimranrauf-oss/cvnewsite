import Button, { WhatsAppIcon } from "../../components/Button";
import ContactForm from "../../components/ContactForm";
import { site, wa } from "../../lib/site";

export const metadata = {
  title: "Contact",
  description: "Contact Oxford Resume: place an order or ask a question about your CV, cover letter, LinkedIn or portfolio website. Email support@oxfordresume.com or use WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-16 lg:py-20">
      <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">Talk to us</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">The fastest way is WhatsApp. Send your current CV and the kind of job you want, and we will tell you what we would change.</p>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        <div className="flex flex-col rounded-3xl bg-emerald p-7 text-white">
          <h2 className="text-xl font-semibold">WhatsApp</h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-white/75">Fastest reply. Send files and questions in one place.<br /><span className="mt-2 inline-block font-semibold text-white">{site.phoneDisplay}</span></p>
          <Button href={wa()} variant="light" className="mt-6"><WhatsAppIcon /> Open WhatsApp</Button>
        </div>
        <div className="flex flex-col rounded-3xl border border-line bg-white p-7">
          <h2 className="text-xl font-semibold">Email</h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">Good for longer questions and documents.</p>
          <Button href={`mailto:${site.email}`} variant="outline" className="mt-6">{site.email}</Button>
        </div>
        {site.booking && (
          <div className="flex flex-col rounded-3xl bg-mint p-7">
            <h2 className="text-xl font-semibold">Book a call</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">A short call to talk through your goals.</p>
            <Button href={site.booking} className="mt-6">Pick a time</Button>
          </div>
        )}
      </div>

      <section id="order" className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="font-serif text-3xl">Order or ask a question</h2>
          <p className="mt-4 leading-relaxed text-ink/75">Fill in the form and we will reply by email or WhatsApp, usually within one working day. You can also write to us at <a href={`mailto:${site.email}`} className="font-semibold text-emerald hover:underline">{site.email}</a>.</p>
          <p className="mt-4 text-sm leading-relaxed text-ink/60">Sending the form does not commit you to anything. We will confirm the price and details with you before any payment.</p>
        </div>
        <div className="rounded-3xl border border-line bg-white p-6 sm:p-8"><ContactForm /></div>
      </section>

      <h2 className="mt-16 font-serif text-3xl">What to send in your first message</h2>
      <ul className="mt-5 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed text-ink/75">
        <li>Your current CV, even if it is rough.</li>
        <li>The job title and location you are targeting.</li>
        <li>Two or three job ads you like.</li>
        <li>Your notice period, or when you can start.</li>
      </ul>
      <p className="mt-10 text-sm text-ink/60">Want a quick score first? <a href="/ats-checker" className="font-semibold text-emerald hover:underline">Try the free ATS checker.</a></p>
    </main>
  );
}
