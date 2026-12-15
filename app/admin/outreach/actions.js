"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "../../../lib/outreach/auth";
import { select, insert, update, remove, q } from "../../../lib/outreach/db";
import {
  getSettings, findMatches, cleanLead, createCompany, addContact, recordOutbound, blocked, STATUSES, localToIso,
} from "../../../lib/outreach/logic";
import { normalizePhone, parseCsv } from "../../../lib/outreach/normalize";
import { syncGmail } from "../../../lib/outreach/gmail";

const str = (fd, k, max = 5000) => String(fd.get(k) || "").trim().slice(0, max);
const refresh = () => { revalidatePath("/admin/outreach", "layout"); };
const getCompany = async (id) => (await select("ot_companies", `id=eq.${q(id)}`))[0];
const touch = (id, patch) => update("ot_companies", `id=eq.${q(id)}`, { ...patch, updated_at: new Date().toISOString() });

// ---------- leads ----------
export async function createLeadAction(_prev, fd) {
  await requireAdmin();
  const s = await getSettings();
  const lead = cleanLead({ name: str(fd, "name", 200), website: str(fd, "website", 300), email: str(fd, "email", 200), whatsapp: str(fd, "whatsapp", 40) }, s.default_country_code);
  if (lead.problems.length) return { error: `Could not read the ${lead.problems.join(", ")}. Please check the format.` };
  if (!lead.name && !lead.domain && !lead.email && !lead.phone) return { error: "Enter at least a company name, website, email or WhatsApp number." };
  const matches = await findMatches({ domain: lead.domain, email: lead.email, phone: lead.phone });
  const dnc = blocked(matches);
  if (dnc) return { error: `Blocked: ${dnc.company.name} is marked Do not contact.` };
  if (matches.length && fd.get("force") !== "1") return { error: "Already in the database (see the red banner). Use “Add anyway” only if it is really a different company." };
  const { company, error } = await createCompany(lead, { notes: str(fd, "notes") });
  if (error) return { error };
  refresh();
  redirect(`/admin/outreach/company/${company.id}`);
}

// ---------- company actions (plain forms with hidden id) ----------
export async function setStatus(fd) {
  await requireAdmin();
  const status = str(fd, "status", 30), id = str(fd, "id", 60);
  if (!STATUSES.includes(status)) return;
  const patch = { status };
  if (["replied", "interested", "not_interested", "won", "bad_email", "closed", "do_not_contact"].includes(status)) patch.next_followup_at = null;
  if (status === "replied") patch.unread_reply = false;
  await touch(id, patch); refresh();
}
export async function setFollowupDate(fd) { await requireAdmin(); await touch(str(fd, "id", 60), { next_followup_at: str(fd, "date", 10) || null }); refresh(); }
export async function saveNotes(fd) { await requireAdmin(); await touch(str(fd, "id", 60), { notes: str(fd, "notes", 10000) || null }); refresh(); }
export async function setTemperature(fd) { await requireAdmin(); const t = str(fd, "temperature", 10); await touch(str(fd, "id", 60), { temperature: ["hot", "warm", "cold"].includes(t) ? t : null }); refresh(); }
export async function markOpened(fd) { await requireAdmin(); await touch(str(fd, "id", 60), { unread_reply: false }); refresh(); }
export async function snooze(fd) { await requireAdmin(); const d = str(fd, "date", 10); if (d) await touch(str(fd, "id", 60), { next_followup_at: d }); refresh(); }
export async function markReplied(fd) { await requireAdmin(); await touch(str(fd, "id", 60), { status: "replied", next_followup_at: null, unread_reply: false }); refresh(); }
export async function notInterested(fd) { await requireAdmin(); await touch(str(fd, "id", 60), { status: "not_interested", next_followup_at: null }); refresh(); }
export async function closeLead(fd) { await requireAdmin(); await touch(str(fd, "id", 60), { status: "closed", next_followup_at: null }); refresh(); }
export async function deleteCompany(fd) { await requireAdmin(); await remove("ot_companies", `id=eq.${q(str(fd, "id", 60))}`); refresh(); redirect("/admin/outreach"); }

/** "Mark sent": logs a manual send (email or WhatsApp) and moves the follow-up date forward. */
export async function markSent(fd) {
  await requireAdmin();
  const id = str(fd, "id", 60);
  const [c, s, contacts] = await Promise.all([getCompany(id), getSettings(), select("ot_contacts", `company_id=eq.${q(id)}`)]);
  if (!c || c.status === "do_not_contact") return;
  const channel = (str(fd, "channel", 10) || c.last_channel || "email") === "whatsapp" ? "whatsapp" : "email";
  const contact = contacts.find((x) => x.type === channel);
  await recordOutbound(c, s, {
    channel, subject: str(fd, "subject", 300) || null, body: str(fd, "body", 10000) || "(marked as sent manually)",
    source: "manual", contactId: contact?.id || null, followup: c.last_contacted_at != null,
  });
  refresh();
}

// ---------- WhatsApp manual log ----------
export async function logWhatsApp(_prev, fd) {
  await requireAdmin();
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
    const r = await createCompany({ name, website_raw: null, domain: null, email: null, phone });
    if (r.error) return { error: r.error }; company = r.company;
  }
  if (company.status === "do_not_contact" && !inbound) return { error: `${company.name} is marked Do not contact.` };
  const contactId = await addContact(company.id, "whatsapp", phone);
  const when = str(fd, "date", 30) ? localToIso(str(fd, "date", 30)) : new Date().toISOString();
  const body = str(fd, "body", 5000);
  if (inbound) {
    await insert("ot_messages", { company_id: company.id, contact_id: contactId, channel: "whatsapp", direction: "inbound", body, sent_at: when, source: "manual" });
    await touch(company.id, { status: "replied", next_followup_at: null, unread_reply: false });
  } else {
    const r = await recordOutbound(company, s, { channel: "whatsapp", body, sentAt: when, source: "manual", contactId, templateId: str(fd, "template_id", 60) || null, followup: company.last_contacted_at != null });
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
  const rows = parseCsv(text).slice(0, 1000);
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
export async function previewImport(text) {
  await requireAdmin();
  const rows = await classify(String(text || ""));
  return { rows: rows.map((r) => ({ n: r.n, state: r.state, note: r.note, name: r.lead.name || r.raw.name || "", website: r.lead.domain || r.raw.website || "", email: r.lead.email || r.raw.email || "", whatsapp: r.lead.phone || r.raw.whatsapp || "" })) };
}
export async function confirmImport(text) {
  await requireAdmin();
  const rows = (await classify(String(text || ""))).filter((r) => r.state === "new").slice(0, 300);
  let saved = 0;
  for (const r of rows) { const { company } = await createCompany(r.lead, { status: "new" }); if (company) saved++; }
  refresh();
  return { saved };
}

// ---------- templates ----------
export async function saveTemplate(fd) {
  await requireAdmin();
  const row = { name: str(fd, "name", 120), channel: str(fd, "channel", 10) === "whatsapp" ? "whatsapp" : "email", subject: str(fd, "subject", 300) || null, body: str(fd, "body", 10000) };
  if (!row.name || !row.body) return;
  const id = str(fd, "id", 60);
  if (id) await update("ot_templates", `id=eq.${q(id)}`, row); else await insert("ot_templates", row);
  refresh();
}
export async function deleteTemplate(fd) { await requireAdmin(); await remove("ot_templates", `id=eq.${q(str(fd, "id", 60))}`); refresh(); }

// ---------- settings + sync ----------
export async function saveSettings(fd) {
  await requireAdmin();
  const { normalizeEmail } = await import("../../../lib/outreach/normalize");
  const list = (k) => str(fd, k, 2000).split(/[\s,;]+/).filter(Boolean);
  const schedule = list("followup_schedule").map(Number).filter((n) => Number.isInteger(n) && n > 0 && n < 365);
  await update("ot_settings", "id=eq.1", {
    sender_addresses: list("sender_addresses").map(normalizeEmail).filter(Boolean),
    gmail_label: str(fd, "gmail_label", 60) || "Outreach",
    followup_schedule: schedule.length ? schedule : [3, 7, 14],
    max_followups: Math.max(0, Math.min(10, parseInt(str(fd, "max_followups", 3), 10) || 3)),
    daily_send_limit: Math.max(1, parseInt(str(fd, "daily_send_limit", 5), 10) || 40),
    default_country_code: "+" + (str(fd, "default_country_code", 6).replace(/\D/g, "") || "92"),
  });
  refresh();
}
export async function syncNow() { await requireAdmin(); const r = await syncGmail(); refresh(); return r; }
