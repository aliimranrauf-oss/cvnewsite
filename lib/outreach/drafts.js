// Builds the ready-to-send message for a lead (used by the Follow-up buttons). Pure functions.
const fill = (text, v) => String(text || "").replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => v[k] ?? "");

/** Choose the best template: for follow-ups prefer names containing "follow" (and the follow-up number); for first messages, the others.
 *  Templates without a category are tried first, so your own "Follow up 1/2/3" set keeps working exactly as before;
 *  categorised starter templates are only used when nothing else matches. */
export function pickTemplate(templates, channel, { followup, n }) {
  const all = (templates || []).filter((t) => t.channel === channel);
  const isFu = (t) => /follow/i.test(t.name) || t.category === "follow_up";
  const choose = (list) => {
    if (followup) {
      const fu = list.filter(isFu);
      return fu.find((t) => new RegExp(`(^|\\D)${n}(\\D|$)`).test(t.name)) || fu[0] || null;
    }
    return list.find((t) => !isFu(t)) || list[0] || null;
  };
  return choose(all.filter((t) => !t.category)) || choose(all);
}

export function buildDrafts({ templates, company, domain, followup, n, lastEmailSubject }) {
  const vars = { name: "there", first_name: "there", company, business_name: company, domain: domain || "", website: domain || "" };
  const e = pickTemplate(templates, "email", { followup, n });
  const w = pickTemplate(templates, "whatsapp", { followup, n });
  const re = lastEmailSubject ? (/^re:/i.test(lastEmailSubject) ? lastEmailSubject : `Re: ${lastEmailSubject}`) : "";
  return {
    email: {
      subject: e?.subject ? fill(e.subject, vars) : followup ? re || `Following up: ${company}` : `Quick question for ${company}`,
      body: e ? fill(e.body, vars) : followup ? `Hi there,\n\nJust following up on my earlier message in case it got buried. Happy to answer any questions.\n\nKind regards` : `Hi there,\n\n`,
      template: e?.name || null,
    },
    whatsapp: {
      body: w ? fill(w.body, vars) : followup ? "Hi, just following up on my earlier message. Let me know if you have any questions." : "Hi, ",
      template: w?.name || null,
    },
  };
}
