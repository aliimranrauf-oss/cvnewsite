import Button, { WhatsAppIcon } from "../../components/Button";
import ContactForm from "../../components/ContactForm";
import { site, wa } from "../../lib/site";

export const metadata = {
  title: "Contact",
  description: "Contact Oxford Resume: place an order or ask a question about your CV, cover letter, LinkedIn, portfolio website or AI receptionist or AI chatbot for business. Email support@oxfordresume.com or use WhatsApp.",
  alternates: { canonical: "/contact" },
};

const card = "flex h-full flex-col rounded-3xl p-6 sm:p-7";

export default function Page() {
  // 2 cards when there is no booking link, 3 when there is.
  const cols = site.booking ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <main className="mx-auto w-full max-w-6xl overflow-x-hidden px-5 py-12 sm:py-16 lg:py-20">
      <header className="max-w-2xl">
        <h1 className="text-balance font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Talk to us</h1>
        <p className="mt-5 text-base leading-relaxed text-ink/75 sm:text-lg">Fill in the form below and we will reply by email or WhatsApp, usually within one working day. Prefer to message us directly? Email and WhatsApp are just underneath.</p>
      </header>

      {/* 1. FORM FIRST */}
      <section id="order" className="mt-10 grid scroll-mt-24 grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <h2 className="font-serif text-3xl sm:text-4xl">Order or ask a question</h2>
          <p className="mt-4 leading-relaxed text-ink/75">Tell us what you need: a CV, LinkedIn profile, portfolio website, an AI receptionist for your website, or an AI chatbot for your business. Sending the form does not commit you to anything. We will confirm the price and details with you before any payment.</p>

          <div className="mt-8 hidden rounded-3xl bg-mint p-6 lg:block">
            <h3 className="font-semibold">What to send in your first message</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink/75">
              <li>For a CV: your current CV, the job title you are targeting and two or three job ads.</li>
              <li>For a business chatbot or AI receptionist: your business type, country, services, prices, opening hours and the questions customers ask most.</li>
              <li>Your deadline, or when you would like to start.</li>
            </ul>
          </div>
        </div>
        <div className="min-w-0 rounded-3xl border border-line bg-white p-5 sm:p-8"><ContactForm /></div>
      </section>

      {/* 2. EMAIL AND WHATSAPP BELOW */}
      <section aria-labelledby="direct" className="mt-14 sm:mt-20">
        <h2 id="direct" className="font-serif text-3xl sm:text-4xl">Or message us directly</h2>
        <div className={`mt-6 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 ${cols}`}>
          <div className={`${card} bg-brand text-white`}>
            <h3 className="text-xl font-semibold">WhatsApp</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-white/80">Fastest reply. Send files and questions in one place.</p>
            <p className="mt-3 text-base font-semibold">{site.phoneDisplay}</p>
            <Button href={wa()} variant="light" className="mt-5 w-full"><WhatsAppIcon /> Open WhatsApp</Button>
          </div>
          <div className={`${card} border border-line bg-white`}>
            <h3 className="text-xl font-semibold">Email</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">Good for longer questions and documents.</p>
            <p className="mt-3 break-all text-base font-semibold">{site.email}</p>
            <Button href={`mailto:${site.email}`} variant="outline" className="mt-5 w-full">Send an email</Button>
          </div>
          {site.booking && (
            <div className={`${card} bg-mint md:col-span-2 lg:col-span-1`}>
              <h3 className="text-xl font-semibold">Book a call</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">A short call to talk through your goals.</p>
              <Button href={site.booking} className="mt-5 w-full">Pick a time</Button>
            </div>
          )}
        </div>
      </section>

      <section className="mt-12 lg:hidden">
        <h2 className="font-serif text-2xl sm:text-3xl">What to send in your first message</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/75">
          <li>For a CV: your current CV, the job title you are targeting and two or three job ads.</li>
          <li>For a business chatbot or AI receptionist: your business type, country, services, prices, opening hours and the questions customers ask most.</li>
          <li>Your deadline, or when you would like to start.</li>
        </ul>
      </section>

      <p className="mt-10 text-sm text-ink/60">Want a quick score first? <a href="/ats-checker" className="font-semibold text-brand hover:underline">Try the free ATS checker.</a> Have a business? <a href="/services/ai-chatbot-for-business#demo" className="font-semibold text-brand hover:underline">Try the chatbot demo.</a></p>
    </main>
  );
}
