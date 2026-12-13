// AI Call Agent (voice receptionist) and monthly AI Chatbot: prices, regions and niche pages.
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

// ---------- AI Call Agent plans (setup fee + monthly, inbound calls only) ----------
// Price order in arrays: [uk, us, au, ae, sa]. Setup = one time. Monthly = per month.
const P = (uk, us, au, ae, sa) => ({ uk, us, au, ae, sa });

export const voiceMeta = {
  name: "AI Call Agent & Voice Receptionist",
  short: "AI Call Agent",
  languages: "English and Arabic",
  edits: "within 1 working day",
  notice: "30 days",
  prepayDiscount: 10, // % off if paid 12 months in advance (monthly fee only)
  unpaidPause: "7 days",
};

export const voicePlans = [
  {
    id: "starter", name: "Starter", minutes: 150, lines: 1, edits: "2 persona edits a month",
    setup: P(300, 400, 550, 1000, 1000), monthly: P(80, 100, 150, 400, 400), extra: P(0.25, 0.35, 0.45, 1.5, 1.5),
    for: "Sole traders and small teams that miss calls while they work.",
    items: [
      "AI answers your inbound calls 24/7",
      "Persona written by us from your information",
      "English and Arabic included",
      "150 call minutes a month",
      "1 phone number or call-forwarding setup",
      "Caller details and a summary sent to you by email or WhatsApp",
      "2 persona edits a month, by call, WhatsApp or form",
    ],
  },
  {
    id: "business", name: "Business", minutes: 400, lines: 1, edits: "4 persona edits a month", popular: true,
    setup: P(500, 700, 1000, 1700, 1700), monthly: P(150, 200, 280, 700, 700), extra: P(0.25, 0.35, 0.45, 1.5, 1.5),
    for: "Clinics, agencies and shops with steady daily calls.",
    items: [
      "Everything in Starter",
      "400 call minutes a month",
      "Bookings, orders and messages captured and sent to you instantly",
      "Opening-hours rules: different answers when you are open or closed",
      "Monthly report: calls, leads, top questions",
      "4 persona edits a month, by call, WhatsApp or form",
    ],
  },
  {
    id: "pro", name: "Pro", minutes: 1000, lines: 3, edits: "unlimited reasonable persona edits",
    setup: P(800, 1100, 1600, 2900, 2900), monthly: P(300, 400, 550, 1300, 1300), extra: P(0.25, 0.35, 0.45, 1.5, 1.5),
    for: "Busy practices and multi-branch businesses.",
    items: [
      "Everything in Business",
      "1,000 call minutes a month",
      "Up to 3 phone lines or branches",
      "Priority support, same working day",
      "Monthly review of missed questions, with persona improvements",
      "Unlimited reasonable persona edits",
    ],
  },
];

// Add-on: extra phone line or branch
export const voiceAddons = [
  { id: "line", name: "Extra phone line or branch", setup: P(50, 75, 100, 200, 200), monthly: P(15, 25, 25, 70, 70) },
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
// Rendered by components/NichePage.js through app/[slug]/page.js. Each page sells the voice agent AND the chatbot.
export const niches = [
  {
    slug: "ai-receptionist-real-estate",
    path: "/ai-receptionist-real-estate",
    demo: "property",
    name: "Real estate agents",
    metaTitle: "AI Receptionist and Chatbot for Real Estate Agents | 24/7 Call Answering",
    metaDesc: "An AI call agent and website chatbot for estate agents and property managers. Answers calls 24/7, books viewings and valuations, captures buyer and landlord details. UK, USA, Australia, UAE and KSA.",
    h1: "An AI receptionist for real estate agencies that never misses a buyer",
    intro: "A buyer rings while you are at a viewing. A landlord calls on a Sunday. If nobody answers, they ring the next agent. Your AI call agent answers every call in your agency's voice, takes the details and sends you the lead.",
    pains: [
      ["Calls during viewings", "Your team is out of the office exactly when buyers and tenants ring."],
      ["Evening and weekend enquiries", "Property searches peak after work and at weekends, when the office is shut."],
      ["The same questions every day", "Fees, areas, availability, viewing times and valuation requests."],
    ],
    does: [
      ["Answers every call, 24/7", "Greets callers in your agency's name and handles the first conversation."],
      ["Books viewings and valuation requests", "Takes the property, the caller's name, number and preferred time, then sends it to you."],
      ["Qualifies buyers, tenants and landlords", "Asks budget, area, bedrooms, move date or property to let, and passes the summary to the right person."],
      ["Shares your published fees and areas", "Only answers from the information you approve. Anything else goes to your team."],
    ],
    sample: [
      ["Caller", "Hi, is the two-bed on Park Road still available?"],
      ["Agent", "Thanks for calling Skyline Properties, I'm Alex, the AI assistant. I'll take your details so the agent can confirm that property and book a viewing. May I have your name and number?"],
    ],
    notDo: "It does not give legal, mortgage or investment advice, and it does not agree prices or negotiate offers. It passes those to your team.",
    chatbotLine: "Add the website chatbot to answer the same questions in writing, with a dashboard where you switch listings or services on and off.",
    faqs: [
      ["Can the AI book viewings in my calendar?", "At launch it takes the viewing request and sends it to you straight away. Calendar booking can be added as a custom extension; ask us."],
      ["Will it work for lettings and sales?", "Yes. We write separate answers for buyers, sellers, landlords and tenants."],
      ["Can it answer in Arabic for Gulf agencies?", "Yes. English and Arabic are included. We test the Arabic voice with you before go-live."],
    ],
  },
  {
    slug: "ai-receptionist-clinics-dentists",
    path: "/ai-receptionist-clinics-dentists",
    demo: "clinic",
    name: "Clinics and dentists",
    metaTitle: "AI Receptionist and Chatbot for Clinics and Dental Practices | 24/7",
    metaDesc: "An AI call agent for clinics, dentists and med spas. Answers calls 24/7, shares your hours and prices, takes appointment requests and messages. Does not give medical advice. UK, USA, Australia, UAE and KSA.",
    h1: "An AI receptionist for clinics and dental practices",
    intro: "Every missed call at a clinic can be a lost patient. Your AI call agent answers when the front desk is busy or closed, explains your services and opening hours, and takes appointment requests for your team to confirm.",
    pains: [
      ["Busy front desks", "Reception cannot answer the phone while checking patients in."],
      ["Out-of-hours calls", "New patients ring in the evening and book with whoever answers first."],
      ["Repeat questions", "Prices, opening hours, insurance, parking and how to book."],
    ],
    does: [
      ["Answers every call, 24/7", "Greets patients in your practice's name and handles the routine questions."],
      ["Takes appointment requests", "Collects name, number, treatment and preferred time, then sends them to your team to confirm."],
      ["Shares your services, prices and hours", "Only from the information you approve."],
      ["Directs urgent callers safely", "Tells callers with an emergency to contact local emergency services, and does not try to assess them."],
    ],
    sample: [
      ["Caller", "How much is a check-up, and are you open on Saturday?"],
      ["Agent", "I'm the AI assistant for CareFirst Clinic. A general check-up is listed at the price on your approved list, and we are open Saturday from nine to one. Would you like me to take your details for an appointment request?"],
    ],
    notDo: "It never gives medical advice, diagnosis or triage. If a caller describes an emergency, it tells them to call their local emergency number. It does not take card numbers by voice.",
    chatbotLine: "Add the website chatbot for patients who prefer to type, with services and prices you can switch on or off yourself.",
    faqs: [
      ["Is it safe for a medical practice?", "It only shares information you approve, takes messages and appointment requests, and sends urgent callers to emergency services. It gives no medical advice. You remain responsible for your own notices and patient-data rules."],
      ["Can it check my appointment system?", "Not at launch. It takes requests and sends them to you. Integrations are custom work."],
      ["What about patient privacy?", "Call data is handled by our voice platform provider. We recommend a call notice such as 'this call may be recorded'. See our Privacy Policy and ask us about your local rules. US clinics should speak to us before the agent handles patient health information, because healthcare privacy rules such as HIPAA may apply."],
    ],
  },
  {
    slug: "ai-receptionist-home-services",
    path: "/ai-receptionist-home-services",
    demo: "home",
    name: "Home services and trades",
    metaTitle: "AI Receptionist for Plumbers, Electricians, HVAC and Home Services | 24/7",
    metaDesc: "An AI call agent for plumbers, electricians, HVAC, cleaners and solar installers. Answers every call while you are on the job, takes the job details and sends them to you. UK, USA, Australia, UAE and KSA.",
    h1: "An AI receptionist for plumbers, electricians and home services",
    intro: "You cannot answer the phone from under a sink or up a ladder. Customers will not wait. Your AI call agent picks up, takes the job details and sends them to you, so the next job does not go to a competitor.",
    pains: [
      ["Calls while you are on a job", "Most home-service calls are missed during work hours."],
      ["Emergency and out-of-hours calls", "Burst pipes and power cuts do not wait for the morning."],
      ["Quote requests", "Customers want a callback with a price before they ring someone else."],
    ],
    does: [
      ["Answers every call, 24/7", "Greets the caller in your company name and asks what the problem is."],
      ["Takes job details", "Name, number, address or area, the problem and how urgent it is, sent to you instantly."],
      ["Shares your service area and call-out info", "Only the services, areas and hours you approve."],
      ["Flags urgent jobs", "Tells you straight away when a caller says it is an emergency, using your rules."],
    ],
    sample: [
      ["Caller", "My boiler has stopped and the house is freezing. Can someone come today?"],
      ["Agent", "I'm sorry to hear that. I'm the AI assistant for the team. I'll take your name, address and number and flag this as urgent so they can call you back as soon as possible."],
    ],
    notDo: "It does not diagnose faults, give safety instructions for gas, electrical or structural problems, or promise arrival times. For danger to life it tells callers to contact the emergency services.",
    chatbotLine: "Add the website chatbot for quote requests and photos-to-follow, so enquiries are captured even from visitors who do not want to call.",
    faqs: [
      ["Can it say what time I will arrive?", "Only if you give it a rule, such as 'we call back within the hour'. It does not promise times it cannot keep."],
      ["Does it work for solar and battery installers?", "Yes. We write answers for surveys, quotes and installation questions from your information."],
      ["Can I get alerts on my phone?", "Yes. Each call summary and job request is sent to you by WhatsApp or email."],
    ],
  },
  {
    slug: "ai-receptionist-salons-restaurants",
    path: "/ai-receptionist-salons-restaurants",
    demo: "salon",
    name: "Salons, spas and restaurants",
    metaTitle: "AI Receptionist for Salons, Spas and Restaurants | Bookings 24/7",
    metaDesc: "An AI call agent for salons, barbers, spas and restaurants. Answers calls 24/7, shares hours, menus and prices, and takes booking requests. English and Arabic. UK, USA, Australia, UAE and KSA.",
    h1: "An AI receptionist for salons, spas and restaurants",
    intro: "The phone rings when your hands are full: mid-haircut, mid-service, mid-rush. Your AI call agent answers every time, shares your hours and prices, and takes booking requests for your team to confirm.",
    pains: [
      ["Phones ringing mid-service", "You cannot stop a treatment or a lunch rush to answer."],
      ["After-hours booking requests", "Customers decide to book in the evening, when you are closed."],
      ["Repeat questions", "Opening hours, menu and price questions, parking and dress code."],
    ],
    does: [
      ["Answers every call, 24/7", "Greets callers in your business name, in English or Arabic."],
      ["Takes booking requests", "Name, number, party size or treatment, and preferred time, sent to your team to confirm."],
      ["Shares hours, menu and prices", "Only what you approve, and different answers when you are open or closed."],
      ["Handles groups and special requests", "Takes the note and passes it on instead of guessing."],
    ],
    sample: [
      ["Caller", "Do you have a table for four tonight, and do you serve halal?"],
      ["Agent", "Thanks for calling Olive & Ember, I'm Sam, the AI assistant. I can take a booking request for four tonight, and our team will confirm. What name and number should I use?"],
    ],
    notDo: "It does not confirm bookings on its own at launch, take card details by voice, or give allergy or dietary guarantees. It passes those to your team.",
    chatbotLine: "Add the website chatbot with a dashboard where you switch menu items or services on and off and change prices live.",
    faqs: [
      ["Can it confirm a booking by itself?", "At launch it takes the request and your team confirms. Direct calendar or table-system booking can be added as custom work."],
      ["Can it take deposits?", "It never takes card numbers by voice. It can tell the caller that you will send a secure payment link."],
      ["Does it speak Arabic?", "Yes, English and Arabic are included, and we test the Arabic voice with you before go-live."],
    ],
  },
];

// ---------- Text for the website chatbot's knowledge (built from the data above) ----------
const planLine = (p) => {
  const rows = REGION_IDS.map((r) => `${REGIONS[r].short}: setup ${money(r, p.setup[r])}, ${money(r, p.monthly[r])} a month`).join("; ");
  return `  - ${p.name}: ${p.minutes} minutes a month, ${p.lines} phone line${p.lines > 1 ? "s" : ""}. ${p.for} Includes: ${p.items.join("; ")}. Prices (setup is one time): ${rows}.`;
};

export function voiceKnowledge() {
  const extra = REGION_IDS.map((r) => `${REGIONS[r].short} ${money(r, voicePlans[0].extra[r])}`).join(", ");
  const line = voiceAddons[0];
  const lineRows = REGION_IDS.map((r) => `${REGIONS[r].short} ${money(r, line.setup[r])} setup + ${money(r, line.monthly[r])} a month`).join("; ");
  const chat = REGION_IDS.map((r) => `${REGIONS[r].short}: setup ${money(r, chatbotPlan.setup[r])}, ${money(r, chatbotPlan.monthly[r])} a month (bundle setup ${money(r, bundleSetup(r))})`).join("; ");
  return [
    `AI CALL AGENT & VOICE RECEPTIONIST (page /services/ai-call-agent, plans and a simulated demo)`,
    `What it is: an AI voice agent that answers a business's INBOUND calls 24/7 using a persona we write from the information the business gives us (services, prices, hours, FAQs, rules). It replies in the caller's language. English and Arabic are included. Any other language is quoted after a voice test, so ask the team first.`,
    `Billing: a one-time setup fee plus a monthly fee, with a call-minute allowance. Extra minutes per minute: ${extra}. Pay 12 months in advance and take ${voiceMeta.prepayDiscount}% off the monthly fee. Cancel with ${voiceMeta.notice} notice. The agent is paused if an invoice is ${voiceMeta.unpaidPause} overdue. Prices exclude VAT, GST or sales tax where it applies. Prices are fixed in each local currency.`,
    `Persona edits: the client can change what the agent says at any time by phone call, WhatsApp or the contact form. Our team makes the edit ${voiceMeta.edits}. Each plan includes a number of edits per month.`,
    `Plans:\n${voicePlans.map(planLine).join("\n")}`,
    `Add-on, ${line.name}: ${lineRows}.`,
    `Not offered now: outbound or cold calling. Inbound only. The agent does not take card numbers by voice (it says a secure payment link will be sent), gives no medical, legal or financial advice, and sends emergency callers to local emergency services. It says it is an AI.`,
    `Phone numbers: a local number is included where one is available in the client's country. Where it is not, we set up call-forwarding from the client's existing number. The team confirms what is possible for the client's country.`,
    `Call recording and privacy: the client is responsible for call notices and consent rules in their country. We recommend a short 'this call may be recorded' notice or no recording.`,
    `Live voice launch: our voice platform is being connected. The simulated demo on /services/ai-call-agent shows how a call goes. Tell interested visitors the team will confirm launch dates for their country.`,
    `AI CHATBOT FOR BUSINESS (monthly): ${chat}. Includes ${chatbotPlan.chats.toLocaleString("en-GB")} chats a month and the admin dashboard. Bundle: take any voice plan and the chatbot setup fee is ${bundle.chatbotSetupDiscount}% off.`,
    `INDUSTRY PAGES\n${niches.map((n) => `- ${n.name}: ${n.path}. ${n.intro} It will not: ${n.notDo}`).join("\n")}`,
    `MARKET CONTEXT (only if asked): a full-time receptionist costs far more per month than any plan above and works set hours. The agent covers evenings, weekends and busy moments. Do not quote competitor prices.`,
    `ORDERING: message us on WhatsApp or use the contact form with the business name, country, type of business, services, prices, hours and the 15 questions customers ask most. We send a payment link for setup, write and test the persona with the client, then go live. Free demo: we can build a sample agent from a business's public website information.`,
  ].join("\n\n");
}
