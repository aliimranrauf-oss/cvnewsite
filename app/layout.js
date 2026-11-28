import "./globals.css";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "../lib/site";
import { Header, Footer, FloatingWhatsApp } from "../components/SiteChrome";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", style: ["normal", "italic"] });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: `${site.name} | ATS CVs, LinkedIn & AI Portfolios for UAE and Saudi careers`,
  description: "ATS-ready CV writing, LinkedIn optimisation and AI portfolio websites for professionals in the UAE and Saudi Arabia. 48-hour delivery.",
  openGraph: { title: site.name, description: site.tagline, type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
