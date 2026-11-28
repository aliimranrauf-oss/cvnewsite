import { NextResponse } from "next/server";
import { fileToText, MAX_BYTES } from "../../../lib/extract";
import { scoreCv } from "../../../lib/ats";

export const runtime = "nodejs";
export const maxDuration = 60;

// Light per-instance rate limit. Swap for Upstash/Vercel KV before heavy traffic.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 6;
}

async function saveLead(lead) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  try {
    await fetch(`${url}/rest/v1/ats_leads`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "content-type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(lead),
    });
  } catch (e) {
    console.error("Lead save failed:", e.message);
  }
}

const fail = (error, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req) {
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) return fail("You have reached the hourly limit. Please try again later or message us on WhatsApp.", 429);

  let form;
  try { form = await req.formData(); } catch { return fail("Could not read the form. Please try again."); }

  const str = (k, max = 200) => String(form.get(k) || "").trim().slice(0, max);
  const name = str("name", 100);
  const email = str("email", 160);
  const whatsapp = str("whatsapp", 30);
  const role = str("role", 120);
  const jobAd = str("jobAd", 6000);
  if (!name) return fail("Enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Enter a valid email address.");
  if (form.get("consent") !== "true") return fail("Please tick the box so we can email your report.");

  let text = str("text", 20000);
  const file = form.get("file");
  if (file && typeof file === "object" && file.size > 0) {
    if (file.size > MAX_BYTES) return fail("That file is over 4 MB. Upload a smaller file or paste the text.");
    try { text = await fileToText(file); } catch (e) { return fail(e.message || "We could not read that file."); }
  }
  text = text.replace(/\s+\n/g, "\n").trim().slice(0, 15000);
  if (text.length < 200) return fail("We could not find enough text. If your PDF is a scan or image, paste the text instead.");

  const result = await scoreCv({ text, role, jobAd });
  await saveLead({ name, email, whatsapp: whatsapp || null, role: role || null, score: result.score, engine: result.engine });
  return NextResponse.json(result);
}
