"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin, getActor, getTeam, roleOf } from "../../../lib/outreach/auth";
import { select, insert, insertIgnore, update, remove, inList, q } from "../../../lib/outreach/db";
import {
  getSettings, findMatches, cleanLead, createCompany, addContact, recordOutbound, blocked, localToIso, today, addDays,
} from "../../../lib/outreach/logic";
import { STATUSES, TERMINAL, STAGE_FOLLOWUP_DAYS, SERVICES, ENQUIRY_STATUSES } from "../../../lib/outreach/constants";
import { logActivity, audit } from "../../../lib/outreach/activity";
import { normalizePhone, normalizeEmail, normalizeDomain, parseCsv } from "../../../lib/outreach/normalize";
import { syncGmail } from "../../../lib/outreach/gmail";
import { sendViaGmail, sendConfigured } from "../../../lib/outreach/send";
import { normalizeRow, extraFields, linesToCsv } from "../../../lib/outreach/importfields";
import { getDocumentProxy } from "unpdf";
import { aiWrite } from "../../../lib/outreach/ai";

const str = (fd, k, max = 5000) => String(fd.get(k) || "").trim().slice(0, max);
const refresh = () => { revalidatePath("/admin/outreach", "layout"); };
const getCompany = async (id) => (await select("ot_companies", `id=eq.${q(id)}`))[0];
const touch = (id, patch) => update("ot_companies", `id=eq.${q(id)}`, { ...patch, updated_at: new Date().toISOString() });
const me = async () => { await requireAdmin(); return getActor(); };
// Admin-only actions (delete lead, settings, team, templates removal). Workers are ignored even if they craft the request.
const owner = async () => { const email = await requireAdmin(); return roleOf(email) === "admin" ? getActor() : null; };
const LIVE = ["interested", "demo_requested", "proposal_sent", "negotiation"];
const isUuid = (v) => /^[0-9a-f-]{36}$/i.test(String(v || ""));

/** Change a lead's stage, keep the follow-up date sensible, and record who did it. */
async function moveStatus(c, status, actor) {
  if (!c || !STATUSES.includes(status) || c.status === status) return;
  const patch = { status, status_changed_at: new Date().toISOString() };
  if (TERMINAL.includes(status) || status === "replied") patch.next_followup_at = null;
  else if (STAGE_FOLLOWUP_DAYS[status]) patch.next_followup_at = addDays(today(), STAGE_FOLLOWUP_DAYS[status]);
  if (status === "replied") patch.unread_reply = false;
  await touch(c.id, patch);
  await logActivity(c.id, "status_change", actor, { data: { from: c.status, to: status } });
  if (status === "do_not_contact") {
    const emails = (await select("ot_contacts", `company_id=eq.${c.id}&type=eq.email`)).map((x) => x.value);
    for (const value of emails) await insertIgnore("ot_suppressions", { type: "email", value, reason: `Marked do not contact (${c.name})`, created_by: actor?.id || null }, "type,value");
  }
}

// ---------- leads ----------
export async function createLeadAction(_prev, fd) {
  const actor = await me();
  const s = await getSettings();
  const lead = cleanLead({ name: str(fd, "name", 200), website: str(fd, "website", 300), email: str(fd, "email", 200), whatsapp: str(fd, "whatsapp", 40) }, s.default_country_code);
  if (lead.problems.length) return { error: `Could not read the ${lead.problems.join(", ")}. Please check the format.` };
  if (!lead.name && !lead.domain && !lead.email && !lead.phone) return { error: "Enter at least a company name, website, email or WhatsApp number." };
  const matches = await findMatches({ domain: lead.domain, email: lead.email, phone: lead.phone });
  const dnc = blocked(matches);
  if (dnc) return { error: `Blocked: ${dnc.company.name} is marked Do not contact.` };
  if (matches.length && fd.get("force") !== "1") return { error: "Already in the database (see the red banner). Use “Add anyway” only if it is really a different company." };
  const team = await getTeam();
  const assigned = str(fd, "assigned_to", 60);
  const fields = {
    contact_name: str(fd, "contact_name", 120) || null, country: str(fd, "country", 80) || null, industry: str(fd, "industry", 120) || null,
    source: str(fd, "source", 60) || "Cold email", services: fd.getAll("services").map(String).filter((x) => SERVICES.includes(x)),
    assigned_to: team.some((t) => t.id === assigned) ? assigned : actor?.id || null,
  };
  const { company, error } = await createCompany(lead, { notes: str(fd, "notes"), fields, actor, createdNote: `Lead added (${fields.source})` });
  if (error) return { error };
  refresh();
  // Stay on the Add lead page: just confirm the save (who + when) and let the form reset for the next lead.
  return { ok: true, id: company.id, name: company.name, email: lead.email || "", by: actor?.name || "You", at: new Date().toISOString(), key: Date.now() };
}

/** Compose to any address: open the matching lead's composer, creating the lead first if it is new. */
export async function startEmailAction(fd) {
  const actor = await me();
  const s = await getSettings();
  const lead = cleanLead({ name: str(fd, "name", 200), website: "", email: str(fd, "email", 200), whatsapp: "" }, s.default_country_code);
  const fail = (msg) => redirect(`/admin/outreach/compose?error=${encodeURIComponent(msg)}`);
  if (lead.problems.length || !lead.email) fail("Please enter a valid email address.");
  const matches = await findMatches({ email: lead.email });
  const dnc = blocked(matches);
  if (dnc) fail(`Blocked: ${dnc.company.name} is marked Do not contact.`);
  let company = matches[0]?.company;
  // A match on the email's domain alone may not have this address saved yet.
  if (company) await addContact(company.id, "email", lead.email);
  else {
    const made = await createCompany(lead, { fields: { source: "Cold email", assigned_to: actor?.id || null }, actor, createdNote: "Lead added from Compose" });
    if (made.error) fail(made.error);
    company = made.company;
  }
  refresh();
  redirect(`/admin/outreach/company/${company.id}?to=${encodeURIComponent(lead.email)}#composer`);
}

// ---------- company actions (plain forms with hidden id) ----------
export async function setStatus(fd) { const a = await me(); await moveStatus(await getCompany(str(fd, "id", 60)), str(fd, "status", 30), a); refresh(); }
export async function setFollowupDate(fd) {
  const a = await me(); const id = str(fd, "id", 60), date = str(fd, "date", 10) || null;
  await touch(id, { next_followup_at: date });
  await logActivity(id, "followup_set", a, { body: date ? `Next follow-up set for ${date}` : "Follow-up cleared", data: { date } });
  refresh();
}
export async function saveNotes(fd) { const a = await me(); const id = str(fd, "id", 60); await touch(id, { notes: str(fd, "notes", 10000) || null }); await logActivity(id, "notes_edit", a, { body: "Updated the lead notes" }); refresh(); }
export async function setTemperature(fd) { const a = await me(); const id = str(fd, "id", 60); const t = str(fd, "temperature", 10); const v = ["hot", "warm", "cold"].includes(t) ? t : null; await touch(id, { temperature: v }); await logActivity(id, "temperature", a, { body: v ? `Temperature set to ${v}` : "Temperature cleared" }); refresh(); }
export async function markOpened(fd) { const a = await me(); const id = str(fd, "id", 60); await touch(id, { unread_reply: false }); await logActivity(id, "reply_seen", a, { body: "Marked the reply as seen" }); refresh(); }
export async function snooze(fd) { const a = await me(); const id = str(fd, "id", 60); const d = str(fd, "date", 10); if (d) { await touch(id, { next_followup_at: d }); await logActivity(id, "followup_set", a, { body: `Snoozed follow-up to ${d}`, data: { date: d } }); } refresh(); }
export async function markReplied(fd) {
  const a = await me(); const id = str(fd, "id", 60); const c = await getCompany(id);
  if (!c) return;
  if (LIVE.includes(c.status)) { await touch(id, { unread_reply: false }); await logActivity(id, "reply_seen", a, { body: "Marked the reply as handled" }); }   // keep the stage and the follow-up date
  else await moveStatus(c, "replied", a);
  refresh();
}
export async function notInterested(fd) { const a = await me(); await moveStatus(await getCompany(str(fd, "id", 60)), "not_interested", a); refresh(); }
export async function closeLead(fd) { const a = await me(); await moveStatus(await getCompany(str(fd, "id", 60)), "closed", a); refresh(); }
export async function deleteCompany(fd) {
  const a = await owner();
  if (!a) return;   // only the Admin can delete a lead
  const id = str(fd, "id", 60); const c = await getCompany(id);
  if (c) await audit(a, "lead_deleted", { companyId: c.id, companyName: c.name, detail: `Deleted lead "${c.name}" (${c.domain || "no website"}, status ${c.status}) with all its history` });
  await remove("ot_companies", `id=eq.${q(id)}`); refresh(); redirect("/admin/outreach");
}

export async function assignLead(fd) {
  const a = await me(); const id = str(fd, "id", 60), to = str(fd, "assigned_to", 60);
  const team = await getTeam(); const target = team.find((t) => t.id === to) || null;
  const c = await getCompany(id); if (!c || (c.assigned_to || null) === (target?.id || null)) return;
  await touch(id, { assigned_to: target?.id || null });
  await logActivity(id, "assignment", a, { body: target ? `Assigned to ${target.name}` : "Unassigned", data: { to: target?.id || null } });
  refresh();
}

export async function saveDetails(fd) {
  const a = await me();
  const id = str(fd, "id", 60);
  const value = str(fd, "quote_value", 20).replace(/[^\d.]/g, "");
  await touch(id, {
    contact_name: str(fd, "contact_name", 120) || null, country: str(fd, "country", 80) || null, industry: str(fd, "industry", 120) || null,
    source: str(fd, "source", 60) || null, services: fd.getAll("services").map(String).filter((x) => SERVICES.includes(x)),
    next_action: str(fd, "next_action", 300) || null, quote_value: value ? Number(value) : null, lost_reason: str(fd, "lost_reason", 300) || null,
  });
  await logActivity(id, "details_edit", a, { body: "Edited the lead details" });
  refresh();
}

/** Internal note / meeting / call / demo on the timeline. Never visible to the lead. */
export async function addNote(fd) {
  const a = await me();
  const kind = ["note", "meeting", "call", "demo"].includes(str(fd, "kind", 10)) ? str(fd, "kind", 10) : "note";
  const body = str(fd, "body", 5000);
  if (!body) return;
  await logActivity(str(fd, "id", 60), kind, a, { body });
  refresh();
}

/** "Mark sent": logs a manual send (email or WhatsApp) and moves the follow-up date forward. */
export async function markSent(fd) {
  const a = await me();
  const id = str(fd, "id", 60);
  const [c, s, contacts] = await Promise.all([getCompany(id), getSettings(), select("ot_contacts", `company_id=eq.${q(id)}`)]);
  if (!c || c.status === "do_not_contact") return;
  const channel = (str(fd, "channel", 10) || c.last_channel || "email") === "whatsapp" ? "whatsapp" : "email";
  const contact = contacts.find((x) => x.type === channel);
  await recordOutbound(c, s, {
    channel, subject: str(fd, "subject", 300) || null, body: str(fd, "body", 10000) || "(marked as sent manually)",
    source: "manual", contactId: contact?.id || null, followup: c.last_contacted_at != null, sentBy: a?.id || null,
  });
  // Remember what was offered, so the next follow-up talks about the same services.
  const services = fd.getAll("services").map(String).filter((x) => SERVICES.includes(x));
  if (services.length) await touch(id, { services });
  refresh();
}

// ---------- sending (always a human click) ----------
export async function sendEmailAction(p) {
  const actor = await me();
  const [c, s] = await Promise.all([getCompany(String(p?.companyId || "")), getSettings()]);
  if (!c) return { error: "Lead not found." };
  if (!sendConfigured()) return { error: "Gmail sending is not connected yet. See SALES_UPGRADE.md, step 3." };
  if (c.status === "do_not_contact") return { error: `${c.name} is marked Do not contact.` };

  const to = normalizeEmail(p.to);
  if (!to) return { error: "Enter a valid recipient email address." };
  const cc = [];
  for (const raw of String(p.cc || "").split(/[\s,;]+/).filter(Boolean)) { const e = normalizeEmail(raw); if (!e) return { error: `“${raw}” is not a valid CC address.` }; cc.push(e); }
  if (cc.length > 5) return { error: "Maximum 5 CC addresses." };
  const subject = String(p.subject || "").replace(/[\r\n]+/g, " ").trim().slice(0, 300);
  const text = String(p.body || "").trim().slice(0, 10000);
  if (!subject) return { error: "Add a subject." };
  if (!text) return { error: "Write the message first." };
  const senders = s.sender_addresses || [];
  const from = senders.includes(String(p.from || "").toLowerCase()) ? String(p.from).toLowerCase() : s.send_from && senders.includes(s.send_from) ? s.send_from : senders[0];
  if (!from) return { error: "Add your sender address in Settings first." };

  // Safeguards: suppression list, other leads marked do-not-contact, daily limit, recent contact by a partner.
  const addrs = [to, ...cc], doms = [...new Set(addrs.map((a) => a.split("@")[1]))];
  const [supE, supD, matches] = await Promise.all([
    select("ot_suppressions", `type=eq.email&value=${inList(addrs)}`),
    select("ot_suppressions", `type=eq.domain&value=${inList(doms)}`),
    findMatches({ email: to }),
  ]);
  if (supE.length || supD.length) return { error: `${(supE[0] || supD[0]).value} is on the do-not-contact list. Remove it in Settings only if they asked to hear from you again.` };
  const dnc = blocked(matches);
  if (dnc) return { error: `${dnc.company.name} is marked Do not contact.` };

  const startOfToday = encodeURIComponent(localToIso(`${today()}T00:00`));
  const sentToday = (await select("ot_messages", `select=id&channel=eq.email&direction=eq.outbound&status=eq.sent&sent_at=gte.${startOfToday}&limit=2000`)).length;
  if (s.hard_send_limit !== false && sentToday >= s.daily_send_limit) return { error: `Daily limit reached (${sentToday}/${s.daily_send_limit}). This protects your sender reputation. Raise it in Settings only if your mailbox is warmed up.` };

  if (!p.confirmDup) {
    const since = new Date(Date.now() - 48 * 36e5).toISOString();
    const [recent] = await select("ot_messages", `select=sent_at,sent_by&company_id=eq.${c.id}&direction=eq.outbound&channel=eq.email&sent_at=gte.${encodeURIComponent(since)}&order=sent_at.desc&limit=1`);
    if (recent) {
      const team = await getTeam(); const who = recent.sent_by === actor?.id ? "You" : team.find((t) => t.id === recent.sent_by)?.name || "Someone";
      const hours = Math.max(1, Math.round((Date.now() - new Date(recent.sent_at)) / 36e5));
      return { warn: true, message: `${who} already emailed this lead about ${hours} hour${hours === 1 ? "" : "s"} ago. Send another anyway?` };
    }
  }

  const parts = [text];
  if (s.signature?.trim()) parts.push(s.signature.trim());
  if (p.includeFooter !== false && s.unsubscribe_footer?.trim()) parts.push(s.unsubscribe_footer.trim());
  const body = parts.join("\n\n");

  let threadId = null;
  if (p.inThread) {
    const [last] = await select("ot_messages", `select=gmail_thread_id&company_id=eq.${c.id}&channel=eq.email&gmail_thread_id=not.is.null&order=sent_at.desc&limit=1`);
    threadId = last?.gmail_thread_id || null;
  }
  let sent;
  try { sent = await sendViaGmail({ from, to, cc: cc.join(", "), subject, body, threadId }); }
  catch (e) { return { error: e.message || "Sending failed." }; }

  const contactId = await addContact(c.id, "email", to);
  const r = await recordOutbound(c, s, {
    channel: "email", subject, body, source: "dashboard", contactId, gmailMessageId: sent.id, gmailThreadId: sent.threadId,
    templateId: isUuid(p.templateId) ? p.templateId : null, followup: c.last_contacted_at != null, sentBy: actor?.id || null,
    cc: cc.join(", ") || null, toAddress: to, aiAssisted: Boolean(p.aiAssisted),
  });
  const services = Array.isArray(p.services) ? p.services.map(String).filter((x) => SERVICES.includes(x)) : [];
  if (services.length) await touch(c.id, { services });
  refresh();
  if (r.error) return { ok: true, warning: "Email was sent, but saving it to the timeline failed. Press Sync Gmail now." };
  return { ok: true };
}

// ---------- AI writing assistant (returns text only; a human reviews and sends) ----------
export async function aiAssistAction(p) {
  await me();
  const id = String(p?.companyId || "");
  const [c, messages] = await Promise.all([getCompany(id), select("ot_messages", `company_id=eq.${q(id)}&order=sent_at.desc&limit=8`)]);
  if (!c) return { error: "Lead not found." };
  return aiWrite({ company: c, messages, mode: String(p.mode || ""), instruction: String(p.instruction || ""), draft: { subject: String(p.subject || ""), body: String(p.body || "") } });
}

// ---------- WhatsApp manual log ----------
export async function logWhatsApp(_prev, fd) {
  const actor = await me();
  const s = await getSettings();
  const phone = normalizePhone(str(fd, "number", 40), s.default_country_code);
  if (!phone) return { error: "That WhatsApp number does not look valid." };
  const inbound = fd.get("direction") === "inbound";
  let [contact] = await select("ot_contacts", `type=eq.whatsapp&value=eq.${q(phone)}`);
  let company = contact ? await getCompany(contact.company_id) : null;
  if (!company && str(fd, "company_id", 60)) company = await getCompany(str(fd, "company_id", 60));
  if (!company) {
    const name = str(fd, "name", 200);
    if (!name) return { error: "New number: enter the company name." };
    const r = await createCompany({ name, website_raw: null, domain: null, email: null, phone }, { fields: { source: "WhatsApp", assigned_to: actor?.id || null }, actor, createdNote: "Lead added from WhatsApp log" });
    if (r.error) return { error: r.error }; company = r.company;
  }
  if (company.status === "do_not_contact" && !inbound) return { error: `${company.name} is marked Do not contact.` };
  const contactId = await addContact(company.id, "whatsapp", phone);
  const when = str(fd, "date", 30) ? localToIso(str(fd, "date", 30)) : new Date().toISOString();
  const body = str(fd, "body", 5000);
  if (inbound) {
    await insert("ot_messages", { company_id: company.id, contact_id: contactId, channel: "whatsapp", direction: "inbound", body, sent_at: when, source: "manual" });
    if (LIVE.includes(company.status)) await touch(company.id, { unread_reply: true });
    else await moveStatus(company, "replied", actor);
    await logActivity(company.id, "whatsapp_in", actor, { body: `Logged a WhatsApp reply from ${phone}` });
  } else {
    const r = await recordOutbound(company, s, { channel: "whatsapp", body, sentAt: when, source: "manual", contactId, templateId: str(fd, "template_id", 60) || null, followup: company.last_contacted_at != null, sentBy: actor?.id || null });
    if (r.error) return { error: String(r.error) };
  }
  refresh();
  redirect(`/admin/outreach/company/${company.id}`);
}

// ---------- CSV import ----------
async function buildIndex() {
  const [cs, ct] = await Promise.all([select("ot_companies", "select=id,name,domain&limit=100000"), select("ot_contacts", "select=company_id,type,value&limit=100000")]);
  const byId = new Map(cs.map((c) => [c.id, c]));
  const idx = { domain: new Map(cs.filter((c) => c.domain).map((c) => [c.domain, c])), email: new Map(), whatsapp: new Map() };
  for (const c of ct) idx[c.type]?.set(c.value, byId.get(c.company_id));
  return idx;
}
const dupOf = (idx, l, matchDomain) => idx.domain.get(l.domain) || idx.email.get(l.email) || idx.whatsapp.get(l.phone) || (l.email && matchDomain(l.email) ? idx.domain.get(matchDomain(l.email)) : null);

async function classify(text) {
  const { matchableEmailDomain } = await import("../../../lib/outreach/normalize");
  const s = await getSettings(); const idx = await buildIndex();
  const rows = parseCsv(text).slice(0, 1000).map(normalizeRow);
  return rows.map((r, i) => {
    const l = cleanLead({ name: r.name, website: r.website, email: r.email, whatsapp: r.whatsapp }, s.default_country_code);
    const base = { n: i + 2, lead: l, raw: r };
    if (!l.name && !l.domain && !l.email && !l.phone) return { ...base, state: "invalid", note: "empty row" };
    if (l.problems.length) return { ...base, state: "invalid", note: `bad ${l.problems.join(", ")}` };
    const d = dupOf(idx, l, matchableEmailDomain);
    if (d) return { ...base, state: "duplicate", note: `already: ${d.name}` };
    if (l.domain) idx.domain.set(l.domain, { name: l.name || l.domain }); if (l.email) idx.email.set(l.email, { name: l.name || l.email }); if (l.phone) idx.whatsapp.set(l.phone, { name: l.name || l.phone });
    return { ...base, state: "new", note: "" };
  });
}
export async function readPdf(fd) {
  await me();
  const file = fd.get("file");
  if (!file || file.size > 900_000) return { error: "Choose a PDF smaller than 900 KB." };
  try {
    const pdf = await getDocumentProxy(new Uint8Array(await file.arrayBuffer()));
    let text = "";
    for (let n = 1; n <= pdf.numPages; n++) {
      const { items } = await (await pdf.getPage(n)).getTextContent();
      text += items.map((i) => i.str + (i.hasEOL ? "\n" : " ")).join("") + "\n";
    }
    const csv = linesToCsv(text.split("\n"));
    return csv ? { csv } : { error: "No emails, websites or phone numbers found. A scanned (picture) PDF cannot be read." };
  } catch { return { error: "Could not read this PDF." }; }
}
export async function previewImport(text) {
  await me();
  const rows = await classify(String(text || ""));
  return { rows: rows.map((r) => ({ n: r.n, state: r.state, note: r.note, name: r.lead.name || r.raw.name || "", website: r.lead.domain || r.raw.website || "", email: r.lead.email || r.raw.email || "", whatsapp: r.lead.phone || r.raw.whatsapp || "" })) };
}
export async function confirmImport(text) {
  const actor = await me();
  const rows = (await classify(String(text || ""))).filter((r) => r.state === "new").slice(0, 300);
  let saved = 0;
  for (const r of rows) { const { company } = await createCompany(r.lead, { status: "new", notes: String(r.raw.notes || "").slice(0, 10000), fields: { ...extraFields(r.raw), assigned_to: actor?.id || null }, actor, createdNote: "Lead added (CSV / PDF import)" }); if (company) saved++; }
  refresh();
  return { saved };
}

// ---------- templates ----------
export async function saveTemplate(fd) {
  const a = await me();
  const row = {
    name: str(fd, "name", 120), channel: str(fd, "channel", 10) === "whatsapp" ? "whatsapp" : "email", subject: str(fd, "subject", 300) || null,
    body: str(fd, "body", 10000), category: str(fd, "category", 40) || null, service: str(fd, "service", 60) || null,
  };
  if (!row.name || !row.body) return;
  const id = str(fd, "id", 60);
  if (id) await update("ot_templates", `id=eq.${q(id)}`, row); else await insert("ot_templates", row);
  await audit(a, id ? "template_edited" : "template_added", { detail: `${id ? "Edited" : "Added"} template "${row.name}" (${row.channel})` });
  refresh();
}
export async function duplicateTemplate(fd) {
  const a = await me();
  const [t] = await select("ot_templates", `id=eq.${q(str(fd, "id", 60))}`);
  if (t) { const { id, created_at, ...rest } = t; await insert("ot_templates", { ...rest, name: `Copy of ${t.name}`.slice(0, 120) }); await audit(a, "template_added", { detail: `Duplicated template "${t.name}"` }); }
  refresh();
}
export async function deleteTemplate(fd) {
  const a = await owner(); if (!a) return;   // Admin only
  const id = str(fd, "id", 60); const [t] = await select("ot_templates", `select=name&id=eq.${q(id)}`);
  await remove("ot_templates", `id=eq.${q(id)}`);
  await audit(a, "template_deleted", { detail: `Deleted template "${t?.name || id}"` });
  refresh();
}

// ---------- settings, team, suppressions, sync ----------
export async function saveSettings(fd) {
  const a = await owner(); if (!a) return;   // Admin only
  const list = (k) => str(fd, k, 2000).split(/[\s,;]+/).filter(Boolean);
  const schedule = list("followup_schedule").map(Number).filter((n) => Number.isInteger(n) && n > 0 && n < 365);
  const senders = list("sender_addresses").map(normalizeEmail).filter(Boolean);
  const sendFrom = normalizeEmail(str(fd, "send_from", 200));
  await update("ot_settings", "id=eq.1", {
    sender_addresses: senders,
    send_from: sendFrom && senders.includes(sendFrom) ? sendFrom : null,
    gmail_label: str(fd, "gmail_label", 60) || "Outreach",
    followup_schedule: schedule.length ? schedule : [3, 7, 14],
    max_followups: Math.max(0, Math.min(10, parseInt(str(fd, "max_followups", 3), 10) || 3)),
    daily_send_limit: Math.max(1, parseInt(str(fd, "daily_send_limit", 5), 10) || 40),
    hard_send_limit: fd.get("hard_send_limit") === "on",
    default_country_code: "+" + (str(fd, "default_country_code", 6).replace(/\D/g, "") || "92"),
    signature: str(fd, "signature", 2000),
    unsubscribe_footer: str(fd, "unsubscribe_footer", 500),
  });
  await audit(a, "settings_changed", { detail: "Changed the settings" });
  refresh();
}
export async function saveTeamName(fd) { const a = await owner(); if (!a) return; const name = str(fd, "name", 60); if (name) { await update("ot_team", `id=eq.${q(str(fd, "id", 60))}`, { name }); await audit(a, "team_renamed", { detail: `Renamed a team member to "${name}"` }); } refresh(); }
export async function addSuppression(fd) {
  const a = await me();
  const type = str(fd, "type", 10) === "domain" ? "domain" : "email";
  const raw = str(fd, "value", 200);
  const value = type === "email" ? normalizeEmail(raw) : normalizeDomain(raw);
  if (!value) return;
  await insertIgnore("ot_suppressions", { type, value, reason: str(fd, "reason", 200) || "Added by hand", created_by: a?.id || null }, "type,value");
  await audit(a, "dnc_added", { detail: `Added ${value} to the do-not-contact list` });
  refresh();
}
export async function removeSuppression(fd) {
  const a = await owner(); if (!a) return;   // Admin only
  const id = str(fd, "id", 60); const [x] = await select("ot_suppressions", `select=value&id=eq.${q(id)}`);
  await remove("ot_suppressions", `id=eq.${q(id)}`);
  await audit(a, "dnc_removed", { detail: `Removed ${x?.value || "an entry"} from the do-not-contact list` });
  refresh();
}
export async function syncNow() { await me(); const r = await syncGmail(); refresh(); return r; }

// ---------- website enquiries (the CV / order table) ----------
export async function setEnquiryStatus(fd) { const a = await me(); const st = str(fd, "status", 20); if (ENQUIRY_STATUSES.includes(st)) { await update("enquiries", `id=eq.${q(str(fd, "id", 60))}`, { status: st }); await audit(a, "enquiry_status", { detail: `Set an enquiry to "${st}"` }); } refresh(); }
export async function saveEnquiryNotes(fd) { const a = await me(); await update("enquiries", `id=eq.${q(str(fd, "id", 60))}`, { notes: str(fd, "notes", 5000) || null }); await audit(a, "enquiry_notes", { detail: "Edited the notes on an enquiry" }); refresh(); }
export async function assignEnquiry(fd) { const a = await me(); const v = str(fd, "assigned_to", 60); await update("enquiries", `id=eq.${q(str(fd, "id", 60))}`, { assigned_to: isUuid(v) ? v : null }); await audit(a, "enquiry_assigned", { detail: "Changed who an enquiry is assigned to" }); refresh(); }

const serviceFromEnquiry = (s) => /receptionist|call/i.test(s || "") ? ["AI Receptionist"] : /chatbot/i.test(s || "") ? ["AI Chatbot"] : /assistant|automation/i.test(s || "") ? ["AI Automation"] : /website|portfolio/i.test(s || "") ? ["Website Development"] : [];

/** Turn a website enquiry into a lead (or link it to the lead that already exists for that email / phone). */
export async function convertEnquiry(fd) {
  const actor = await me();
  const [e] = await select("enquiries", `id=eq.${q(str(fd, "id", 60))}`);
  if (!e) return;
  if (e.lead_id) redirect(`/admin/outreach/company/${e.lead_id}`);
  const s = await getSettings();
  const email = normalizeEmail(e.email), phone = normalizePhone(e.phone || "", s.default_country_code);
  const matches = await findMatches({ email, phone });
  let company = matches[0]?.company, created = false;
  if (!company) {
    const r = await createCompany({ name: e.name, website_raw: null, domain: null, email, phone }, {
      status: "interested", notes: null,
      fields: { contact_name: e.name, source: /chat lead/i.test(e.message) ? "Website chat" : "Website enquiry", services: serviceFromEnquiry(e.service), assigned_to: actor?.id || null },
    });
    if (r.error) return;
    company = r.company; created = true;
    await touch(company.id, { next_followup_at: addDays(today(), 1), temperature: "hot", status_changed_at: new Date().toISOString() });
  }
  await insert("ot_messages", { company_id: company.id, channel: "email", direction: "inbound", subject: `Website enquiry${e.service ? `: ${e.service}` : ""}`, body: e.message, sent_at: e.created_at, source: "manual", to_address: email });
  await logActivity(company.id, "converted", actor, { body: `${created ? "Lead created" : "Linked"} from website enquiry (${e.type}${e.service ? `, ${e.service}` : ""})` });
  await update("enquiries", `id=eq.${e.id}`, { lead_id: company.id, ...(e.status === "new" ? { status: "in_progress" } : {}) });
  refresh();
  redirect(`/admin/outreach/company/${company.id}`);
}
