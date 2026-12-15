// Rule-based "what should we do next" hints. Free, instant, no AI call. Pure functions.
import { looksLikeOptOut } from "./constants";

const daysBetween = (a, b) => Math.floor((new Date(b) - new Date(a)) / 864e5);

/** Returns { tone: "red"|"amber"|"blue", text } or null. `today` is YYYY-MM-DD, `messages` newest first. */
export function suggestNext(c, messages, today) {
  const lastIn = messages.find((m) => m.direction === "inbound");
  if (lastIn && c.unread_reply && looksLikeOptOut(lastIn.body)) return { tone: "red", text: "The latest reply may be an opt-out request. Read it, and if they want no more emails press “Mark Do not contact”." };
  if (c.status === "do_not_contact") return null;
  if (c.status === "bad_email") return { tone: "red", text: "The email bounced. Find another address (or WhatsApp), or close the lead." };
  if (c.unread_reply) return { tone: "amber", text: "They replied. Read it and answer today." };
  if (["won", "lost", "not_interested", "closed"].includes(c.status)) return null;
  if (c.next_followup_at && c.next_followup_at < today) return { tone: "red", text: `Follow-up overdue since ${c.next_followup_at}. Send it now or move the date.` };
  if (c.next_followup_at && c.next_followup_at === today) return { tone: "amber", text: "Follow-up is due today." };
  const lastContact = c.last_contacted_at ? daysBetween(c.last_contacted_at, new Date()) : null;
  if (c.status === "new" && lastContact === null) return { tone: "blue", text: "Not contacted yet. Pick a template, personalise it and send." };
  if (c.status === "interested" && !c.next_followup_at) return { tone: "amber", text: "Interested but no follow-up is booked. Offer a short demo or call." };
  if (c.status === "demo_requested") return { tone: "amber", text: "They asked for a demo. Confirm a time and send the details." };
  if (c.status === "proposal_sent" && lastContact !== null && lastContact >= 3) return { tone: "amber", text: `Proposal sent ${lastContact} days ago. A short nudge is due: ask if they have questions.` };
  if (c.status === "negotiation" && lastContact !== null && lastContact >= 4) return { tone: "amber", text: `No contact for ${lastContact} days during negotiation. Check what is blocking the decision.` };
  if (["contacted", "followup_due"].includes(c.status) && !c.next_followup_at) return { tone: "blue", text: "No follow-up is scheduled. Pick a date so this lead is not forgotten." };
  return null;
}
