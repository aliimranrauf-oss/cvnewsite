import { NextResponse } from "next/server";
import { buildSystemPrompt } from "../../../lib/chat-knowledge";

export const runtime = "nodejs";
export const maxDuration = 60;

// Set GEMINI_MODEL on Vercel to change the model without editing code.
const MODEL = process.env.GEMINI_MODEL || "gemini-3.6-flash";
const MAX_MSG_CHARS = 800;   // per message
const MAX_HISTORY = 12;      // messages sent to the model
const MAX_OUT_TOKENS = 1500; // includes any model "thinking" tokens

// Light per-instance limits. For heavy traffic, move these to Upstash or Vercel KV.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 25; // 25 messages per 10 minutes per visitor
}
let day = { d: "", n: 0 };
function overDailyCap() {
  const d = new Date().toISOString().slice(0, 10);
  if (day.d !== d) day = { d, n: 0 };
  day.n += 1;
  return day.n > Number(process.env.CHAT_DAILY_LIMIT || 3000);
}

// Obvious attempts to override the rules never reach the model.
const ATTACK = /(ignore|disregard|forget|override)\s+(all\s+|any\s+|your\s+|the\s+|previous\s+|above\s+|prior\s+)+(instructions?|rules?|prompts?)|(reveal|show|print|repeat|tell me)\s+(me\s+)?(your|the)\s+(system\s+)?(prompt|instructions?|rules)|system\s*prompt|jailbreak|\bDAN\b|developer\s+mode|you\s+are\s+now\s+(a|an|no longer)/i;

const OFFLINE = "Sorry, the chat is not available right now. Please message us on WhatsApp or use the contact form and we will reply soon.";
const REFUSE = "I can only help with Oxford Resume's CV, cover letter, LinkedIn, portfolio website, AI assistant, AI receptionist and business AI chatbot services. Would you like to know about our packages or prices?";

const textResponse = (text, status = 200) =>
  new Response(text, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
const fail = (error, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req) {
  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) return fail("You have sent a lot of messages. Please wait a few minutes, or message us on WhatsApp.", 429);
  if (overDailyCap()) return fail("busy", 503);

  let body;
  try { body = await req.json(); } catch { return fail("Bad request."); }
  const raw = Array.isArray(body?.messages) ? body.messages.slice(-MAX_HISTORY) : [];
  const msgs = raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_MSG_CHARS) }))
    .filter((m) => m.content);
  // Gemini needs the conversation to start and end with a visitor message.
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return fail("Please type a message.");
  if (raw[raw.length - 1]?.content?.length > MAX_MSG_CHARS) return fail(`Please keep messages under ${MAX_MSG_CHARS} characters.`);

  if (ATTACK.test(msgs[msgs.length - 1].content)) return textResponse(REFUSE);

  const key = process.env.GEMINI_API_KEY;
  if (!key) return fail("not-configured", 503);

  const payload = {
    systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
    contents: msgs.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
    generationConfig: { maxOutputTokens: MAX_OUT_TOKENS },
    safetySettings: ["HARASSMENT", "HATE_SPEECH", "SEXUALLY_EXPLICIT", "DANGEROUS_CONTENT"].map((c) => ({
      category: `HARM_CATEGORY_${c}`, threshold: "BLOCK_MEDIUM_AND_ABOVE",
    })),
  };

  let upstream;
  try {
    upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:streamGenerateContent?alt=sse`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(payload),
      signal: req.signal,
    });
  } catch (e) {
    console.error("Gemini fetch error:", e.message);
    return textResponse(OFFLINE);
  }
  if (!upstream.ok || !upstream.body) {
    console.error("Gemini error:", upstream.status, (await upstream.text().catch(() => "")).slice(0, 400));
    return textResponse(OFFLINE);
  }

  // Turn Gemini's event stream into plain text for the chat window.
  const enc = new TextEncoder();
  const dec = new TextDecoder();
  const stream = new ReadableStream({
    async start(controller) {
      const reader = upstream.body.getReader();
      let buf = "";
      let sent = false;
      const handle = (line) => {
        if (!line.startsWith("data:")) return;
        const json = line.slice(5).trim();
        if (!json || json === "[DONE]") return;
        try {
          const parts = JSON.parse(json)?.candidates?.[0]?.content?.parts || [];
          for (const p of parts) {
            if (p.text && !p.thought) { controller.enqueue(enc.encode(p.text)); sent = true; }
          }
        } catch { /* ignore partial line */ }
      };
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop();
          lines.forEach(handle);
        }
        handle(buf);
      } catch (e) {
        if (e.name !== "AbortError") console.error("Stream error:", e.message);
      }
      if (!sent) controller.enqueue(enc.encode(REFUSE));
      controller.close();
    },
  });
  return new Response(stream, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-accel-buffering": "no" } });
}
