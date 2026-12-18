// Core outreach logic shared by pages, server actions and the Gmail sync.
import { cache } from "react";
import { select, insert, update, insertIgnore, inList, q } from "./db";
import { logActivity } from "./activity";
import { normalizeDomain, normalizeEmail, normalizePhone, matchableEmailDomain } from "./normalize";

import { STATUSES, STOPPED, TERMINAL, ACTIVE, STAGE_FOLLOWUP_DAYS } from "./constants";
export { STATUSES, STOPPED, TERMINAL, ACTIVE, STAGE_FOLLOWUP_DAYS };

export const TZ = process.env.OUTREACH_TZ || "Asia/Karachi";
export const dateIn = (d = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(d)); // YYYY-MM-DD
export const today = () => dateIn();
export const addDays = (ymd, n) => { const d = new Date(ymd + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

// cache(): the same request (layout + page + actions) reads the settings row only once.
export const getSettings = cache(async function getSettings() {
  const [s] = await select("ot_settings", "id=eq.1");
  return s || { sender_addresses: [], gmail_label: "Outreach", followup_schedule: [3, 7, 14], max_followups: 3, daily_send_limit: 40, default_country_code: "+92" };
});

/** Next follow-up date after a send. countAfter = follow-ups already sent including this one. */
export function nextFollowup(sentAt, countAfter, s) {
  if (countAfter >= s.max_followups) return null;
  const days = s.followup_schedule[Math.min(countAfter, s.followup_schedule.length - 1)];
  return days ? addDays(dateIn(sentAt), days) : null;
}

/** Find companies matching any of domain / email / phone. Returns [{company, reason}]. */
export async function findMatches({ domain, email, phone }) {
  const hits = new Map();
  const add = (c, reason) => { if (c && !hits.has(c.id)) hits.set(c.id, { company: c, reason }); };
  const byId = async (ids) => (ids.length ? select("ot_companies", `id=${inList(ids)}`) : []);

  if (domain) for (const c of await select("ot_companies", `domain=eq.${q(domain)}`)) add(c, `same website (${domain})`);
  if (email) {
    const rows = await select("ot_contacts", `type=eq.email&value=eq.${q(email)}`);
    for (const c of await byId(rows.map((r) => r.company_id))) add(c, `same email (${email})`);
    const ed = matchableEmailDomain(email);
    if (ed) for (const c of await select("ot_companies", `domain=eq.${q(ed)}`)) add(c, `same domain as email (${ed})`);
  }
  if (phone) {
    const rows = await select("ot_contacts", `type=eq.whatsapp&value=eq.${q(phone)}`);
    for (const c of await byId(rows.map((r) => r.company_id))) add(c, `same WhatsApp (${phone})`);
  }
  return [...hits.values()];
}

export async function addContact(companyId, type, value) {
  if (!value) return null;
  const r = await insertIgnore("ot_contacts", { company_id: companyId, type, value }, "type,value");
  if (r.data?.[0]) return r.data[0].id;
  const [ex] = await select("ot_contacts", `type=eq.${type}&value=eq.${q(value)}`);
  return ex?.id || null;
}

/** Normalise raw form input. */
export function cleanLead(raw, defaultCode) {
  const email = normalizeEmail(raw.email);
  const domain = normalizeDomain(raw.website) || null;
  const phone = normalizePhone(raw.whatsapp, defaultCode);
  const problems = [];
  if (raw.website && !domain) problems.push("website");
  if (raw.email && !email) problems.push("email");
  if (raw.whatsapp && !phone) problems.push("whatsapp number");
  return { name: String(raw.name || "").trim(), website_raw: String(raw.website || "").trim() || null, domain, email, phone, problems };
}

/** Create a company + contacts. Caller must run findMatches first unless forcing. */
export async function createCompany(lead, extra = {}) {
  const name = lead.name || lead.domain || lead.email?.split("@")[0] || lead.phone || "Unnamed";
  const { row, error } = await insert("ot_companies", { name, website_raw: lead.website_raw, domain: lead.domain, notes: extra.notes || null, status: extra.status || "new", ...(extra.fields || {}) });
  if (error || !row) {
    // domain unique clash when "Add anyway" is used: store without the domain so the record is still kept.
    if (String(error).includes("duplicate") && lead.domain) return createCompany({ ...lead, domain: null, website_raw: lead.website_raw }, { ...extra, notes: `${extra.notes || ""}\n(Duplicate domain ${lead.domain} added anyway)`.trim() });
    return { error: error || "Could not save" };
  }
  if (lead.email) await addContact(row.id, "email", lead.email);
  if (lead.phone) await addContact(row.id, "whatsapp", lead.phone);
  // Record who added the lead and when, for every way a lead can be created (form, import, WhatsApp, compose).
  if (extra.actor !== undefined) await logActivity(row.id, "created", extra.actor, { body: extra.createdNote || "Lead added" });
  return { company: row };
}

const chunk = (arr, n) => { const out = []; for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; };

/**
 * The latest thing anyone did on each lead (note, status change, email sent, reply logged...) and who did it.
 * Returns { [companyId]: { by: actorId|null, at: isoString, what: string } }.
 */
export async function lastTouch(ids = []) {
  const list = [...new Set(ids.filter(Boolean))];
  if (!list.length) return {};
  // Batches of 60 ids keep every request URL short enough for Supabase.
  const parts = await Promise.all(chunk(list, 60).map(async (g) => [
    await select("ot_activity", `select=company_id,type,actor_id,created_at,body&company_id=${inList(g)}&order=created_at.desc&limit=3000`),
    await select("ot_messages", `select=company_id,channel,direction,sent_by,sent_at&company_id=${inList(g)}&order=sent_at.desc&limit=3000`),
  ]));
  const acts = parts.flatMap((x) => x[0]), msgs = parts.flatMap((x) => x[1]);
  const out = {};
  const put = (id, by, at, what) => { if (!out[id] || new Date(at) > new Date(out[id].at)) out[id] = { by, at, what }; };
  const nice = { created: "Added lead", converted: "Added lead", note: "Added a note", meeting: "Logged a meeting", call: "Logged a call", demo: "Logged a demo", status_change: "Changed status", assignment: "Changed owner", followup_set: "Set follow-up", details_edit: "Edited details", notes_edit: "Edited notes", temperature: "Set temperature", reply_seen: "Marked reply seen", whatsapp_in: "Logged WhatsApp reply" };
  for (const a of acts) put(a.company_id, a.actor_id, a.created_at, nice[a.type] || a.type.replace(/_/g, " "));
  for (const m of msgs) put(m.company_id, m.direction === "outbound" ? m.sent_by : null, m.sent_at, m.direction === "inbound" ? `Reply received (${m.channel})` : `Sent ${m.channel}`);
  return out;
}

/**
 * Who added each lead and when. Reads the first "created" / "converted" entry of the activity timeline,
 * so no database change is needed. Returns { [companyId]: { by: actorId|null, at: isoString } }.
 */
export async function addedInfo(ids = []) {
  const list = [...new Set(ids.filter(Boolean))];
  if (!list.length) return {};
  const rows = (await Promise.all(chunk(list, 60).map((g) => select("ot_activity", `select=company_id,actor_id,created_at&type=in.(created,converted)&company_id=${inList(g)}&order=created_at.asc&limit=3000`)))).flat();
  rows.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
  const out = {};
  for (const r of rows) if (!out[r.company_id]) out[r.company_id] = { by: r.actor_id, at: r.created_at };
  return out;
}

/** Do-not-contact guard: is any matching company marked do_not_contact? */
export const blocked = (matches) => matches.find((m) => m.company.status === "do_not_contact");

/**
 * Record an outbound message and move the company's follow-up forward.
 * followup: true if this is a follow-up (count +1), false for a first/fresh email.
 */
export async function recordOutbound(company, s, o) {
  const sentAt = o.sentAt || new Date().toISOString();
  const { error } = await insert("ot_messages", {
    company_id: company.id, contact_id: o.contactId || null, channel: o.channel, direction: "outbound",
    subject: o.subject || null, body: o.body || "", sent_at: sentAt, source: o.source || "manual",
    gmail_message_id: o.gmailMessageId || null, gmail_thread_id: o.gmailThreadId || null, template_id: o.templateId || null,
    sent_by: o.sentBy || null, cc: o.cc || null, to_address: o.toAddress || null, ai_assisted: Boolean(o.aiAssisted),
  });
  if (error) return { error };
  const countAfter = company.followup_count + (o.followup ? 1 : 0);
  const patch = { last_contacted_at: sentAt, last_channel: o.channel, updated_at: new Date().toISOString() };
  if (ACTIVE.includes(company.status)) {
    // A live conversation: keep the stage, make sure a follow-up date exists so it is never forgotten.
    if (!company.next_followup_at || company.next_followup_at < dateIn(sentAt)) patch.next_followup_at = addDays(dateIn(sentAt), STAGE_FOLLOWUP_DAYS[company.status] || 3);
  } else if (!TERMINAL.includes(company.status)) {
    patch.followup_count = countAfter;
    patch.status = "contacted";
    patch.next_followup_at = nextFollowup(sentAt, countAfter, s);
  }
  if (o.sentBy && !company.assigned_to) patch.assigned_to = o.sentBy;   // whoever reaches out first owns the lead
  await update("ot_companies", `id=eq.${company.id}`, patch);
  return { ok: true };
}

/** Close leads whose last follow-up went out and whose final interval has passed. */
export async function autoClose(s) {
  const last = s.followup_schedule[s.followup_schedule.length - 1] || 14;
  const cutoff = new Date(Date.now() - last * 864e5).toISOString();
  await update("ot_companies", `status=eq.contacted&next_followup_at=is.null&followup_count=gte.${s.max_followups}&last_contacted_at=lt.${cutoff}`, { status: "closed", status_changed_at: new Date().toISOString(), updated_at: new Date().toISOString() });
}

export const fmtDate = (d) => (d ? new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "2-digit", month: "short", year: "numeric" }).format(new Date(d.length === 10 ? d + "T12:00:00Z" : d)) : "—");
export const fmtDateTime = (d) => (d ? new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(d)) : "—");

/** Full stamp with year and time, e.g. "18 Dec 2026, 14:30" (owner's timezone). */
export const fmtFull = (d) => (d ? new Intl.DateTimeFormat("en-GB", { timeZone: TZ, day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(d)) : "—");

/** "2026-12-15T14:30" typed in the owner's timezone -> UTC ISO string. */
export function localToIso(local) {
  const asUtc = new Date(local + (local.length === 16 ? ":00Z" : "Z"));
  if (isNaN(asUtc)) return new Date().toISOString();
  const off = new Date(asUtc.toLocaleString("en-US", { timeZone: TZ })) - new Date(asUtc.toLocaleString("en-US", { timeZone: "UTC" }));
  return new Date(asUtc - off).toISOString();
}
