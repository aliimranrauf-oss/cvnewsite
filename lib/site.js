// Change brand details here. Everything on the page reads from this file.
export const site = {
  name: "Oxford Resume",
  whatsapp: "447456063784", // WhatsApp number, country code, no + or spaces
  phoneDisplay: "+44 7456 063784", // shown on the Contact page
  email: "support@oxfordresume.com",
  domain: "oxfordresume.com",
  tagline: "Professional CVs, cover letters and LinkedIn profiles for UK job seekers",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://oxfordresume.com", // set NEXT_PUBLIC_SITE_URL on Vercel
  legalName: "Oxford Resume",
  governingLaw: "the laws of England and Wales", // TODO: confirm with your lawyer or accountant
  booking: "", // TODO: your Cal.com link, e.g. "https://cal.com/yourname/cv-call". Leave empty to hide the booking button.
  founder: {
    name: "Grace Michell",
    role: "CV and LinkedIn writer",
    bio: "Grace works one to one with every client, from the first message on WhatsApp to the final files. She writes for people applying to UK employers, and checks each CV against the real job ads you send.", // TODO: edit to your own words and real background
  },
  turnaround: "48 hours", // TODO: confirm the delivery time you can really keep. Used in the copy.
  legalUpdated: "29 November 2026",
};

export const gbp = (n) => `£${Number(n).toLocaleString("en-GB")}`;
export const wa = (msg = "Hi, I want to improve my CV.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

// Price list in GBP. The tier structure follows the common market layout (Entry / Professional /
// Senior / Executive). TODO: set your own prices, they are placeholders. Edit freely.
const cvItems = ["Professional CV", "Cover letter included", "Thank-you note", "Interview follow-up email"];
const liItems = ["Complete LinkedIn profile rewrite", "Headline, About section and skills", "Keyword optimisation", "Amendments included"];
const allItems = ["Professional CV", "LinkedIn optimisation", "Cover letter included", "Thank-you note"];
const forLevel = {
  Entry: "Graduates, career starters and anyone returning to work.",
  Professional: "Up to 5 years of experience and ready for the next step.",
  Senior: "5 to 10 years of experience: specialists and team leads.",
  Executive: "10+ years of experience: directors and senior leaders.",
};
const lv = (prices, items) => Object.keys(forLevel).map((level, i) => ({ level, price: prices[i], for: forLevel[level], items }));

export const packageGroups = [
  { id: "cv", name: "CV & Cover Letter", blurb: "A CV written around the job you want, with the letters that go with it.", levels: lv([150, 200, 250, 300], cvItems) },
  { id: "linkedin", name: "LinkedIn", blurb: "A profile that recruiters can find and that matches your CV.", levels: lv([100, 150, 200, 250], liItems) },
  { id: "complete", name: "Complete", blurb: "CV, cover letter and LinkedIn together, written in one voice.", levels: lv([200, 300, 400, 500], allItems) },
  {
    id: "bio", name: "Biography", blurb: "A professional biography for your website, speaker page or company profile.",
    levels: [
      { level: "Senior", price: 200, for: "5 to 10 years of experience: managers, consultants and specialists.", items: ["Professional biography", "Written from your facts", "Amendments included"] },
      { level: "Executive", price: 250, for: "10+ years of experience: directors, founders and senior leaders.", items: ["Professional biography", "Written from your facts", "Amendments included"] },
    ],
  },
];

// Image slots. Leave "" to show the built-in placeholder artwork.
// Use a file in /public (e.g. "/images/hero.webp") or a full Supabase Storage URL.
export const images = {
  hero: "",     // portrait of a person, transparent PNG/WebP cut-out, 1200 x 1500 px (4:5)
  showcase: "", // composed CV + portfolio + LinkedIn mockup, transparent PNG/WebP, 1600 x 1100 px (16:11)
};
