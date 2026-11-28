// Change brand details here. Everything on the page reads from this file.
export const site = {
  name: "Resume Forge", // TODO: replace with your final brand name
  whatsapp: "447456063784", // WhatsApp number, country code, no + or spaces
  phoneDisplay: "+44 7456 063784", // shown on the Contact page
  email: "hello@yourdomain.com", // TODO
  tagline: "CVs, LinkedIn and AI portfolios for Gulf careers",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com", // set NEXT_PUBLIC_SITE_URL on Vercel
  legalName: "Resume Forge", // TODO: your legal or trading name, shown in Privacy and Terms
  country: "Pakistan", // TODO: where the business is registered, shown in Terms
  governingLaw: "the laws of Pakistan", // TODO: confirm with your lawyer or accountant
  booking: "", // TODO: your Cal.com link, e.g. "https://cal.com/yourname/cv-call". Leave empty to hide the booking button.
  founder: {
    name: "Grace Michell",
    role: "CV and LinkedIn writer",
    bio: "Grace works one to one with every client, from the first message on WhatsApp to the final files. She writes for professionals applying to employers in the UAE and Saudi Arabia, and checks each CV against the real job ads you send.", // TODO: edit to your own words and real background
  },
  legalUpdated: "28 November 2026",
};
export const wa = (msg = "Hi, I want to improve my CV.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

// Placeholder prices in AED. Edit freely.
export const packages = [
  { name: "Starter", price: "199", note: "Get shortlisted", items: ["ATS-optimised CV", "Matching cover letter", "1 revision round", "PDF + Word files"] },
  { name: "Professional", price: "449", note: "Most chosen", featured: true, items: ["Everything in Starter", "LinkedIn profile rewrite", "Gulf-ready CV format", "2 revision rounds", "48-hour delivery"] },
  { name: "Premium", price: "1,299", note: "Be found, not just read", items: ["Everything in Professional", "AI portfolio website", "Custom domain setup", "Arabic CV version", "Interview prep notes"] },
];
