import Link from "next/link";
import Image from "next/image";
import { site, wa } from "../lib/site";
import Button, { WhatsAppIcon } from "./Button";
import MobileNav from "./MobileNav";

const nav = [
  ["Services", "/services"],
  ["Pricing", "/prices"],
  ["AI Receptionist", "/services/ai-receptionist"],
  ["Business Chatbot", "/services/ai-chatbot-for-business"],
  ["Reviews", "/reviews"],
  ["About", "/about"],
  ["Contact", "/contact"],
];
const drawer = [...nav.slice(0, 4), ["Portfolio", "/services/portfolio-website"], ...nav.slice(4, 6), ["Blog", "/blog"], ...nav.slice(6)];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3" aria-label="Main">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xl font-bold tracking-tight">
          <Image src="/logo-small.png" alt="" width={40} height={40} priority className="h-10 w-10" />
          {site.name}
        </Link>
        <div className="hidden items-center gap-5 whitespace-nowrap text-sm font-medium xl:flex 2xl:gap-7">
          {nav.map(([l, h]) => (
            <Link key={l} href={h} className="text-white/75 transition-colors hover:text-white">{l}</Link>
          ))}
        </div>
        <div className="hidden shrink-0 whitespace-nowrap xl:block">
          <Button href={wa()} variant="sky" className="!py-2.5"><WhatsAppIcon /> WhatsApp us</Button>
        </div>
        <MobileNav links={drawer} waHref={wa()} />
      </nav>
    </header>
  );
}

export function Footer() {
  const col = "space-y-2.5 text-sm text-white/70";
  const h = "mb-4 text-sm font-semibold text-white";
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3"><Image src="/logo-small.png" alt="" width={44} height={44} className="h-11 w-11" /><p className="font-serif text-3xl">{site.name}</p></div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">{site.tagline}.</p>
          <p className="mt-4 text-sm"><a href={`mailto:${site.email}`} className="text-white/70 hover:text-white">{site.email}</a></p>
        </div>
        <div>
          <p className={h}>Services</p>
          <ul className={col}>
            <li><Link href="/services/ats-cv-writing" className="hover:text-white">CV writing</Link></li>
            <li><Link href="/services/cover-letter-writing" className="hover:text-white">Cover letter writing</Link></li>
            <li><Link href="/services/linkedin-optimisation" className="hover:text-white">LinkedIn profile writing</Link></li>
            <li><Link href="/services/academic-cv-writing" className="hover:text-white">Academic CV writing</Link></li>
            <li><Link href="/services/portfolio-website" className="hover:text-white">Portfolio website</Link></li>
            <li><Link href="/services/ai-receptionist" className="hover:text-white">AI receptionist</Link></li>
            <li><Link href="/services/ai-chatbot-for-business" className="hover:text-white">AI chatbot for business</Link></li>
            <li><Link href="/services/ai-chatbot" className="hover:text-white">Personal AI assistant</Link></li>
            <li><Link href="/prices" className="hover:text-white">Prices</Link></li>
          </ul>
        </div>
        <div>
          <p className={h}>Resources</p>
          <ul className={col}>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/ats-checker" className="hover:text-white">Free ATS checker</Link></li>
            <li><Link href="/ai-receptionist-real-estate" className="hover:text-white">AI receptionist: real estate</Link></li>
            <li><Link href="/ai-receptionist-clinics-dentists" className="hover:text-white">AI receptionist: clinics</Link></li>
            <li><Link href="/ai-receptionist-home-services" className="hover:text-white">AI receptionist: home services</Link></li>
            <li><Link href="/ai-receptionist-salons-restaurants" className="hover:text-white">AI receptionist: salons and restaurants</Link></li>
          </ul>
        </div>
        <div>
          <p className={h}>Company</p>
          <ul className={col}>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/reviews" className="hover:text-white">Client reviews</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={wa()} className="hover:text-white">WhatsApp</a></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li><Link href="/refund" className="hover:text-white">Refunds</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-2 px-5 py-5 text-xs leading-relaxed text-white/50">
          <p>© {new Date().getFullYear()} {site.name} ({site.domain}). All rights reserved.</p>
          <p>{site.name} is an independent business and is not affiliated with Oxford City Council, the University of Oxford or any government body. We do not guarantee interviews or job offers. Some content is created with the help of AI, so please review all documents before use. <Link href="/disclaimer" className="underline hover:text-white">Read the full disclaimer</Link>.</p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a href={wa()} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-ink md:hidden">
      <WhatsAppIcon className="h-5 w-5" /> WhatsApp
    </a>
  );
}
