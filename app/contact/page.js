import Button, { WhatsAppIcon } from "../../components/Button";
import ContactForm from "../../components/ContactForm";
import { site, wa } from "../../lib/site";

export const metadata = {
  title: "Contact",
  description: "Contact Oxford Resume: place an order or ask a question about your CV, cover letter, LinkedIn or portfolio website. Email support@oxfordresume.com or use WhatsApp.",
  alternates: { canonical: "/contact" },
};

const card = "flex h-full flex-col rounded-3xl p-6 sm:p-7";

export default function Page() {
  // 2 cards when there is no booking link, 3 when there is. Grid adapts so no empty column.
  const cols = site.booking ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <main className="mx-auto w-full max-w-6xl overflow-x-hidden px-5 py-12 sm:py-16 lg:py-20">
      <header className="max-w-2xl">
        <h1 className="text-balance font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Talk to us</h1>
        <p className="mt-5 text-base leading-relaxed text-ink/75 sm:text-lg">The fastest way is WhatsApp. Send your current CV and the kind of job you want, and we will tell you what we would change.</p>
      </header>

      <div className={`mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 ${cols}`}>
        <div className={`${card} bg-brand text-white`}>
          <h2 className="text-xl font-semibold">WhatsApp</h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-white/80">Fastest reply. Send files and questions in one place.</p>
          <p className="mt-3 text-base font-semibold">{site.phoneDisplay}</p>
          <Button href={wa()} variant="light" className="mt-5 w-full"><WhatsAppIcon /> Open WhatsApp</Button>
        </div>
        <div className={`${card} border border-line bg-white`}>
          <h2 className="text-xl font-semibold">Email</h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">Good for longer questions and documents.</p>
          <p className="mt-3 break-all text-base font-semibold">{site.email}</p>
          <Button href={`mailto:${site.email}`} variant="outline" className="mt-5 w-full">Send an email</Button>
        </div>
        {site.booking && (
          <div className={`${card} bg-mint md:col-span-2 lg:col-span-1`}>
            <h2 className="text-xl font-semibold">Book a call</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">A short call to talk through your goals.</p>
            <Button href={site.booking} className="mt-5 w-full">Pick a time</Button>
          </div>
        )}
      </div>

      <section id="order" className="mt-14 grid scroll-mt-24 grid-cols-1 items-start gap-8 sm:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <h2 className="font-serif text-3xl sm:text-4xl">Order or ask a question</h2>
          <p className="mt-4 leading-relaxed text-ink/75">Fill in the form and we will reply by email or WhatsApp, usually within one working day. You can also write to us at <a href={`mailto:${site.email}`} className="break-all font-semibold text-brand hover:underline">{site.email}</a>.</p>
          <p className="mt-4 text-sm leading-relaxed text-ink/60">Sending the form does not commit you to anything. We will confirm the price and details with you before any payment.</p>

          <div className="mt-8 hidden rounded-3xl bg-mint p-6 lg:block">
            <h3 className="font-semibold">What to send in your first message</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink/75">
              <li>Your current CV, even if it is rough.</li>
              <li>The job title and location you are targeting.</li>
              <li>Two or three job ads you like.</li>
              <li>Your notice period, or when you can start.</li>
            </ul>
          </div>
        </div>
        <div className="min-w-0 rounded-3xl border border-line bg-white p-5 sm:p-8"><ContactForm /></div>
      </section>

      <section className="mt-12 lg:hidden">
        <h2 className="font-serif text-2xl sm:text-3xl">What to send in your first message</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/75">
          <li>Your current CV, even if it is rough.</li>
          <li>The job title and location you are targeting.</li>
          <li>Two or three job ads you like.</li>
          <li>Your notice period, or when you can start.</li>
        </ul>
      </section>

      <p className="mt-10 text-sm text-ink/60">Want a quick score first? <a href="/ats-checker" className="font-semibold text-brand hover:underline">Try the free ATS checker.</a></p>
    </main>
  );
}
