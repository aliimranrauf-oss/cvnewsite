"use server";

import { headers } from "next/headers";
import { dbInsert, TABLES } from "../../lib/supabase";
import { ENQUIRY_TYPES, ENQUIRY_SERVICES, ENQUIRY_LEVELS, CONTACT_METHODS } from "../../lib/enquiries";

// Light per-instance rate limit. Replace with Upstash/Vercel KV for production scale.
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
const thanks = { status: "success", message: "Thanks! We have received your message and will reply soon." };
const err = (message) => ({ status: "error", message });

export async function submitEnquiry(_prev, formData) {
  // Bots: filled honeypot or implausibly fast submit. Pretend it worked.
  if (String(formData.get("hp_field_7x1") || "").trim()) return thanks;
  const renderedAt = Number(formData.get("form_rendered_at") || 0);
  if (renderedAt && Date.now() - renderedAt < 1500) return thanks;

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) return err("Too many submissions. Please try again later.");

  const s = (k, max) => String(formData.get(k) || "").trim().slice(0, max);
  const type = s("type", 40), name = s("name", 81), email = s("email", 121), phone = s("phone", 31);
  const service = s("service", 80), level = s("level", 30), role = s("target_role", 121);
  const method = s("contact_method", 20), message = s("message", 2001);

  if (!name || !email || !message) return err("Please fill in your name, email and message.");
  if (name.length > 80 || email.length > 120 || role.length > 120) return err("One of your answers is too long.");
  if (!validEmail(email)) return err("Please enter a valid email address.");
  if (phone && !validPhone(phone)) return err("Please enter a valid phone or WhatsApp number, or leave it empty.");
  if (message.length > 2000) return err("Please keep your message under 2000 characters.");
  if (!ENQUIRY_TYPES.includes(type)) return err("Please choose whether this is an order or a question.");
  if (service && !ENQUIRY_SERVICES.includes(service)) return err("Please choose a service from the list.");
  if (level && !ENQUIRY_LEVELS.includes(level)) return err("Please choose a level from the list.");
  if (method && !CONTACT_METHODS.includes(method)) return err("Please choose how we should reply.");
  if (formData.get("consent") !== "on") return err("Please tick the box to agree to our Privacy Policy.");

  // status is set here, never read from the form.
  const res = await dbInsert(TABLES.enquiries, {
    type, name, email, phone: phone || null, service: service || null, level: level || null,
    target_role: role || null, contact_method: method || null, message, status: "new",
  });
  if (!res.ok) {
    return err(res.reason === "not-configured"
      ? "The form is not available right now. Please email us or message us on WhatsApp instead."
      : "Something went wrong sending your message. Please try again, or email us directly.");
  }
  return thanks;
}
