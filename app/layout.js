import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { site } from "../lib/site";
import { Header, Footer, FloatingWhatsApp } from "../components/SiteChrome";
import { PublicOnly, LazyChat } from "../components/PublicChrome";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Professional CV, Cover Letter & LinkedIn Writing for UK Job Seekers`,
  description: "Professional CV writing, cover letters and LinkedIn profiles for UK job seekers. ATS-friendly, written around your target job, priced in GBP. Plus an AI receptionist and AI chatbots for businesses in the UK, USA, Australia, UAE and KSA.",
  openGraph: { title: site.name, description: site.tagline, type: "website", siteName: site.name },
  twitter: { card: "summary_large_image", title: site.name, description: site.tagline },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={sans.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/logo.png`, email: site.email }) }} />
        <PublicOnly><Header /></PublicOnly>
        {children}
        <PublicOnly><Footer /></PublicOnly>
        <PublicOnly><FloatingWhatsApp /></PublicOnly>
        <LazyChat />
        <PublicOnly><Analytics /></PublicOnly>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <PublicOnly>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');`}</Script>
          </PublicOnly>
        )}
      </body>
    </html>
  );
}
