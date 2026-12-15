// Read-only Gmail sync. Reuses the Google OAuth client + refresh token you already have on your other
// site (same Gmail account), passed in as env vars. No OAuth screen is built here. The app never sends email.
import { select, insert, update, inList, q } from "./db";
import { getSettings, recordOutbound, addContact } from "./logic";
import { normalizeEmail, matchableEmailDomain } from "./normalize";
import { ACTIVE, looksLikeOptOut } from "./constants";
import { logActivity } from "./activity";

const env = (...k) => k.map((n) => process.env[n]).find(Boolean);
const CID = () => env("GMAIL_CLIENT_ID", "GOOGLE_CLIENT_ID");
const CSEC = () => env("GMAIL_CLIENT_SECRET", "GOOGLE_CLIENT_SECRET");
const RTOK = () => env("GMAIL_REFRESH_TOKEN", "GOOGLE_REFRESH_TOKEN");
export const gmailConfigured = () => Boolean(CID() && CSEC() && RTOK());

async function accessToken() {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: CID(), client_secret: CSEC(), refresh_token: RTOK(), grant_type: "refresh_token" }),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(j.error_description || j.error || "Token refresh failed"), { reconnect: true });
  return j.access_token;
}

// Gmail GET with retry + exponential backoff on 429 / 5xx.
async function g(token, path) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/${path}`, { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" });
    if (res.ok) return res.json();
    if (res.status === 429 || res.status >= 500) { await new Promise((r) => setTimeout(r, 600 * 2 ** i)); continue; }
    const t = await res.text();
    throw Object.assign(new Error(`Gmail ${res.status}: ${t.slice(0, 160)}`), { reconnect: res.status === 401 || res.status === 403 });
  }
  throw new Error("Gmail kept failing (rate limit?)");
}

async function listIds(token, query, maxPages = 4) {
  const out = []; let pageToken = "";
  for (let p = 0; p < maxPages; p++) {
    const j = await g(token, `messages?q=${encodeURIComponent(query)}&maxResults=200${pageToken ? `&pageToken=${pageToken}` : ""}`);
    out.push(...(j.messages || []));
    if (!j.nextPageToken) break;
    pageToken = j.nextPageToken;
  }
  return out; // [{id, threadId}]
}

// ---------- parsing ----------
const b64 = (s) => Buffer.from(s || "", "base64url").toString("utf8");
const hdr = (m, name) => (m.payload?.headers || []).find((h) => h.name.toLowerCase() === name)?.value || "";
const emails = (v) => [...new Set((String(v).match(/[\w.+'-]+@[\w-]+(?:\.[\w-]+)+/g) || []).map((e) => e.toLowerCase()))];

function findPart(p, mime) {
  if (!p) return null;
  if (p.mimeType === mime && p.body?.data) return p.body.data;
  for (const c of p.parts || []) { const r = findPart(c, mime); if (r) return r; }
  return null;
}
function plainBody(m) {
  let t = findPart(m.payload, "text/plain");
  t = t ? b64(t) : (findPart(m.payload, "text/html") ? b64(findPart(m.payload, "text/html")).replace(/<(style|script)[\s\S]*?<\/\1>/gi, "").replace(/<br\s*\/?>|<\/p>|<\/div>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&") : (m.snippet || ""));
  t = t.replace(/\r/g, "");
  t = t.split(/\n(?:On .{5,250}?wrote:|-{2,} ?Original Message ?-{2,}|_{8,}|From: .+\n(?:Sent|Date): )/s)[0];       // quoted history
  t = t.split("\n").filter((l, i, a) => !(l.startsWith(">") )).join("\n");
  return t.trim().slice(0, 20000);
}
const isBounce = (m) => /mailer-daemon|postmaster/i.test(hdr(m, "from")) || /delivery status notification|undeliverable|delivery has failed|failure notice|mail delivery (failed|subsystem)|returned mail/i.test(hdr(m, "subject"));
const isAutoReply = (m) => /auto-(replied|generated)/i.test(hdr(m, "auto-submitted")) || /out of office|automatic reply|auto-?reply|autoreply|away from (the )?office/i.test(hdr(m, "subject"));

// ---------- sync ----------
export async function syncGmail({ days = 30 } = {}) {
  if (!gmailConfigured()) return { ok: false, error: "Gmail env vars not set (GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN)." };
  const s = await getSettings();
  const senders = (s.sender_addresses || []).map((a) => a.toLowerCase());
  if (!senders.length) return { ok: false, error: "Add your sender address(es) in Outreach > Settings first." };
  const started = new Date();
  const stats = { outbound: 0, inbound: 0, bounces: 0, created: 0 };
  try {
    const token = await accessToken();
    const since = s.gmail_last_sync_at ? Math.floor(new Date(s.gmail_last_sync_at).getTime() / 1000) - 900 : Math.floor(Date.now() / 1000) - days * 86400;

    // 1) outbound: only mail carrying the Outreach label
    const labelled = await listIds(token, `label:"${s.gmail_label}" after:${since}`);
    const known = async (ids) => new Set((ids.length ? await select("ot_messages", `select=gmail_message_id&gmail_message_id=${inList(ids)}`) : []).map((r) => r.gmail_message_id));
    const have1 = await known(labelled.map((x) => x.id));
    for (const { id } of labelled.filter((x) => !have1.has(x.id))) {
      const m = await g(token, `messages/${id}?format=full`);
      const from = emails(hdr(m, "from"))[0];
      if (!senders.includes(from)) continue;
      await handleOutbound(m, s, stats);
    }

    // 2) inbound: ids only (no content read) -> keep only threads we already track -> fetch those messages
    const tracked = await select("ot_messages", `select=company_id,gmail_thread_id&direction=eq.outbound&gmail_thread_id=not.is.null&sent_at=gte.${new Date(Date.now() - 60 * 864e5).toISOString()}`);
    const threadCompany = new Map(tracked.map((r) => [r.gmail_thread_id, r.company_id]));
    if (threadCompany.size) {
      const recent = await listIds(token, `after:${since} -in:sent -in:drafts`);
      const mine = recent.filter((x) => threadCompany.has(x.threadId));
      const have2 = await known(mine.map((x) => x.id));
      for (const { id, threadId } of mine.filter((x) => !have2.has(x.id))) {
        const m = await g(token, `messages/${id}?format=full`);
        if (senders.includes(emails(hdr(m, "from"))[0])) continue;
        await handleInbound(m, threadCompany.get(threadId), s, stats);
      }
    }
    await update("ot_settings", "id=eq.1", { gmail_last_sync_at: started.toISOString(), gmail_error: null });
    return { ok: true, ...stats };
  } catch (e) {
    console.error("gmail sync failed:", e.message);
    await update("ot_settings", "id=eq.1", { gmail_error: e.reconnect ? `Reconnect Gmail: ${e.message}` : e.message });
    return { ok: false, error: e.message, reconnect: Boolean(e.reconnect) };
  }
}

async function handleOutbound(m, s, stats) {
  const sentAt = new Date(Number(m.internalDate)).toISOString();
  const tos = emails(hdr(m, "to")).map(normalizeEmail).filter(Boolean);
  const to = tos[0];
  if (!to) return;
  let contactRows = await select("ot_contacts", `type=eq.email&value=eq.${q(to)}`);
  let company = null;
  if (contactRows[0]) [company] = await select("ot_companies", `id=eq.${contactRows[0].company_id}`);
  const dom = matchableEmailDomain(to);
  if (!company && dom) [company] = await select("ot_companies", `domain=eq.${q(dom)}`);
  if (!company) {
    const { row } = await insert("ot_companies", { name: dom || to.split("@")[0], domain: dom, status: "contacted" });
    company = row; stats.created++;
    if (!company) return;
  }
  const contactId = await addContact(company.id, "email", to);
  const sameThread = await select("ot_messages", `select=id&company_id=eq.${company.id}&direction=eq.outbound&gmail_thread_id=eq.${q(m.threadId)}&limit=1`);
  // If the same email was already marked "sent" by hand from the Follow-up button, upgrade that row instead of adding a duplicate.
  const manual = await select("ot_messages", `select=id&company_id=eq.${company.id}&direction=eq.outbound&channel=eq.email&source=eq.manual&gmail_message_id=is.null&sent_at=gte.${encodeURIComponent(new Date(new Date(sentAt).getTime() - 6 * 36e5).toISOString())}&order=sent_at.desc&limit=1`);
  if (manual[0]) {
    await update("ot_messages", `id=eq.${manual[0].id}`, { subject: hdr(m, "subject"), body: plainBody(m), sent_at: sentAt, source: "gmail_sync", gmail_message_id: m.id, gmail_thread_id: m.threadId, contact_id: contactId });
    stats.outbound++;
    return;
  }
  const extra = tos.length > 1 ? `[Also sent to: ${tos.slice(1).join(", ")}]\n\n` : "";
  const r = await recordOutbound(company, s, {
    channel: "email", subject: hdr(m, "subject"), body: extra + plainBody(m), sentAt, source: "gmail_sync",
    contactId, gmailMessageId: m.id, gmailThreadId: m.threadId, followup: sameThread.length > 0,
  });
  if (r.ok) stats.outbound++;
}

async function handleInbound(m, companyId, s, stats) {
  const [company] = await select("ot_companies", `id=eq.${companyId}`);
  if (!company) return;
  const sentAt = new Date(Number(m.internalDate)).toISOString();
  const bounce = isBounce(m), auto = !bounce && isAutoReply(m);
  const from = emails(hdr(m, "from"))[0];
  const { error } = await insert("ot_messages", {
    company_id: company.id, channel: "email", direction: "inbound", subject: hdr(m, "subject"), body: plainBody(m),
    sent_at: sentAt, source: "gmail_sync", gmail_message_id: m.id, gmail_thread_id: m.threadId,
  });
  if (error) return;
  stats.inbound++;
  if (company.status === "do_not_contact") return;
  if (bounce) {
    stats.bounces++;
    await update("ot_companies", `id=eq.${company.id}`, { status: "bad_email", status_changed_at: new Date().toISOString(), next_followup_at: null, unread_reply: true, updated_at: new Date().toISOString() });
  } else if (auto) {
    const note = `${company.notes ? company.notes + "\n" : ""}Out-of-office auto-reply received ${sentAt.slice(0, 10)}; follow-up date kept.`;
    await update("ot_companies", `id=eq.${company.id}`, { notes: note, updated_at: new Date().toISOString() });
  } else {
    // A lead already in a live pipeline stage keeps its stage and follow-up date; anything else becomes "replied".
    const live = ["interested", "demo_requested", "proposal_sent", "negotiation"].includes(company.status);
    await update("ot_companies", `id=eq.${company.id}`, live
      ? { unread_reply: true, updated_at: new Date().toISOString() }
      : { status: "replied", status_changed_at: new Date().toISOString(), next_followup_at: null, unread_reply: true, updated_at: new Date().toISOString() });
    if (!live && company.status !== "replied") await logActivity(company.id, "status_change", null, { data: { from: company.status, to: "replied" }, body: "Reply received" });
    if (looksLikeOptOut(plainBody(m))) await logActivity(company.id, "optout_flag", null, { body: "The reply may be an opt-out request. Review it and mark Do not contact if so." });
    if (from && !(await select("ot_contacts", `type=eq.email&value=eq.${q(from)}`)).length) await addContact(company.id, "email", from);
  }
}
