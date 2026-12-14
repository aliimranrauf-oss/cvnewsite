import Link from "next/link";
import Button from "../../components/Button";
import SlotImage from "../../components/SlotImage";
import { Check } from "../../components/Button";
import { site, wa, gbp } from "../../lib/site";
import { ukFrom } from "../../lib/voice";
import { disclaimers } from "../../lib/legal";

export const metadata = {
  title: "About",
  description: "About Oxford Resume: career services for job seekers (ATS-friendly CVs, cover letters, LinkedIn, portfolio websites) and AI services for businesses: an AI receptionist and a 24/7 website chatbot, for the UK, USA, Australia, UAE and KSA.",
  alternates: { canonical: "/about" },
};

const principles = [
  ["We write from your facts", "Your CV is only as strong as what is true. We ask questions until we have real numbers, real scope and real outcomes, and we never invent experience."],
  ["We write for the UK market", "UK recruiters expect a concise, honest CV with the strongest evidence first. We build every document around the employers you are applying to."],
  ["We say what we can't promise", "No one can guarantee an interview. We promise a clear, honest, well-built document, delivered on time."],
  ["We keep it simple", "One conversation, one set of files, one price shown in GBP. No surprises."],
];

const reasons = [
  ["Built for the UK market", "UK employers expect a clear two-page CV, plain language, UK spelling and evidence of results. We write to that standard, not to a generic template."],
  ["Global reach", "We work with professionals in the UK and around the world, including people moving to the UK. Everything is done online, so location is never a barrier."],
  ["One person, start to finish", "You talk to the writer who produces your documents. No hand-offs, no call centre, and no guessing what you meant."],
  ["Everything in one voice", "Your CV, cover letter, LinkedIn profile and website tell the same story, so a recruiter who checks all four sees a consistent, credible candidate."],
];

const atsPoints = [
  "A clean, single-column layout that applicant tracking systems (ATS) can read without scrambling your text.",
  "Standard headings such as Profile, Experience, Education and Skills, so software files each section correctly.",
  "Keywords taken from the real job ads you send us, written naturally into your experience rather than stuffed into a list.",
  "Achievements with numbers, scope and outcomes, so a human reader can see your impact in seconds.",
  "A strong top third of page one, because that is what a recruiter reads first.",
];

const liPoints = [
  ["Headline", "Your headline is the most searched part of your profile. We include your target job title and key strengths instead of just your current role."],
  ["About section", "A short, readable summary written in the first person, with your keywords placed naturally."],
  ["Skills and experience", "Skills ordered to match what recruiters actually search for, and experience that mirrors your CV."],
  ["Consistency", "Recruiters often compare your CV and LinkedIn. We make sure dates, titles and achievements match."],
];


const bizPoints = [
  ["AI receptionist", "Talks to your website visitors 24/7 in English or Arabic, takes their details and sends you the lead. Setup fee plus a monthly plan."],
  ["Persona edited by us", "Tell us a new price, hours or rule by call, WhatsApp or form and we update the persona for you."],
  ["Replies 24/7", "Answers customer questions about prices, services and opening hours at any hour, including when your team is closed."],
  ["Speaks as your business", "Set up with its own name and tone, using only information you approve."],
  ["Admin dashboard", "Switch services on or off, edit prices live and set your timings. The chatbot uses every change straight away."],
  ["Captures leads", "Collects names and phone numbers and hands serious enquiries to your team by WhatsApp or email."],
];
const bizWho = ["Real estate agencies", "Clinics and dental practices", "Restaurants and cafés", "Salons and spas", "Hotels and guesthouses", "Gyms and studios", "Schools and training centres", "Shops and online stores"];

// Image slot: fixed 4:3 box so the layout never jumps. Drop your file into /public/images/ with the name below.
// Recommended size 1200 x 900 px (4:3), .webp or .jpg, under 200 KB.
function ImageSlot({ src, alt }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
      <SlotImage src={src} alt={alt} width={1200} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover"
        fallback={
          <div aria-hidden className="absolute inset-0 grid place-items-center bg-gradient-to-br from-mint to-white">
            <svg viewBox="0 0 48 48" fill="none" className="h-12 w-12 text-brand/40"><rect x="6" y="9" width="36" height="30" rx="5" stroke="currentColor" strokeWidth="2.5" /><circle cx="17" cy="20" r="3.5" stroke="currentColor" strokeWidth="2.5" /><path d="M8 35l10-9 7 6 6-5 9 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        } />
    </div>
  );
}

function Section({ id, eyebrow, title, children, tone = "plain", image, flip = false }) {
  const wrap = tone === "mint" ? "rounded-3xl bg-mint p-5 sm:p-10" : "";
  const text = (
    <div className="min-w-0">
      {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand">{eyebrow}</p>}
      <h2 className="text-balance font-serif text-3xl leading-tight sm:text-4xl">{title}</h2>
      <div className="mt-5 space-y-4 leading-relaxed text-ink/75">{children}</div>
    </div>
  );
  return (
    <section id={id} className={`mt-14 scroll-mt-24 sm:mt-20 ${wrap}`}>
      {image ? (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Mobile: image first, then text. Desktop: side by side, alternating, image stays in view while reading. */}
          <div className={`min-w-0 lg:sticky lg:top-24 ${flip ? "lg:order-2" : "lg:order-1"}`}><ImageSlot {...image} /></div>
          <div className={`min-w-0 ${flip ? "lg:order-1" : "lg:order-2"}`}>{text}</div>
        </div>
      ) : (
        <div className="max-w-3xl">{text}</div>
      )}
    </section>
  );
}

function ReadMore({ href, children }) {
  return <p className="pt-1"><Link href={href} className="font-semibold text-brand hover:underline">{children} →</Link></p>;
}

export default function Page() {
  const f = site.founder;
  return (
    <main className="mx-auto w-full max-w-5xl overflow-x-hidden px-5 py-12 sm:py-16 lg:py-20">
      {/* Intro */}
      <header className="max-w-3xl">
        <h1 className="text-balance font-serif text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Career services for people. AI receptionists and chatbots for business.</h1>
        <p className="mt-6 text-base leading-relaxed text-ink/75 sm:text-lg">{site.name} does two separate things. We help job seekers get shortlisted with professional CVs, cover letters, LinkedIn profiles and portfolio websites. And we build AI for businesses: an AI receptionist that answers your phone and a chatbot that answers your website visitors, both 24/7 and in your business voice. We write and edit the persona for you, so you never touch the technical side.</p>
      </header>

      {/* Two separate services */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5">
        <a href="#career" className="group rounded-3xl border border-line bg-white p-6 transition-shadow hover:shadow-xl sm:p-7">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">Service 1</p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl">Career services</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">CVs, cover letters, LinkedIn profiles, biographies and portfolio websites for job seekers and professionals.</p>
          <span className="mt-5 inline-block text-sm font-semibold text-brand group-hover:underline">Read more →</span>
        </a>
        <a href="#business-chatbot" className="group rounded-3xl bg-ink p-6 text-white transition-shadow hover:shadow-xl sm:p-7">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky">Service 2</p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl">AI receptionists and chatbots for business</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75">An AI receptionist plus a 24/7 website chatbot, for real estate, clinics, home services, salons, restaurants and any business.</p>
          <span className="mt-5 inline-block text-sm font-semibold text-sky group-hover:underline">Read more →</span>
        </a>
      </div>

      <div id="career" className="mt-14 scroll-mt-24 sm:mt-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">Service 1</p>
        <p className="mt-1 font-serif text-3xl sm:text-4xl">Career services</p>
      </div>

      {/* Why us */}
      <Section id="why" eyebrow="Why Oxford Resume" title="A career builder made for the UK and global job seekers">
        <p>Getting a job today is a competition for attention. A recruiter may have hundreds of applications for one role, and software often screens them before a person reads a word. Your documents need to pass both tests: readable by systems, and convincing to people.</p>
        <p>That is the job we do. We do not sell templates. We learn about your experience, study the roles you are targeting, and build a complete, consistent career toolkit around you.</p>
      </Section>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
        {reasons.map(([t, d]) => (
          <div key={t} className="rounded-3xl border border-line bg-white p-6">
            <h3 className="text-lg font-semibold">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p>
          </div>
        ))}
      </div>

      {/* CV */}
      <Section id="cv" eyebrow="ATS-friendly CVs" title="Why our CVs work" image={{ src: "/images/about-cv.webp", alt: "Example of an ATS-friendly CV written by Oxford Resume" }}>
        <p>Most employers use an applicant tracking system to collect and sort applications. If your CV has complicated tables, text boxes or unusual headings, the system can misread it, and your best achievements may never be seen. A good CV has to be built for the software first and the human second.</p>
        <ul className="space-y-3">
          {atsPoints.map((p) => (
            <li key={p} className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 text-brand" /><span>{p}</span></li>
          ))}
        </ul>
        <p>We also give you a clear, honest document. We never add skills or experience you do not have, because a CV that cannot survive an interview question does more harm than good. You can test your current CV any time with our <Link href="/ats-checker" className="font-semibold text-brand hover:underline">free ATS checker</Link>.</p>
        <ReadMore href="/services/ats-cv-writing">See our CV writing service</ReadMore>
      </Section>

      {/* Cover letter */}
      <Section id="cover-letter" eyebrow="Cover letters" title="Why a cover letter still matters" flip image={{ src: "/images/about-cover-letter.webp", alt: "Example of a professional cover letter" }}>
        <p>A cover letter is your chance to say what a CV cannot: why this role, why this company, and why now. Many UK employers still read them, and a short, specific letter can set you apart from candidates who send nothing or a generic paragraph.</p>
        <p>Our cover letters are written for the specific job, in a natural and confident tone. They connect your strongest achievements to what the employer asks for, and they stay to one page. Where your package includes it, you also get a thank-you note and an interview follow-up email, so you stay professional after the interview as well as before it.</p>
        <ReadMore href="/services/cover-letter-writing">See our cover letter service</ReadMore>
      </Section>

      {/* LinkedIn */}
      <Section id="linkedin" eyebrow="LinkedIn and SEO" title="LinkedIn optimisation: be found by recruiters" tone="mint" image={{ src: "/images/about-linkedin.webp", alt: "Example of an optimised LinkedIn profile" }}>
        <p>Recruiters search LinkedIn the way you search Google. They type a job title, a skill or a location, and LinkedIn ranks profiles by how well they match. This is search engine optimisation (SEO) for your career. If your profile does not use the right words in the right places, you can be qualified and still invisible.</p>
        <div className="grid gap-3">
          {liPoints.map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white p-5">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{d}</p>
            </div>
          ))}
        </div>
        <p>The result is a profile that appears in more relevant searches and gives a strong first impression when a recruiter clicks through.</p>
        <ReadMore href="/services/linkedin-optimisation">See our LinkedIn service</ReadMore>
      </Section>

      {/* Portfolio */}
      <Section id="portfolio" eyebrow="Personal portfolio websites" title="Why we offer a personal portfolio website, and why recruiters like it" flip image={{ src: "/images/about-portfolio.webp", alt: "Example of a personal portfolio website home page" }}>
        <p>A CV is a summary. A personal website is proof. It gives you one professional place to show your work, your story and your contact details, and it is fully under your control, unlike a social profile.</p>
        <p>For recruiters and hiring managers, it saves time. Instead of searching for scattered links and attachments, they can see your experience, projects, results and references in a single page, in under a minute. That makes it easier to shortlist you quickly, and easier to remember you.</p>
        <ul className="space-y-3">
          <li className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 text-brand" /><span><strong className="text-ink">A strong first impression.</strong> A well-designed site shows professionalism, initiative and attention to detail.</span></li>
          <li className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 text-brand" /><span><strong className="text-ink">Easy to find.</strong> Your name on your own domain helps you appear when employers search for you.</span></li>
          <li className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 text-brand" /><span><strong className="text-ink">Easy to share.</strong> One link goes on your CV, your email signature and your LinkedIn profile.</span></li>
          <li className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 text-brand" /><span><strong className="text-ink">Easy to keep current.</strong> Our simple admin page lets you update your content without a developer.</span></li>
        </ul>
        <p>We handle the design, domain and hosting setup, security and speed checks, so you get a finished website without the technical work.</p>
        <ReadMore href="/services/portfolio-website">See our portfolio website service</ReadMore>
      </Section>

      {/* AI assistant */}
      <Section id="ai-assistant" eyebrow="Add-on for portfolio websites: personal AI assistant" title="A personal AI assistant for your portfolio website" image={{ src: "/images/about-ai-assistant.webp", alt: "Personal AI assistant chat window on a website" }}>
        <p>Opportunities do not arrive only during office hours. A recruiter in another time zone, a client browsing late at night, or a hiring manager checking your site on a weekend may all have questions. If no one answers, they usually move on.</p>
        <p>A personal AI assistant on your website answers for you at any time of day. It is trained on the information you give us, such as your experience, services, availability and frequently asked questions, so visitors get quick, relevant replies instead of waiting for an email.</p>
        <ul className="space-y-3">
          <li className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 text-brand" /><span><strong className="text-ink">Always available.</strong> It works 24 hours a day, 7 days a week, without you being online.</span></li>
          <li className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 text-brand" /><span><strong className="text-ink">Answers common questions.</strong> Visitors learn about your background and services immediately.</span></li>
          <li className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 text-brand" /><span><strong className="text-ink">Captures interest.</strong> It can point serious enquiries to your email or WhatsApp so you can follow up personally.</span></li>
          <li className="flex items-start gap-3"><Check className="mt-1 h-5 w-5 text-brand" /><span><strong className="text-ink">Makes you stand out.</strong> Few candidates have one, which shows you are modern and confident with technology.</span></li>
        </ul>
        <p>An AI assistant gives helpful general answers based on what you provide. It does not replace you, and it is not a person, so important decisions still happen in a real conversation with you.</p>
        <ReadMore href="/services/ai-chatbot">See our personal AI assistant</ReadMore>
      </Section>

      {/* ============ SERVICE 2: BUSINESS CHATBOT (separate from career services) ============ */}
      <section id="business-chatbot" className="mt-16 scroll-mt-24 overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:mt-24 sm:p-10 lg:p-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-sky">Service 2</p>
        <h2 className="mt-2 max-w-3xl text-balance font-serif text-3xl leading-tight sm:text-5xl">AI receptionists and chatbots for businesses, working 24/7</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 sm:text-lg">This is a separate service from our CV and career work. We build a custom AI chatbot for your business website that answers customers any time of day, in your business voice, and gives you an admin dashboard to run it yourself. It is not only for portfolios: it is made for businesses with customers asking questions every day.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {bizPoints.map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-white/10 p-5">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/75">{d}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-10 text-lg font-semibold">Who it is for</h3>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {bizWho.map((w) => <li key={w} className="flex items-center gap-2 rounded-xl border border-white/20 px-3 py-2.5 text-sm"><Check className="h-4 w-4 text-sky" />{w}</li>)}
        </ul>

        <div className="mt-10 flex flex-col gap-5 rounded-2xl bg-white p-6 text-ink sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-ink/55">Monthly plans plus a one-time setup</p>
            <p className="font-serif text-4xl leading-none sm:text-5xl">From {gbp(ukFrom.voiceMonthly)}<span className="text-xl text-ink/60"> /month</span></p>
            <p className="mt-2 text-sm text-ink/70">AI receptionist from {gbp(ukFrom.voiceMonthly)} a month and {gbp(ukFrom.voiceSetup)} setup. Business chatbot from {gbp(ukFrom.chatMonthly)} a month and {gbp(ukFrom.chatSetup)} setup. Fixed prices for USA, Australia, UAE and KSA on the pricing page.</p>
          </div>
          <div className="flex flex-col gap-3 sm:min-w-56">
            <Button href="/services/ai-receptionist#demo">Try the voice demo</Button>
            <Button href="/services/ai-chatbot-for-business#demo" variant="outline">Try the chatbot demo</Button>
            <Button href={wa("Hi, I want an AI receptionist or chatbot for my business.")} variant="outline">Order on WhatsApp</Button>
          </div>
        </div>
        <p className="mt-5 text-sm text-white/70">Our AI receptionists and chatbots are AI, not people. They answer from the information you approve and pass anything else to your team. The AI receptionist talks to visitors on your website, speaks English and Arabic, and you change what it says by call, WhatsApp or form. <Link href="/services/ai-chatbot-for-business" className="font-semibold text-sky underline">Full details</Link></p>
      </section>

      {/* How we work */}
      <section className="mt-14 sm:mt-20">
        <h2 className="font-serif text-3xl sm:text-4xl">How we work</h2>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {principles.map(([t, d]) => (
            <div key={t} className="grid gap-1 py-6 sm:grid-cols-[250px_1fr] sm:gap-8">
              <dt className="text-lg font-semibold">{t}</dt>
              <dd className="leading-relaxed text-ink/70">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {f && (
        <section className="mt-14 rounded-3xl bg-mint p-6 sm:mt-20 sm:p-8">
          <h2 className="font-serif text-3xl"><span className="text-ink/55">Meet </span>{f.name}</h2>
          <p className="text-sm text-ink/60">{f.role}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink/75">{f.bio}</p>
        </section>
      )}

      <section className="mt-14 sm:mt-20">
        <h2 className="font-serif text-3xl sm:text-4xl">What we offer</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
          <div className="rounded-3xl border border-line bg-white p-6">
            <h3 className="font-semibold">Career services</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">ATS-friendly CVs, cover letters, LinkedIn profiles, biographies, academic CVs and personal portfolio websites, with an optional personal AI assistant. More career services are coming soon.</p>
          </div>
          <div className="rounded-3xl bg-ink p-6 text-white">
            <h3 className="font-semibold">AI receptionist and chatbots for business</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">An AI receptionist that talks to your website visitors 24/7 in English and Arabic, and a website chatbot with an admin dashboard. Setup fee plus a monthly plan.</p>
          </div>
        </div>
        <p className="mt-5 max-w-3xl leading-relaxed text-ink/75">We work with clients around the world. See our <Link href="/prices" className="font-semibold text-brand hover:underline">prices</Link> for packages in GBP.</p>
      </section>

      {/* Disclaimers */}
      <section className="mt-14 rounded-3xl border border-line bg-white p-6 sm:mt-20 sm:p-8">
        <h2 className="font-serif text-2xl">Important information</h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/70">
          {disclaimers.map(([h, paras]) => (
            <div key={h}><p className="font-semibold text-ink">{h}</p>{paras.map((t) => <p key={t}>{t}</p>)}</div>
          ))}
        </div>
      </section>

      <div className="mt-14 flex flex-col gap-3 sm:mt-16 sm:flex-row sm:flex-wrap">
        <Button href="/ats-checker">Check your CV free</Button>
        <Button href="/services/ai-chatbot-for-business" variant="outline">See the business chatbot</Button>
        <Button href={wa("Hi, I have a question.")} variant="outline">Message us on WhatsApp</Button>
      </div>
    </main>
  );
}
