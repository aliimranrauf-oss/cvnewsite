// Pure constants shared by server code and client components (no imports, no env access).

export const STATUSES = [
  "new", "contacted", "followup_due", "replied", "interested", "demo_requested", "proposal_sent",
  "negotiation", "won", "lost", "not_interested", "bad_email", "closed", "do_not_contact",
];

// Pipeline order used on the Leads page and the stats funnel.
export const PIPELINE = ["new", "contacted", "followup_due", "replied", "interested", "demo_requested", "proposal_sent", "negotiation", "won", "lost", "not_interested"];

// Finished leads: never shown in "follow up today", never get follow-up dates.
export const TERMINAL = ["won", "lost", "not_interested", "bad_email", "closed", "do_not_contact"];

// Live conversations: a human is working them. No automatic cold cadence, but a follow-up date is kept
// so they never get forgotten.
export const ACTIVE = ["replied", "interested", "demo_requested", "proposal_sent", "negotiation"];

// Statuses where sending a message must not move the lead back to "contacted" / run the cold cadence.
export const STOPPED = [...ACTIVE, ...TERMINAL];

// Days until the next follow-up when a lead enters a stage (a human can change it).
export const STAGE_FOLLOWUP_DAYS = { interested: 2, demo_requested: 2, proposal_sent: 3, negotiation: 3 };

export const STATUS_LABEL = {
  new: "New lead", contacted: "Contacted", followup_due: "Follow-up required", replied: "Replied", interested: "Interested",
  demo_requested: "Demo requested", proposal_sent: "Proposal sent", negotiation: "Negotiation", won: "Won / converted",
  lost: "Lost", not_interested: "Not interested", bad_email: "Bad email", closed: "Closed", do_not_contact: "Do not contact",
};

export const SERVICES = ["AI Chatbot", "AI Call Agent", "AI Receptionist", "AI Automation", "Website Development", "Software Development", "Other"];
export const LEAD_SOURCES = ["Cold email", "Referral", "Website enquiry", "Website chat", "LinkedIn", "WhatsApp", "Google search", "Directory / list", "CSV import", "Other"];
export const TEMPLATE_CATEGORIES = [
  ["cold_outreach", "Cold outreach"], ["introduction", "Introduction to our services"], ["ai_chatbot", "AI chatbot offer"],
  ["ai_receptionist", "AI call agent / receptionist offer"], ["follow_up", "Follow-up"], ["interested_reply", "Interested prospect reply"],
  ["pricing", "Pricing / quotation"], ["demo", "Demo invitation"], ["meeting", "Meeting request"], ["proposal", "Proposal delivery"],
  ["closing", "Closing / conversion"], ["thank_you", "Thank-you"],
];
export const ENQUIRY_STATUSES = ["new", "in_progress", "quoted", "paid", "completed", "closed", "spam"];

export const label = (s) => STATUS_LABEL[s] || String(s || "").replace(/_/g, " ");

// Plain-text opt-out detection (we only FLAG it for a human, we never act on it automatically).
export const looksLikeOptOut = (text) =>
  /\b(unsubscribe|remove me|take me off|stop (emailing|contacting|sending|messaging)|do not (email|contact)|don'?t (email|contact) me|opt[- ]?out)\b/i.test(String(text || "").slice(0, 600));
