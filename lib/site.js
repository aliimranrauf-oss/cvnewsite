// Change brand details here. Everything on the page reads from this file.
export const site = {
  name: "Resume Forge", // TODO: replace with your final brand name
  whatsapp: "971500000000", // TODO: your WhatsApp number, country code, no + or spaces
  email: "hello@yourdomain.com", // TODO
  tagline: "CVs, LinkedIn and AI portfolios for Gulf careers",
};
export const wa = (msg = "Hi, I want to improve my CV.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

// Placeholder prices in AED. Edit freely.
export const packages = [
  { name: "Starter", price: "199", note: "Get shortlisted", items: ["ATS-optimised CV", "Matching cover letter", "1 revision round", "PDF + Word files"] },
  { name: "Professional", price: "449", note: "Most chosen", featured: true, items: ["Everything in Starter", "LinkedIn profile rewrite", "Gulf-ready CV format", "2 revision rounds", "48-hour delivery"] },
  { name: "Premium", price: "1,299", note: "Be found, not just read", items: ["Everything in Professional", "AI portfolio website", "Custom domain setup", "Arabic CV version", "Interview prep notes"] },
];
