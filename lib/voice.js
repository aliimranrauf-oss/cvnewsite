// AI Receptionist (a voice receptionist on the client's website) and monthly AI Chatbot: prices, regions and niche pages.
// EDIT PRICES HERE ONLY. The services pages, prices page, FAQs, demo and the website chatbot all read from this file.
// This file must not import from ./site (site.js imports it).

// ---------- Regions and currencies ----------
// Fixed local prices (not live conversion). Round numbers on purpose.
export const REGIONS = {
  uk: { id: "uk", label: "United Kingdom", short: "UK", currency: "GBP", symbol: "£", locale: "en-GB", tax: "VAT if applicable", fx: 1 },
  us: { id: "us", label: "United States", short: "USA", currency: "USD", symbol: "$", locale: "en-US", tax: "sales tax if applicable", fx: 1.3 },
  au: { id: "au", label: "Australia", short: "Australia", currency: "AUD", symbol: "A$", locale: "en-AU", tax: "GST if applicable", fx: 2 },
  ae: { id: "ae", label: "United Arab Emirates", short: "UAE", currency: "AED", symbol: "AED ", locale: "en-AE", tax: "VAT if applicable", fx: 4.7 },
  sa: { id: "sa", label: "Saudi Arabia", short: "KSA", currency: "SAR", symbol: "SAR ", locale: "en-SA", tax: "VAT if applicable", fx: 4.8 },
};
export const REGION_IDS = Object.keys(REGIONS);
export const DEFAULT_REGION = "uk";

export const money = (region, n) => {
  const r = REGIONS[region] || REGIONS[DEFAULT_REGION];
  return `${r.symbol}${Number(n).toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
};

// Best guess of the visitor's region from the browser time zone (client side only). Falls back to the UK.
export function guessRegion() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const canada = ["Toronto", "Vancouver", "Montreal", "Edmonton", "Winnipeg", "Halifax", "Regina", "St_Johns"];
    if ((tz.startsWith("America/") && !canada.some((c) => tz.endsWith(c))) || tz === "Pacific/Honolulu") return "us";
    if (tz.startsWith("Australia/")) return "au";
    if (tz === "Asia/Dubai" || tz === "Asia/Muscat") return "ae";
    if (tz === "Asia/Riyadh") return "sa";
  } catch {}
  return DEFAULT_REGION;
}

// ---------- AI Receptionist plans (setup fee + monthly; talks to visitors on the client's website) ----------
// Price order in arrays: [uk, us, au, ae, sa]. Setup = one time. Monthly = per month.
const P = (uk, us, au, ae, sa) => ({ uk, us, au, ae, sa });

export const voiceMeta = {
  name: "AI Receptionist",
  short: "AI Receptionist",
  tagline: "A 24/7 AI receptionist on your website that talks to visitors, answers their questions and sends you the lead",
  languages: "English and Arabic",
  edits: "within 1 working day",
  notice: "30 days",
  prepayDiscount: 10, // % off if paid 12 months in advance (monthly fee only)
  unpaidPause: "7 days",
};

// "conversations" = about 2 minutes each, so a plan's voice minutes divided by 2 is a fair estimate.
export const voicePlans = [
  {
    id: "starter", name: "Starter", minutes: 150, convos: 75, sites: 1, edits: "2 persona edits a month",
    setup: P(300, 400, 550, 1000, 1000), monthly: P(80, 100, 150, 400, 400), extra: P(0.25, 0.35, 0.45, 1.5, 1.5),
    for: "Sole traders and small businesses that want to stop losing enquiries.",
    items: [
      "A voice receptionist on your website, 24/7",
      "Around 75 conversations a month (150 voice minutes)",
      "English and Arabic included",
      "Persona written and tested by us, in your business voice",
      "Visitor details and a summary sent to your email or WhatsApp",
      "2 persona edits a month, by call, WhatsApp or form",
    ],
  },
  {
    id: "business", name: "Business", minutes: 400, convos: 200, sites: 1, edits: "4 persona edits a month", popular: true,
    setup: P(500, 700, 1000, 1700, 1700), monthly: P(150, 200, 280, 700, 700), extra: P(0.25, 0.35, 0.45, 1.5, 1.5),
    for: "Clinics, agencies, salons and shops with steady daily enquiries.",
    items: [
      "Everything in Starter",
      "Around 200 conversations a month (400 voice minutes)",
      "Bookings, orders and messages captured and sent to you instantly",
      "Different answers when you are open and when you are closed",
      "Monthly report: conversations, leads and top questions",
      "4 persona edits a month",
    ],
  },
  {
    id: "pro", name: "Pro", minutes: 1000, convos: 500, sites: 3, edits: "unlimited reasonable persona edits",
    setup: P(800, 1100, 1600, 2900, 2900), monthly: P(300, 400, 550, 1300, 1300), extra: P(0.25, 0.35, 0.45, 1.5, 1.5),
    for: "Busy businesses with several websites or branches.",
    items: [
      "Everything in Business",
      "Around 500 conversations a month (1,000 voice minutes)",
      "Up to 3 websites or branches, each with its own greeting and information",
      "Priority support, same working day",
      "Monthly review of missed questions, with persona improvements",
      "Unlimited reasonable persona edits",
    ],
  },
];

// Add-on: extra website or branch
export const voiceAddons = [
  { id: "site", name: "Extra website or branch", setup: P(50, 75, 100, 200, 200), monthly: P(15, 25, 25, 70, 70) },
];

// ---------- AI Chatbot for Business: now setup + monthly, same style ----------
export const chatbotPlan = {
  id: "chatbot", name: "AI Chatbot for Business", chats: 2000,
  setup: P(500, 650, 1000, 2000, 2000), monthly: P(100, 130, 200, 450, 450),
  for: "Real estate, clinics, restaurants, salons, hotels, gyms, schools, shops and any business that gets the same questions every day.",
  items: [
    "Custom AI chatbot built around your business, services and brand voice",
    "Replies to your customers 24/7, even when you are closed",
    "Admin dashboard: switch services on or off, edit prices live, set opening hours",
    "Captures customer name, phone and email as leads",
    "WhatsApp and email hand-off to your team",
    "Added to your website and styled to match your brand",
    "Up to 2,000 chats a month included",
    "Persona and knowledge edits by call, WhatsApp or form",
  ],
};
export const bundle = { chatbotSetupDiscount: 20 }; // % off the chatbot setup fee when bought with any voice plan

// Helpers
export const planPrice = (plan, key, region) => plan[key][region] ?? plan[key][DEFAULT_REGION];
export const bundleSetup = (region) => Math.round((chatbotPlan.setup[region] * (100 - bundle.chatbotSetupDiscount)) / 100);
// UK headline numbers (used where only one currency is shown, such as meta descriptions)
export const ukFrom = { voiceMonthly: voicePlans[0].monthly.uk, voiceSetup: voicePlans[0].setup.uk, chatMonthly: chatbotPlan.monthly.uk, chatSetup: chatbotPlan.setup.uk };

// ---------- Niche landing pages ----------
// Rendered by components/NichePage.js through app/[slug]/page.js. Each page sells the AI receptionist AND the chatbot.
export const niches = [
  {
    slug: "ai-receptionist-real-estate",
    path: "/ai-receptionist-real-estate",
    demo: "property",
    name: "Real estate agents",
    metaTitle: "AI Receptionist for Real Estate Agents | 24/7 AI Voice Agent for Your Website",
    metaDesc: "An AI receptionist (AI voice agent) for estate agents and property managers. Talks to your website visitors 24/7, books viewings and valuations and captures buyer and landlord details. UK, USA, Australia, UAE and KSA.",
    h1: "An AI receptionist for real estate agencies that never misses a buyer",
    intro: "A buyer is browsing your listings at 10pm with a question. A landlord wants a valuation on a Sunday. If nobody answers, they open the next agency's website. Your AI receptionist talks to every visitor in your agency's voice, takes their details and sends you the lead.",
    pains: [
      ["Visitors outside office hours", "Property searches peak after work and at weekends, when your office is closed."],
      ["Your team is out at viewings", "Nobody is at the desk to answer a question while the buyer is still interested."],
      ["The same questions every day", "Fees, areas, availability, viewing times and valuation requests."],
    ],
    does: [
      ["Talks to every visitor, 24/7", "Greets visitors in your agency's name and handles the first conversation, by voice."],
      ["Books viewings and valuation requests", "Takes the property, the visitor's name, number and preferred time, then sends it to you."],
      ["Qualifies buyers, tenants and landlords", "Asks budget, area, bedrooms, move date or property to let, and passes the summary to the right person."],
      ["Shares your published fees and areas", "Only answers from the information you approve. Anything else goes to your team."],
    ],
    sample: [
      ["Visitor", "Is the two-bed on Park Road still available?"],
      ["Agent", "Welcome to Skyline Properties, I'm Alex, the AI receptionist. I'll take your details so an agent can confirm that property and book a viewing. May I have your name and number?"],
    ],
    notDo: "It does not give legal, mortgage or investment advice, and it does not agree prices or negotiate offers. It passes those to your team.",
    chatbotLine: "Add the website chatbot to answer the same questions in writing, with a dashboard where you switch listings or services on and off.",
    faqs: [
      ["Can the AI receptionist book viewings in my calendar?", "At launch it takes the viewing request and sends it to you straight away. Calendar booking can be added as a custom extension; ask us."],
      ["Will it work for lettings and sales?", "Yes. We write separate answers for buyers, sellers, landlords and tenants."],
      ["Can it speak Arabic for Gulf agencies?", "Yes. English and Arabic are included. We test the Arabic voice with you before go-live."],
    ],
  },
  {
    slug: "ai-receptionist-clinics-dentists",
    path: "/ai-receptionist-clinics-dentists",
    demo: "clinic",
    name: "Clinics and dentists",
    metaTitle: "AI Receptionist for Clinics and Dental Practices | 24/7 AI Voice Agent",
    metaDesc: "An AI receptionist (AI voice agent) for clinics, dentists and med spas. Talks to website visitors 24/7, shares your hours and prices, and takes appointment requests. Does not give medical advice. UK, USA, Australia, UAE and KSA.",
    h1: "An AI receptionist for clinics and dental practices",
    intro: "Every unanswered question on a clinic website can be a lost patient. Your AI receptionist talks to visitors when the front desk is busy or closed, explains your services, hours and prices, and takes appointment requests for your team to confirm.",
    pains: [
      ["Busy front desks", "Reception cannot answer website enquiries while checking patients in."],
      ["Out-of-hours visitors", "New patients browse in the evening and book with whoever replies first."],
      ["Repeat questions", "Prices, opening hours, insurance, parking and how to book."],
    ],
    does: [
      ["Talks to every visitor, 24/7", "Greets patients in your practice's name and handles the routine questions, by voice."],
      ["Takes appointment requests", "Collects name, number, treatment and preferred time, then sends them to your team to confirm."],
      ["Shares your services, prices and hours", "Only from the information you approve."],
      ["Directs urgent visitors safely", "Tells anyone with an emergency to contact local emergency services, and does not try to assess them."],
    ],
    sample: [
      ["Visitor", "How much is a check-up, and are you open on Saturday?"],
      ["Agent", "Welcome to CareFirst Clinic, I'm the AI receptionist. A general check-up is listed at the price on your approved list, and we are open Saturday from nine to one. Would you like me to take your details for an appointment request?"],
    ],
    notDo: "It never gives medical advice, diagnosis or triage. If a visitor describes an emergency, it tells them to contact their local emergency number. It does not take card numbers by voice.",
    chatbotLine: "Add the website chatbot for patients who prefer to type, with services and prices you can switch on or off yourself.",
    faqs: [
      ["Is it safe for a medical practice?", "It only shares information you approve, takes messages and appointment requests, and sends urgent visitors to emergency services. It gives no medical advice. You remain responsible for your own notices and patient-data rules."],
      ["Can it check my appointment system?", "Not at launch. It takes requests and sends them to you. Integrations are custom work."],
      ["What about patient privacy?", "Voice conversations are handled by our voice platform provider. We recommend a short notice that the conversation may be recorded, or switching recording off. See our Privacy Policy and ask us about your local rules. US clinics should speak to us before the AI receptionist handles patient health information, because healthcare privacy rules such as HIPAA may apply."],
    ],
  },
  {
    slug: "ai-receptionist-home-services",
    path: "/ai-receptionist-home-services",
    demo: "home",
    name: "Home services and trades",
    metaTitle: "AI Receptionist for Plumbers, Electricians, HVAC and Home Services | 24/7",
    metaDesc: "An AI receptionist (AI voice agent) for plumbers, electricians, HVAC, cleaners and solar installers. Talks to website visitors 24/7, takes the job details and sends them to you. UK, USA, Australia, UAE and KSA.",
    h1: "An AI receptionist for plumbers, electricians and home services",
    intro: "You cannot answer website enquiries from under a sink or up a ladder, and customers will not wait. Your AI receptionist talks to every visitor, takes the job details and sends them to you, so the next job does not go to a competitor.",
    pains: [
      ["Enquiries while you are on a job", "Most home-service enquiries arrive while you are working."],
      ["Emergency and out-of-hours visitors", "Burst pipes and power cuts do not wait for the morning."],
      ["Quote requests", "Customers want a callback with a price before they contact someone else."],
    ],
    does: [
      ["Talks to every visitor, 24/7", "Greets the visitor in your company name and asks what the problem is, by voice."],
      ["Takes job details", "Name, number, address or area, the problem and how urgent it is, sent to you instantly."],
      ["Shares your service area and call-out info", "Only the services, areas and hours you approve."],
      ["Flags urgent jobs", "Tells you straight away when a visitor says it is an emergency, using your rules."],
    ],
    sample: [
      ["Visitor", "My boiler has stopped and the house is freezing. Can someone come today?"],
      ["Agent", "I'm sorry to hear that. I'm the AI receptionist. I'll take your name, address and number and flag this as urgent so the team can contact you as soon as possible."],
    ],
    notDo: "It does not diagnose faults, give safety instructions for gas, electrical or structural problems, or promise arrival times. For danger to life it tells visitors to contact the emergency services.",
    chatbotLine: "Add the website chatbot for quote requests and photos-to-follow, so enquiries are captured even from visitors who prefer to type.",
    faqs: [
      ["Can it say what time I will arrive?", "Only if you give it a rule, such as 'we reply within the hour'. It does not promise times it cannot keep."],
      ["Does it work for solar and battery installers?", "Yes. We write answers for surveys, quotes and installation questions from your information."],
      ["Can I get alerts on my phone?", "Yes. Each conversation summary and job request is sent to you by WhatsApp or email."],
    ],
  },
  {
    slug: "ai-receptionist-salons-restaurants",
    path: "/ai-receptionist-salons-restaurants",
    demo: "salon",
    name: "Salons, spas and restaurants",
    metaTitle: "AI Receptionist for Salons, Spas and Restaurants | Bookings 24/7",
    metaDesc: "An AI receptionist (AI voice agent) for salons, barbers, spas and restaurants. Talks to website visitors 24/7, shares hours, menus and prices, and takes booking requests. English and Arabic. UK, USA, Australia, UAE and KSA.",
    h1: "An AI receptionist for salons, spas and restaurants",
    intro: "Your hands are full: mid-haircut, mid-service, mid-rush. Meanwhile visitors are on your website asking about prices, hours and availability. Your AI receptionist answers every time, shares your hours and prices, and takes booking requests for your team to confirm.",
    pains: [
      ["Busy during service", "You cannot stop a treatment or a lunch rush to answer a website enquiry."],
      ["After-hours booking requests", "Customers decide to book in the evening, when you are closed."],
      ["Repeat questions", "Opening hours, menu and price questions, parking and dress code."],
    ],
    does: [
      ["Talks to every visitor, 24/7", "Greets visitors in your business name, in English or Arabic, by voice."],
      ["Takes booking requests", "Name, number, party size or treatment, and preferred time, sent to your team to confirm."],
      ["Shares hours, menu and prices", "Only what you approve, and different answers when you are open or closed."],
      ["Handles groups and special requests", "Takes the note and passes it on instead of guessing."],
    ],
    sample: [
      ["Visitor", "Do you have a table for four tonight, and do you serve halal?"],
      ["Agent", "Welcome to Olive & Ember, I'm Sam, the AI receptionist. I can take a booking request for four tonight, and our team will confirm. What name and number should I use?"],
    ],
    notDo: "It does not confirm bookings on its own at launch, take card details by voice, or give allergy or dietary guarantees. It passes those to your team.",
    chatbotLine: "Add the website chatbot with a dashboard where you switch menu items or services on and off and change prices live.",
    faqs: [
      ["Can it confirm a booking by itself?", "At launch it takes the request and your team confirms. Direct calendar or table-system booking can be added as custom work."],
      ["Can it take deposits?", "It never takes card numbers by voice. It can tell the visitor that you will send a secure payment link."],
      ["Does it speak Arabic?", "Yes, English and Arabic are included, and we test the Arabic voice with you before go-live."],
    ],
  },
];

// ---------- Text for the website chatbot's knowledge (built from the data above) ----------
const planLine = (p) => {
  const rows = REGION_IDS.map((r) => `${REGIONS[r].short}: setup ${money(r, p.setup[r])}, ${money(r, p.monthly[r])} a month`).join("; ");
  return `  - ${p.name}: ${p.minutes} voice minutes a month (about ${p.convos} conversations of 2 minutes), ${p.sites} website${p.sites > 1 ? "s or branches" : ""}. ${p.for} Includes: ${p.items.join("; ")}. Prices (setup is one time): ${rows}.`;
};

export function voiceKnowledge() {
  const extra = REGION_IDS.map((r) => `${REGIONS[r].short} ${money(r, voicePlans[0].extra[r])}`).join(", ");
  const site = voiceAddons[0];
  const siteRows = REGION_IDS.map((r) => `${REGIONS[r].short} ${money(r, site.setup[r])} setup + ${money(r, site.monthly[r])} a month`).join("; ");
  const chat = REGION_IDS.map((r) => `${REGIONS[r].short}: setup ${money(r, chatbotPlan.setup[r])}, ${money(r, chatbotPlan.monthly[r])} a month (bundle setup ${money(r, bundleSetup(r))})`).join("; ");
  return [
    `AI RECEPTIONIST (also called an AI voice agent or AI virtual receptionist; page /services/ai-receptionist, plans and a simulated demo)`,
    `What it is: an AI receptionist that lives on a business's WEBSITE. Visitors click a button and talk to it by voice, 24/7, like talking to a receptionist. It uses a persona we write from the information the business gives us (services, prices, hours, FAQs, rules) and replies in the visitor's language. English and Arabic are included. Any other language is quoted after a voice test, so ask the team first. It is on the website, not a phone number. Answering real phone calls is not part of the plans now; if a client wants it, the team quotes it separately.`,
    `Billing: a one-time setup fee plus a monthly fee, with a voice-minute allowance (a conversation is about 2 minutes). Extra minutes per minute: ${extra}. Pay 12 months in advance and take ${voiceMeta.prepayDiscount}% off the monthly fee. Cancel with ${voiceMeta.notice} notice. The AI receptionist is paused if an invoice is ${voiceMeta.unpaidPause} overdue. Prices exclude VAT, GST or sales tax where it applies. Prices are fixed in each local currency.`,
    `Persona edits: the client can change what the AI receptionist says at any time by phone call, WhatsApp or the contact form. Our team makes the edit ${voiceMeta.edits}. Each plan includes a number of edits per month.`,
    `Plans:\n${voicePlans.map(planLine).join("\n")}`,
    `Add-on, ${site.name}: ${siteRows}.`,
    `Not offered now: outbound or cold calling. The AI receptionist does not take card numbers by voice (it says a secure payment link will be sent), gives no medical, legal or financial advice, and sends emergencies to local emergency services. It says it is an AI.`,
    `How it is added: we install a small voice button on the client's website (we give the client the steps or do it with them). Visitors need a device with a microphone and have to allow it in the browser.`,
    `Recording and privacy: the client is responsible for notices and consent rules in their country. We recommend a short 'this conversation may be recorded' notice or no recording.`,
    `Live voice launch: our voice platform is being connected. The simulated demo on /services/ai-receptionist shows how a conversation goes. Tell interested visitors the team will confirm launch details for their country.`,
    `AI CHATBOT FOR BUSINESS (monthly): ${chat}. Includes ${chatbotPlan.chats.toLocaleString("en-GB")} chats a month and the admin dashboard. Bundle: take any AI Receptionist plan and the chatbot setup fee is ${bundle.chatbotSetupDiscount}% off.`,
    `INDUSTRY PAGES\n${niches.map((n) => `- ${n.name}: ${n.path}. ${n.intro} It will not: ${n.notDo}`).join("\n")}`,
    `MARKET CONTEXT (only if asked): a full-time receptionist costs far more per month than any plan above and works set hours. The AI receptionist covers evenings, weekends and busy moments. Do not quote competitor prices.`,
    `ORDERING: message us on WhatsApp or use the contact form with the business name, country, website, type of business, services, prices, hours and the 15 questions customers ask most. We send a payment link for setup, write and test the persona with the client, then go live. Free demo: we can build a sample AI receptionist from a business's public website information.`,
  ].join("\n\n");
}
