import "./globals.css";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "../lib/site";

const serif = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", style: ["normal", "italic"] });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata = {
  title: `${site.name} | ATS CVs, LinkedIn & AI Portfolios for UAE and Saudi careers`,
  description: "ATS-ready CV writing, LinkedIn optimisation and AI portfolio websites for professionals in the UAE and Saudi Arabia. 48-hour delivery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
