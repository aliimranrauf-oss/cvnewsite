// Service page copy. Each entry renders with components/ContentPage.js.
// Shape: { slug, path, name, summary, metaTitle, metaDesc, h1, intro, sections:[{h, p?, items?:[[title, text]]}], included:[], faqs:[[q,a]], related:[{href,label}], cta:{label,msg} }

import { prices, gbp } from "./site";
import { voicePlans, chatbotPlan, niches, ukFrom, voiceMeta, money } from "./voice";

const base = [
  {
    slug: "ats-cv-writing",
    path: "/services/ats-cv-writing",
    name: "CV writing",
    summary: "A clean, ATS-friendly CV written around the job you want, with a cover letter included.",
    metaTitle: "Professional CV Writing Service for UK Job Seekers",
    metaDesc: "Professional, ATS-friendly CV writing for UK job seekers. Written around your target role, with a cover letter included. PDF and Word files.",
    h1: "Professional CV writing for UK job seekers",
    intro: "We rewrite your CV so software can read it and a recruiter wants to keep reading. Every CV is built around the job you are targeting, not a generic template.",
    sections: [
      { h: "What you get", items: [
        ["A clean, single-column CV", "No tables, text boxes or graphics that confuse parsers. Standard headings so every detail lands in the right place."],
        ["Keywords from your target jobs", "We study the job ads you send and work the real terms into your profile, skills and experience, only where they are true for you."],
        ["Achievements, not duties", "Each role is rewritten around what changed because of your work, with numbers wherever you have them."],
        ["UK conventions", "Concise, two pages where possible, UK spelling, and no photo or personal details that UK employers do not expect."],
      ]},
      { h: "Who it suits", p: "Graduates starting out, professionals changing jobs or sectors, people returning after a break, and senior leaders aiming higher. If your CV is getting few replies, the format and the keywords are usually the first things to fix." },
      { h: "How it works", items: [
        ["Share your details", "Send your current CV, your target role and two or three job ads on WhatsApp or by email."],
        ["First draft", `Delivered within the time shown on your package.`],
        ["Revisions", "Ask for changes until it says what you want it to say."],
        ["Final files", "PDF for applying, Word for editing, and tips on where to apply."],
      ]},
    ],
    included: ["Cover letter included with CV packages", "PDF and Word files", "Revisions included"],
    faqs: [
      ["Do you write from scratch or edit my CV?", "Both. We start from your current CV and your target jobs, then rewrite what needs rewriting. Nothing is invented: if a detail is not in what you send us, we ask you."],
      ["Will you add a photo?", "In the UK a photo is not expected on a CV, so we leave it off unless your industry is an exception."],
      ["Is a cover letter included?", "Yes. CV and Complete packages include a cover letter and a thank-you note."],
    ],
    related: [{ href: "/prices", label: "See prices" }, { href: "/ats-checker", label: "Free ATS score checker" }, { href: "/services/linkedin-optimisation", label: "LinkedIn profile writing" }],
    cta: { label: "Order my CV", msg: "Hi, I want a professional CV." },
  },
  {
    slug: "linkedin-optimisation",
    path: "/services/linkedin-optimisation",
    name: "LinkedIn profile writing",
    summary: "Headline, About section and keywords so recruiters find you and your profile matches your CV.",
    metaTitle: "LinkedIn Profile Writing Service for UK Professionals",
    metaDesc: "LinkedIn headline, About section, skills and keywords rewritten so UK recruiters can find you. Matched to your CV and target roles.",
    h1: "LinkedIn profile writing that recruiters can find",
    intro: "Recruiters search LinkedIn by job title, skill and location before they ever open a CV. We rewrite your profile so it shows up for the searches that matter to you.",
    sections: [
      { h: "What we rewrite", items: [
        ["Headline", "More than your job title: the role you want and your strongest skills, in the space LinkedIn allows."],
        ["About section", "A short, direct summary that opens with what you do and who you do it for, then proves it."],
        ["Experience and skills", "Bullets aligned with your CV and skills ordered so the ones recruiters search for come first."],
        ["Profile settings", "Location, open-to-work visibility and Featured section set up to suit your search."],
      ]},
      { h: "Why match it to your CV", p: "Recruiters often check your LinkedIn after they read your CV. If the two tell different stories, trust drops. We write both from the same source so dates, titles and achievements agree." },
    ],
    included: ["Complete profile rewrite", "Delivered as text you paste into LinkedIn, with a short guide", "Amendments included"],
    faqs: [
      ["Do you need my LinkedIn password?", "No. We never ask for your password. We work from your current profile text and your CV, and you paste the new text in yourself."],
      ["Will this guarantee more recruiter messages?", "No one can promise that. A clearer profile with the right keywords makes you easier to find and easier to say yes to."],
    ],
    related: [{ href: "/prices", label: "See prices" }, { href: "/services/ats-cv-writing", label: "CV writing" }],
    cta: { label: "Improve my LinkedIn", msg: "Hi, I want my LinkedIn profile written." },
  },
  {
    slug: "academic-cv-writing",
    path: "/services/academic-cv-writing",
    name: "Academic CV writing",
    summary: "A structured academic CV for research, lecturing, fellowship and PhD applications.",
    metaTitle: "Academic CV Writing Service for Researchers and Lecturers",
    metaDesc: "Academic CV writing for PhD, postdoc, lecturer and research roles. Publications, teaching, grants and conferences set out clearly.",
    h1: "Academic CV writing for researchers and lecturers",
    intro: "An academic CV is longer and more structured than a standard CV. We organise your research, teaching and funding so a hiring panel can see your strengths quickly.",
    sections: [
      { h: "What we organise", items: [
        ["Education and research focus", "Your degrees, thesis or research areas and supervisors set out clearly at the top."],
        ["Publications and presentations", "Consistent formatting for papers, chapters, conference talks and posters, with the strongest first."],
        ["Teaching and supervision", "Modules taught, student numbers and any teaching qualifications."],
        ["Grants, awards and service", "Funding, prizes, reviewing and committee work, so your wider contribution is visible."],
      ]},
      { h: "Who it suits", p: "PhD students and graduates, postdoctoral researchers, lecturers and professors, and academics moving into industry who need a shorter, results-led CV instead." },
    ],
    included: ["Academic CV in PDF and Word", "Consistent referencing style for your field", "Amendments included"],
    faqs: [
      ["How long will my academic CV be?", "It depends on your career stage and the role. Early-career CVs are usually shorter. We aim for as long as needed and no longer."],
      ["Can you also write a version for industry jobs?", "Yes. If you are leaving academia we can write a short, results-led CV from the same facts."],
    ],
    related: [{ href: "/prices", label: "See prices" }, { href: "/services/ats-cv-writing", label: "CV writing" }],
    cta: { label: "Order my academic CV", msg: "Hi, I want an academic CV." },
  },
  {
    slug: "portfolio-website",
    path: "/services/portfolio-website",
    name: "Portfolio website",
    summary: "A personal website with your work, your story and your CV, built around the role you want.",
    metaTitle: "Personal Portfolio Website Design for Professionals",
    metaDesc: "A custom personal portfolio website with your work, your story and your CV. Designed and built by our team around the role you want.",
    h1: "A personal portfolio website, built around you",
    intro: "A one-page link you can put on your CV, LinkedIn and emails. It shows your work, tells your story and gives recruiters and clients an easy way to get in touch.",
    sections: [
      { h: "What is included", items: [
        ["A designed personal site", "Fast, mobile-friendly and written around the role you want."],
        ["Your story and your work", "Your background, projects and achievements set out clearly, in your own voice."],
        ["Your own domain", "Included up to £50 if available, set up with Cloudflare. If a domain costs more, you pay the difference."],
        ["Hosting, security and speed", "First year of hosting and SSL included, with SEO basics and a Lighthouse speed check."],
        ["An admin page", "Update your content yourself without calling a developer."],
        ["Your CV, one tap away", "Visitors can download your current CV and contact you from the site."],
      ]},
      { h: "Who benefits most", p: "Designers, developers, marketers, consultants, sales leaders and anyone whose work can be shown. If your best evidence does not fit on two pages, a portfolio site lets you show more." },
    ],
    included: ["Personal website with your own domain", "First year of hosting and SSL included", "Simple admin page to update your content"],
    faqs: [
      ["Is this just a website template?", "No. The content is written for the role you want and structured for how recruiters and clients read."],
      ["How much does it cost?", `${gbp(prices.portfolio)} including the first year of hosting, SSL, setup and a domain up to £50 if available. From year 2 it is ${gbp(prices.renewPortfolio)} a year. Adding a personal AI assistant makes it ${gbp(prices.portfolioAi)}.`],
      ["Can I add a personal assistant to my site?", "Yes. See our personal AI assistant service, which can be added to a portfolio site."],
    ],
    related: [{ href: "/prices", label: "See prices" }, { href: "/services/ai-chatbot", label: "Personal AI assistant" }, { href: "/services/ats-cv-writing", label: "CV writing" }],
    cta: { label: "Plan my portfolio", msg: "Hi, I want a personal portfolio website." },
  },
];


const coverLetter = {
  slug: "cover-letter-writing",
  path: "/services/cover-letter-writing",
  name: "Cover letter writing",
  summary: "A tailored cover letter that explains why you suit the role, written for each job you target.",
  metaTitle: "Professional Cover Letter Writing Service for UK Job Seekers",
  metaDesc: "Tailored cover letter writing for UK job seekers. Written around your target role and matched to your CV by a real person.",
  h1: "Cover letter writing that fits the job",
  intro: "A good cover letter answers one question: why you, for this role. We write it from your real experience and the job ad you send, so it reads as yours and matches your CV.",
  sections: [
    { h: "What you get", items: [
      ["Written for the job", "We work from the job ad and your background, so the letter speaks to what the employer asked for."],
      ["Matched to your CV", "Same facts, same tone and same keywords, so your application tells one clear story."],
      ["Clear and direct", "A short letter that opens with your strongest point and avoids filler and clichés."],
      ["UK conventions", "UK spelling, a suitable length and a professional structure recruiters expect."],
    ]},
    { h: "Included or on its own", p: "A cover letter, a thank-you note and an interview follow-up email come with our CV and Complete packages at no extra charge. If you only need a cover letter, message us and we will quote you in GBP." },
  ],
  included: ["Tailored to one target role", "Matched to your CV", "Amendments included"],
  faqs: [
    ["Is a cover letter included with my CV?", "Yes. CV and Complete packages include a cover letter and a thank-you note."],
    ["Can you write a letter for a specific job?", "Yes. Send us the job ad and your CV and we will write the letter around that role."],
    ["How much is a standalone cover letter?", "Message us with the role and we will quote you in GBP before we start."],
  ],
  related: [{ href: "/prices", label: "See prices" }, { href: "/services/ats-cv-writing", label: "CV writing" }, { href: "/services/linkedin-optimisation", label: "LinkedIn profile writing" }],
  cta: { label: "Order my cover letter", msg: "Hi, I want a cover letter written." },
};

const assistant = {
  slug: "ai-chatbot",
  path: "/services/ai-chatbot",
  name: "Personal AI assistant",
  summary: "A custom assistant for a personal or portfolio website that answers visitor questions about your work, built from information you approve.",
  metaTitle: "Personal AI Assistant and Chatbot Development",
  metaDesc: "A custom personal AI assistant for your website, built by our team from the information you approve. For professionals and small businesses.",
  h1: "A personal AI assistant for your website",
  intro: "Visitors ask, your assistant answers. We build a custom assistant for your website that responds to common questions about your experience, services and availability, using only the information you approve.",
  sections: [
    { h: "What we build", items: [
      ["Built from your information", "We set up the assistant from your CV, services and answers you approve, so it stays on topic."],
      ["Fits your website", "Added to your portfolio or business site and styled to match."],
      ["Clear hand-off", "Visitors can reach you directly by email or WhatsApp when they want a real conversation."],
      ["Set up by our team", "You tell us what it should cover. We build, test and hand it over."],
    ]},
    { h: "Who it suits", p: "Freelancers, consultants, job seekers with a portfolio site and small businesses that get the same questions again and again." },
  ],
  included: ["Custom setup by our team", "Trained on information you approve", "Added to your website"],
  faqs: [
    ["Can it say things I have not approved?", "We set it up to answer from the information you give us. Tell us what should be off limits and we build that in."],
    ["Do I need a portfolio website first?", "No, but it works best on one. We can build the site too."],
    ["How much does it cost?", `${gbp(prices.assistant)} when added to a portfolio website we build, or ${gbp(prices.portfolioAi)} together with the website. From year 2 it is ${gbp(prices.renewAssistant)} a year. For another website, message us for a quote. For a business, see our AI chatbot for business, from ${gbp(ukFrom.chatSetup)} setup and ${gbp(ukFrom.chatMonthly)} a month.`],
  ],
  related: [{ href: "/services/portfolio-website", label: "Portfolio website" }, { href: "/services/ai-chatbot-for-business", label: "AI chatbot for business" }, { href: "/prices", label: "See prices" }],
  cta: { label: "Plan my assistant", msg: "Hi, I want a personal AI assistant for my website." },
};

// Flagship product. Rendered by its own page (app/services/ai-chatbot-for-business/page.js) with a live demo,
// but the copy below also feeds the services list, the sitemap and the chatbot's knowledge.
const businessBot = {
  slug: "ai-chatbot-for-business",
  path: "/services/ai-chatbot-for-business",
  custom: true,
  name: "AI chatbot for business",
  summary: "A 24/7 AI chatbot for your business, with an admin dashboard to switch services on or off, edit prices and set opening hours live.",
  metaTitle: "AI Chatbot for Business: 24/7 Customer Replies and Live Admin Dashboard",
  metaDesc: `An AI chatbot for real estate, clinics, restaurants, salons and any business. Replies to customers 24/7 in your voice, with an admin dashboard to toggle services, edit prices and set timings live. From ${gbp(ukFrom.chatSetup)} setup and ${gbp(ukFrom.chatMonthly)} a month.`,
  h1: "An AI chatbot that works for your business, 24/7",
  intro: "Customers ask about prices, services and opening hours at all hours. Your chatbot answers every one of them instantly, in your business voice, and passes the serious enquiries to you. You stay in control from a simple admin dashboard.",
  sections: [
    { h: "What your chatbot does", items: [
      ["Replies 24/7", "Answers customer questions day and night, including when your team is closed or busy."],
      ["Speaks as your business", "We set up its name, tone and personality to match your brand, using only information you approve."],
      ["Captures leads", "Collects the customer's name, phone and email and sends the enquiry to you."],
      ["Hands over to your team", "Customers can move to WhatsApp or email whenever they want a real person."],
    ]},
    { h: "Your admin dashboard", items: [
      ["Switch services on or off", "Pause a service in one tap. The chatbot stops offering it straight away and tells customers it is unavailable."],
      ["Edit prices live", "Change a price in the dashboard and the chatbot quotes the new price immediately. No developer needed."],
      ["Set opening hours and timings", "Set your hours or choose open 24/7. The chatbot tells customers whether you are open and what happens next."],
      ["Change what it says", "Update the greeting and the information it uses whenever your business changes."],
    ]},
    { h: "Who it suits", p: "Real estate agencies, clinics and dental practices, restaurants and cafés, salons and spas, hotels, gyms, schools and training centres, shops and any business that answers the same customer questions every day." },
  ],
  included: [
    "Custom AI chatbot built around your business",
    "24/7 replies in your business persona",
    "Admin dashboard: services on or off, live price editing, opening hours",
    "Lead capture with WhatsApp and email hand-off",
    "Added to your website and styled to match",
    "Tested before handover, with a dashboard walkthrough",
    "Up to 2,000 chats a month included",
    "Persona and knowledge edits by call, WhatsApp or form",
  ],
  faqs: [
    ["How much does it cost?", `A one-time setup fee plus a monthly fee. In the UK it is ${gbp(ukFrom.chatSetup)} setup and ${gbp(ukFrom.chatMonthly)} a month, with up to ${chatbotPlan.chats.toLocaleString("en-GB")} chats a month included. Fixed prices in US dollars, Australian dollars, UAE dirhams and Saudi riyals are on the prices page. Take it with an AI receptionist and the setup fee is 20% off.`],
    ["Which businesses is it for?", "Any business that answers the same questions again and again: real estate, clinics, restaurants, salons, hotels, gyms, schools and shops, among others."],
    ["Can I change prices and services myself?", "Yes. In the admin dashboard you can switch services on or off and edit prices, and the chatbot uses the change immediately."],
    ["What happens when my business is closed?", "The chatbot still answers. You set your opening hours, and it tells customers whether you are open and takes their details so your team can follow up."],
    ["Will it make things up?", "We build it from the information you approve and set it to pass anything it does not know to your team. It should not invent prices or services."],
    ["Is the demo on this page the real thing?", "The demo is a simplified simulation that shows how the dashboard controls the chatbot. Your real chatbot uses AI, so it understands natural questions."],
    ["Can customers write in other languages?", "The chatbot usually replies in the language the customer writes in."],
  ],
  related: [{ href: "/prices", label: "See prices" }, { href: "/services/ai-receptionist", label: "AI receptionist" }, { href: "/services/ai-chatbot", label: "Personal AI assistant" }],
  cta: { label: "Get my business chatbot", msg: "Hi, I want an AI chatbot for my business." },
};

// AI Receptionist: a voice receptionist on the client's website. Rendered by app/services/ai-receptionist/page.js with a simulated demo.
// Prices come from lib/voice.js (one place), shown in local currency on the page.
const voiceAgent = {
  slug: "ai-receptionist",
  path: "/services/ai-receptionist",
  custom: true,
  name: "AI receptionist",
  summary: "A 24/7 AI receptionist on your website that talks to visitors in English or Arabic, answers their questions and sends you the lead. Setup fee plus a monthly plan.",
  metaTitle: "AI Receptionist for Your Business | 24/7 AI Voice Agent, English and Arabic",
  metaDesc: `An AI receptionist (AI voice agent) for your website. It talks to visitors 24/7 in English and Arabic, answers questions, takes bookings and messages and sends you the lead. Monthly plans from ${gbp(ukFrom.voiceMonthly)} plus setup. UK, USA, Australia, UAE and KSA.`,
  h1: "A 24/7 AI receptionist that talks to your website visitors",
  intro: "Every visitor who cannot get an answer leaves for the next business. Your AI receptionist greets every visitor on your website, day and night, by voice, in your business voice, in English or Arabic. It shares what you approve, takes their details and sends you the lead. You change what it says by calling, WhatsApping or messaging us.",
  sections: [
    { h: "What your AI receptionist does", items: [
      ["Greets every visitor, 24/7", "No waiting, no contact form to fill in. It answers when your team is busy, away or closed."],
      ["Speaks as your business", "We write its persona: name, tone, services, prices, hours, FAQs and rules, using only information you approve."],
      ["Speaks the visitor's language", `${voiceMeta.languages} are included. For another language, ask us first and we test the voice before we promise it.`],
      ["Captures the lead", "Takes name, number, the request and a short summary, and sends it to you by WhatsApp or email."],
    ]},
    { h: "You never touch the code", items: [
      ["We edit the persona for you", `Call us, WhatsApp us or use the form: new price, new hours, new service, new rule. We update it ${voiceMeta.edits}.`],
      ["Different answers open or closed", "Business plans and above use your opening hours so it can say 'we open at nine' or take a message."],
      ["Monthly report", "Conversations, leads and the questions it could not answer, so we can improve it every month."],
    ]},
    { h: "What it will not do", p: "It is an AI and says so. It lives on your website, so it does not answer a phone line, and it does not make outbound or cold calls. It does not take card numbers by voice; it says a secure payment link will be sent. It gives no medical, legal or financial advice, and it sends emergencies to local emergency services. Anything it is not sure about goes to your team." },
  ],
  included: [
    "Persona written and tested by us",
    "Talks to website visitors 24/7",
    "English and Arabic included",
    "Lead details sent to you instantly",
    "Persona edits by call, WhatsApp or form",
    "Setup fee plus a monthly plan with included voice minutes",
  ],
  faqs: [
    ["What is an AI receptionist?", "It is an AI voice agent that works as a receptionist on your website. A visitor clicks a button and talks to it, and it answers questions about your business, takes their details and sends you the lead, 24/7."],
    ["How much does it cost?", `A one-time setup fee plus a monthly plan with included voice minutes. In the UK: Starter ${money("uk", voicePlans[0].setup.uk)} setup and ${money("uk", voicePlans[0].monthly.uk)} a month, Business ${money("uk", voicePlans[1].setup.uk)} and ${money("uk", voicePlans[1].monthly.uk)} a month, Pro ${money("uk", voicePlans[2].setup.uk)} and ${money("uk", voicePlans[2].monthly.uk)} a month. Fixed prices for the USA, Australia, the UAE and Saudi Arabia are on this page and on the prices page.`],
    ["Does it answer my phone?", "No. It lives on your website, like a chatbot that talks. If you also want phone answering, ask us and we will quote it separately."],
    ["Which languages does it speak?", `${voiceMeta.languages}. If you need another language, message us first. We test the voice quality before we promise it, and we quote any extra cost.`],
    ["How do I change what it says?", `Call us, message us on WhatsApp or use the contact form. Tell us the change and our team updates the persona ${voiceMeta.edits}. Each plan includes a number of edits per month.`],
    ["How many conversations are included?", "About 75 a month on Starter, 200 on Business and 500 on Pro, based on an average of 2 minutes each. Extra minutes are billed at the per-minute price shown for your country, and we tell you if you are regularly going over."],
    ["How is it added to my website?", "We give you a small snippet or install it with you. It works on most websites, including WordPress, Wix, Shopify and custom sites. Visitors need a device with a microphone and have to allow it in the browser."],
    ["Is the demo on this page the real thing?", "No. The demo is a simulation that shows how the receptionist answers and how a persona edit changes it. Your real AI receptionist uses AI voice and understands natural speech."],
    ["Do I need to tell visitors it is an AI or that it may be recorded?", "The AI receptionist introduces itself as an AI. Recording and consent rules differ by country and the business is responsible for its own notices. We recommend a short 'this conversation may be recorded' line or switching recording off, and we can set either."],
    ["Can I cancel?", `Yes, with ${voiceMeta.notice} notice. Setup fees are not refundable once we have started the persona work, as explained in our refund policy.`],
  ],
  related: [{ href: "/prices", label: "See prices" }, { href: "/services/ai-chatbot-for-business", label: "AI chatbot for business" }, { href: "/ai-receptionist-real-estate", label: "AI receptionist for real estate" }],
  cta: { label: "Get my AI receptionist", msg: "Hi, I want an AI receptionist for my business website." },
};

const byslug = (k) => base.find((x) => x.slug === k);
export const services = [byslug("ats-cv-writing"), coverLetter, byslug("linkedin-optimisation"), byslug("portfolio-website"), voiceAgent, businessBot, assistant, byslug("academic-cv-writing")];

// allPages feeds the sitemap: services plus the industry landing pages.
export const allPages = [...services, ...niches];
