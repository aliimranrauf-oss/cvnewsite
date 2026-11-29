import Link from "next/link";
import Image from "next/image";
import { site, wa } from "../lib/site";
import Button, { WhatsAppIcon } from "./Button";

const nav = [
  ["Services", "/services"],
  ["Prices", "/prices"],
  ["Free ATS checker", "/ats-checker"],
  ["Blog", "/blog"],
  ["Reviews", "/reviews"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3.5" aria-label="Main">
        <Link href="/" className="flex items-center gap-2.5 font-serif text-2xl font-medium tracking-tight">
          <Image src="/logo-small.png" alt="" width={36} height={36} priority className="h-9 w-9" />
          {site.name}
        </Link>
        <div className="hidden items-center gap-5 text-sm lg:flex xl:gap-7">
          {nav.map(([l, h]) => (
            <Link key={l} href={h} className="text-ink/70 transition-colors hover:text-emerald">{l}</Link>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <Button href={wa()} className="!py-2.5"><WhatsAppIcon /> WhatsApp us</Button>
        </div>
        <details className="group relative lg:hidden">
          <summary className="rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold" aria-label="Menu">
            <span className="group-open:hidden">Menu</span><span className="hidden group-open:inline">Close</span>
          </summary>
          <div className="absolute right-0 mt-3 w-64 rounded-2xl border border-line bg-white p-3 shadow-xl">
            {nav.map(([l, h]) => (
              <Link key={l} href={h} className="block rounded-lg px-3 py-2.5 text-sm hover:bg-mint">{l}</Link>
            ))}
            <Button href={wa()} className="mt-2 w-full"><WhatsAppIcon /> WhatsApp us</Button>
          </div>
        </details>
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
            <li><Link href="/services/linkedin-optimisation" className="hover:text-white">LinkedIn profile writing</Link></li>
            <li><Link href="/services/academic-cv-writing" className="hover:text-white">Academic CV writing</Link></li>
            <li><Link href="/services/ai-portfolio-website" className="hover:text-white">AI portfolio website</Link></li>
            <li><Link href="/prices" className="hover:text-white">Prices</Link></li>
          </ul>
        </div>
        <div>
          <p className={h}>Resources</p>
          <ul className={col}>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/ats-checker" className="hover:text-white">Free ATS checker</Link></li>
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
    <a href={wa()} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-emerald px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-ink md:hidden">
      <WhatsAppIcon className="h-5 w-5" /> WhatsApp
    </a>
  );
}
