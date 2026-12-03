import { NextResponse } from "next/server";
import { dbInsert, TABLES } from "../../../../lib/supabase";
import { site } from "../../../../lib/site";

export const runtime = "nodejs";

const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}
const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const validPhone = (v) => /^[+]?[\d\s()-]{7,20}$/.test(v);
const fail = (error, status = 400) => NextResponse.json({ error }, { status });

// Optional email alert through Resend. Needs RESEND_API_KEY and LEAD_ALERT_EMAIL on Vercel.
async function alertEmail(lead) {
  const key = process.env.RESEND_API_KEY, to = process.env.LEAD_ALERT_EMAIL;
  if (!key || !to) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
        to: [to],
        reply_to: lead.email,
        subject: `New chat lead: ${lead.name}`,
        text: `Name: ${lead.name}\nEmail: ${lead.email}\nPhone: ${lead.phone || "-"}\n\nChat summary:\n${lead.note}`,
      }),
    });
    if (!res.ok) console.error("Resend failed:", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("Resend error:", e.message);
    return false;
  }
}

export async function POST(req) {
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  let b;
  try { b = await req.json(); } catch { return fail("Bad request."); }

  // Bots: filled honeypot or implausibly fast submit. Pretend it worked.
  if (String(b.hp || "").trim()) return NextResponse.json({ ok: true });
  if (b.renderedAt && Date.now() - Number(b.renderedAt) < 1500) return NextResponse.json({ ok: true });
  if (limited(ip)) return fail("Too many submissions. Please try again later or email us.", 429);

  const s = (v, max) => String(v || "").trim().slice(0, max);
  const name = s(b.name, 80), email = s(b.email, 120), phone = s(b.phone, 30), note = s(b.note, 1500);
  if (!name || !email) return fail("Please enter your name and email.");
  if (!validEmail(email)) return fail("Please enter a valid email address.");
  if (phone && !validPhone(phone)) return fail("Please enter a valid phone or WhatsApp number, or leave it empty.");
  if (b.consent !== true) return fail("Please tick the box to agree to the Privacy Policy.");

  const lead = { name, email, phone, note: note || "(no chat summary)" };
  const saved = await dbInsert(TABLES.enquiries, {
    type: "Ask a question", name, email, phone: phone || null, service: null, level: null,
    target_role: null, contact_method: phone ? "WhatsApp" : "Email",
    message: `[Website chat lead]\n${lead.note}`.slice(0, 2000), status: "new",
  });
  const emailed = await alertEmail(lead);
  if (!saved.ok && !emailed) return fail("We could not save your details just now. Please email us or use WhatsApp.", 503);
  return NextResponse.json({ ok: true });
}
