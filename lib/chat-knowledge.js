// Builds the bot's knowledge from your real site data, so prices and services are never out of date.
import { site, packageGroups, gbp } from "./site";
import { services } from "./content";
import { legal, disclaimers } from "./legal";
import { PERSONA } from "./chatbot-persona";
import { voiceKnowledge } from "./voice";

function packagesText() {
  return packageGroups.map((g) => {
    const lines = g.levels.map((l) => {
      const name = l.title || l.level;
      return `  - ${name}: ${gbp(l.price)}. Suits: ${l.for} Includes: ${l.items.join("; ")}.`;
    });
    return `${g.name} (${g.blurb})\n${lines.join("\n")}`;
  }).join("\n\n");
}

function servicesText() {
  return services.map((s) => {
    const secs = (s.sections || []).map((x) => {
      const items = (x.items || []).map(([t, d]) => `${t}: ${d}`).join(" ");
      return `${x.h}. ${x.p || ""} ${items}`.trim();
    }).join(" ");
    const faqs = (s.faqs || []).map(([q, a]) => `Q: ${q} A: ${a}`).join("\n");
    return `${s.name} (page ${s.path})\n${s.summary} ${s.intro || ""}\n${secs}\nIncluded: ${(s.included || []).join("; ")}\n${faqs}`;
  }).join("\n\n");
}

function policiesText() {
  const refund = legal.refund.sections.map(([h, p]) => `${h}: ${p.join(" ")}`).join("\n");
  const notices = disclaimers.map(([h, p]) => `${h}: ${p.join(" ")}`).join("\n");
  return `REFUND POLICY\n${refund}\n\nIMPORTANT NOTICES\n${notices}`;
}

let cached;
export function buildSystemPrompt() {
  if (cached) return cached;
  const knowledge = [
    `BUSINESS\nName: ${site.name}. Website: ${site.url}. Email: ${site.email}. WhatsApp: ${site.phoneDisplay}.`,
    `First draft is delivered within ${site.turnaround}, then revisions until it is right. Career prices are in GBP and paid before work starts (we send a payment link). Business plans (AI receptionist and chatbot) are fixed prices in GBP, USD, AUD, AED and SAR: a setup fee before we start, then a monthly fee. We work with clients worldwide, online only.`,
    `WHAT WE SELL\nCareer side: CVs, cover letters, LinkedIn profiles, biographies, academic CVs, portfolio websites and personal AI assistants. Business side: the AI Receptionist (page /services/ai-receptionist, with a simulated voice demo) and the AI Chatbot for Business (page /services/ai-chatbot-for-business, with a live demo you can try).`,
    `HOW ORDERING WORKS\n1) Choose a package and level. 2) Message us your current CV, target role and a few job ads on WhatsApp or use the contact form. 3) We send a payment link. 4) You get your files. For the AI receptionist or business chatbot: message us your country, website, business type, services, prices, opening hours and the 15 questions customers ask most; we write and test the persona with you, then it goes live. After that the client can ask for persona changes by call, WhatsApp or form.`,
    `USEFUL PAGES\n/prices (all prices), /services, /services/ai-receptionist (AI receptionist, plans and simulated demo), /services/ai-chatbot-for-business (business chatbot and live demo), /ai-receptionist-real-estate, /ai-receptionist-clinics-dentists, /ai-receptionist-home-services, /ai-receptionist-salons-restaurants (industry pages), /ats-checker (free ATS CV score checker), /contact (order or ask a question form), /about, /reviews, /blog, /refund, /terms, /privacy.`,
    `PACKAGES AND PRICES (career services, GBP)\n${packagesText()}`,
    voiceKnowledge(),
    `SERVICES\n${servicesText()}`,
    policiesText(),
    site.founder ? `TEAM\n${site.founder.name} is our ${site.founder.role}. ${site.founder.bio}` : "",
  ].filter(Boolean).join("\n\n");
  cached = PERSONA.replace("{{KNOWLEDGE}}", knowledge);
  return cached;
}
