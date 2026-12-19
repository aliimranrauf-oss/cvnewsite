// Builds email and WhatsApp text for one or several ticked services. Pure functions, safe on client and server.
import { SERVICES } from "./constants";

export const PICKABLE = SERVICES.filter((s) => s !== "Other");
export const KINDS = [
  ["first", "First email"], ["followup", "Follow-up"], ["final", "Final check-in"], ["demo", "Demo invitation"],
  ["pricing", "Pricing"], ["proposal", "Proposal"], ["thanks", "Thank-you"],
];

// Edit the wording of each service here. "name" is used mid-sentence, "pitch" completes the line after the name.
const COPY = {
  "AI Chatbot": { name: "an AI chatbot", short: "AI chatbot", pitch: "answers common website questions straight away and collects visitor details, even outside office hours" },
  "AI Call Agent": { name: "an AI call agent", short: "AI call agent", pitch: "answers phone calls, handles the usual questions and takes messages, so fewer calls are missed" },
  "AI Receptionist": { name: "an AI receptionist", short: "AI receptionist", pitch: "talks to website visitors by voice, answers their questions and passes their details to your team" },
  "AI Automation": { name: "AI automation", short: "AI automation", pitch: "takes repetitive admin off your team, such as data entry, reminders and follow-ups" },
  "Website Development": { name: "website development", short: "website development", pitch: "gives you a fast, mobile-friendly website built to bring in enquiries" },
  "Software Development": { name: "software development", short: "software development", pitch: "gives you custom tools that fit the way your business works" },
};

// ---------- NEW YEAR 2027 OFFER: change everything about the offer here ----------
// Set active to false to switch the offer wording off in all built-in messages.
// {{offer_discount}}, {{offer_end}} and {{offer_name}} also work inside saved templates.
export const OFFER = {
  active: true,
  name: "New Year 2027 offer",
  discount: "50%",
  ends: "31 January 2027", // CHECK THIS DATE before you start sending
  services: ["AI Chatbot", "AI Receptionist"], // services the discount applies to
};

const join = (a) => (a.length < 2 ? a[0] || "" : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
const picked = (services) => PICKABLE.filter((s) => (services || []).includes(s));

/** Values for {{services}} and {{service_details}} in saved templates. */
export function serviceVars(services) {
  const s = picked(services);
  return {
    services: join(s.map((x) => COPY[x].short)) || "our services",
    service_details: s.map((x) => `• ${COPY[x].short}: ${COPY[x].pitch}.`).join("\n"),
    offer_name: OFFER.name, offer_discount: OFFER.discount, offer_end: OFFER.ends,
  };
}

const fill = (text, v) => String(text || "").replace(/\{\{\s*(\w+)\s*\}\}/g, (m, k) => v[k] || m);
const isFollow = (t) => t.category === "follow_up" || /follow|check-?in/i.test(t.name);
const MATCH = {
  first: (t) => !isFollow(t) && !["demo", "pricing", "proposal", "thank_you", "closing"].includes(t.category),
  followup: (t) => isFollow(t) && !/final/i.test(t.name),
  final: (t) => isFollow(t) && /final/i.test(t.name),
  demo: (t) => t.category === "demo", pricing: (t) => t.category === "pricing",
  proposal: (t) => t.category === "proposal", thanks: (t) => t.category === "thank_you",
};

/** One service: a saved template tagged with that service wins. Otherwise the text is built here. */
export function buildServiceMessage({ services, kind = "first", channel = "email", templates = [], name, company, domain, lastSubject }) {
  const s = picked(services);
  if (!s.length) return null;
  const who = name || "there";
  const vars = { name: who, first_name: who, company, business_name: company, domain: domain || "your website", website: domain || "your website", ...serviceVars(s) };
  const re = lastSubject ? (/^re:/i.test(lastSubject) ? lastSubject : `Re: ${lastSubject}`) : "";
  const follow = kind === "followup" || kind === "final";

  // While the offer is on, a saved template for an offer service is only used if it already carries the offer
  // (so an old starter template can never hide the offer). Templates from new-year-2027-offer.sql do.
  const hasDeal = OFFER.active && OFFER.services.includes(s[0]);
  const carriesOffer = (t) => /offer_|new year|\d+% off/i.test(`${t.subject || ""} ${t.body || ""}`);
  const saved = s.length === 1 && templates.find((t) => t.channel === channel && t.service === s[0] && (MATCH[kind] || MATCH.first)(t) && (!hasDeal || carriesOffer(t)));
  if (saved) return { subject: (follow && re) || fill(saved.subject, vars), body: fill(saved.body, vars), template: saved.name, templateId: saved.id };

  const one = s.length === 1 ? COPY[s[0]] : null;
  const list = join(s.map((x) => COPY[x].short));
  const a = join(s.map((x) => COPY[x].name)); // with "an", for use mid-sentence
  const offer = one ? `${one.name.charAt(0).toUpperCase()}${one.name.slice(1)} ${one.pitch}.` : `Here is what each one does:\n\n${vars.service_details}`;
  const them = one ? "it" : "them";
  const cap = list.charAt(0).toUpperCase() + list.slice(1);
  const subjectList = s.length > 2 ? `${s.length} ways we can help ${company}` : `${cap} for ${company}`;

  // New Year offer: only for the ticked services it applies to (AI chatbot / AI receptionist).
  const deal = OFFER.active ? s.filter((x) => OFFER.services.includes(x)) : [];
  const dl = join(deal.map((x) => COPY[x].short));
  const d = OFFER.discount;
  const untilEnd = OFFER.ends ? ` until ${OFFER.ends}` : " for a limited time";
  const endsOn = OFFER.ends ? ` ends on ${OFFER.ends}` : " is for a limited time";
  const dealIntro = deal.length ? `To start 2027, we are offering ${d} off our ${dl}${untilEnd}. It is a limited-time New Year offer, so it is a good moment to get set up.\n\n` : "";

  const email = {
    first: [deal.length ? `New Year offer: ${d} off ${dl} for ${company}` : subjectList, `I am getting in touch because we can help ${company} with ${a}.\n\n${offer}\n\n${dealIntro}${one ? "" : "You can start with just one and add more later. "}Would you be open to a short demo this week?`],
    followup: [re || `Following up: ${list}`, `Just following up on my note about ${a} for ${company}.\n\n${one ? offer : "If only one of these is useful right now, we can start there."}\n\n${deal.length ? `A reminder that the ${d} New Year offer on our ${dl}${endsOn}.\n\n` : ""}Would a short demo help?`],
    final: [re || `Last note about ${list}`, deal.length
      ? `I will close this off so I do not clutter your inbox. This is the last reminder that the ${d} New Year offer on our ${dl}${endsOn}. If ${list} ${one ? "becomes" : "become"} useful for ${company}, just reply and we can get you started.\n\nWishing you a great start to 2027.`
      : `I will close this off so I do not clutter your inbox. If ${list} ${one ? "becomes" : "become"} useful for ${company} later, just reply and we can pick it up.\n\nWishing you a good month ahead.`],
    demo: [`Your ${list} demo`, `Thanks for your interest. I would be happy to show you ${a} in a short demo and answer questions as we go.\n\nHere are a few options: [day/time 1], [day/time 2], [day/time 3]. If none suit, suggest a time.`],
    pricing: [`Pricing: ${list}`, `Thank you for asking about pricing. For ${company}, this is what it would look like:\n\n${s.map((x) => `• ${COPY[x].short}: setup [price], monthly [price]`).join("\n")}${deal.length ? `\n\nNew Year offer: ${d} off our ${dl} if you confirm${untilEnd}.` : ""}\n\nShall I send a short written proposal?`],
    proposal: [`Proposal for ${company}: ${list}`, `As discussed, here is the proposal for ${a}: [link].\n\nIt covers the scope, timeline and cost. When would you like to go through it?`],
    thanks: [`Welcome aboard, ${company}`, `Thank you for choosing us for ${a}. Here is what happens next: [step 1], [step 2], [step 3].\n\nIf you have questions at any point, just reply.`],
  };
  const wa = {
    first: `we help businesses with ${a}.\n\n${one ? offer : vars.service_details}${deal.length ? `\n\nNew Year offer: ${d} off our ${dl}${untilEnd}.` : ""}\n\nWould you like a short demo?`,
    followup: `just following up about ${a} for ${company}.${deal.length ? ` Our ${d} New Year offer on our ${dl}${endsOn}.` : ""} Would a short demo help?`,
    final: `last message from me about ${a}.${deal.length ? ` The ${d} New Year offer on our ${dl}${endsOn}.` : ""} If it becomes useful later, just reply here.`,
    demo: `happy to show you ${a} in a short demo. Which suits you: [day/time 1] or [day/time 2]?`,
    pricing: `here is the pricing for ${a}:\n${s.map((x) => `• ${COPY[x].short}: setup [price], monthly [price]`).join("\n")}${deal.length ? `\nNew Year offer: ${d} off our ${dl} if you confirm${untilEnd}.` : ""}`,
    proposal: `here is the proposal for ${a}: [link]. Happy to go through it with you.`,
    thanks: `thank you for choosing us for ${a}. Next step: [step 1].`,
  };
  const k = email[kind] ? kind : "first";
  if (channel === "whatsapp") return { subject: "", body: `Hi ${who}, ${wa[k]}`, template: null, templateId: "" };
  return { subject: email[k][0], body: `Hi ${who},\n\n${email[k][1]}\n\nKind regards`, template: null, templateId: "" };
}
