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
// ---- Single source of truth for the prices that are quoted in text (FAQs, chatbot, service pages). ----
// All earlier prices were doubled. The business chatbot is the new flagship product.
export const prices = {
  portfolio: 698, portfolioAi: 998, assistant: 398,
  renewPortfolio: 178, renewBoth: 278, renewAssistant: 138,
  business: 1599, // AI chatbot for business (change here and everything updates, including the chatbot's knowledge)
};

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
  { id: "cv", name: "CV & Cover Letter", blurb: "A CV written around the job you want, with the letters that go with it.", levels: lv([300, 400, 500, 600], cvItems) },
  { id: "linkedin", name: "LinkedIn", blurb: "A profile that recruiters can find and that matches your CV.", levels: lv([200, 300, 400, 500], liItems) },
  { id: "complete", name: "Complete", blurb: "CV, cover letter and LinkedIn together, written in one voice.", levels: lv([400, 600, 800, 1000], allItems) },
  {
    id: "bio", name: "Biography", blurb: "A professional biography for your website, speaker page or company profile.",
    levels: [
      { level: "Senior", price: 400, for: "5 to 10 years of experience: managers, consultants and specialists.", items: ["Professional biography", "Written from your facts", "Amendments included"] },
      { level: "Executive", price: 500, for: "10+ years of experience: directors, founders and senior leaders.", items: ["Professional biography", "Written from your facts", "Amendments included"] },
    ],
  },
  {
    id: "portfolio", name: "Portfolio Website", blurb: "A personal website on your own domain, with hosting, security and a simple admin page. One price for the first year.",
    levels: [
      { title: "Portfolio Website", level: "Portfolio Website", price: prices.portfolio, for: "For professionals, freelancers and job seekers who want one place to show their work.", items: [
        "Custom-designed personal website",
        "First year of hosting and SSL included",
        "Domain included up to £50 (if available; you pay any difference)",
        "Domain and Cloudflare setup done for you",
        "SEO basics and speed checked with Lighthouse",
        "Simple admin page to update your content",
        "Amendments included",
        `From year 2: ${gbp(prices.renewPortfolio)} a year to keep it live`,
      ] },
      { title: "Portfolio + AI Assistant", level: "Portfolio + AI Assistant", price: prices.portfolioAi, for: "Everything in the Portfolio Website, plus an assistant that answers visitor questions.", items: [
        "Everything in the Portfolio Website",
        "Personal AI assistant added to your site",
        "Built from information you approve",
        "Up to 500 chats a month included",
        `From year 2: ${gbp(prices.renewBoth)} a year for both`,
      ] },
    ],
  },
  {
    id: "business", name: "Business AI Chatbot", blurb: "An AI chatbot that answers your customers 24/7 in your business voice, with an admin dashboard where you switch services on or off, change prices and set opening hours live.",
    levels: [
      { title: "AI Chatbot for Business", level: "AI Chatbot for Business", price: prices.business, for: "For real estate agencies, clinics, restaurants, salons, hotels, gyms, schools, shops and any business that gets the same customer questions every day.", items: [
        "Custom AI chatbot built around your business, services and brand voice",
        "Replies to your customers 24/7, even when you are closed",
        "Admin dashboard: switch services on or off in one tap",
        "Edit prices live, and the chatbot quotes the new price straight away",
        "Set your opening hours and timings from the dashboard",
        "Captures customer name, phone and email as leads",
        "WhatsApp and email hand-off to your team",
        "Added to your website and styled to match your brand",
        "Tested before handover, with a walkthrough of the dashboard",
        "Up to 2,000 chats a month included",
      ] },
    ],
  },
  {
    id: "assistant", name: "AI Assistant", blurb: "A personal assistant for your portfolio website that answers common questions, built from information you approve.",
    levels: [
      { title: "Personal AI Assistant", level: "Personal AI Assistant", price: prices.assistant, for: "Added to a portfolio website built by us. For another website, message us for a quote.", items: [
        "Built from your CV and information you approve",
        "Styled to match your website",
        "Up to 500 chats a month included",
        "Tested before handover",
        `From year 2: ${gbp(prices.renewAssistant)} a year to keep it running`,
      ] },
    ],
  },
];

