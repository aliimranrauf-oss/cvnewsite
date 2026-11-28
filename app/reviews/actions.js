"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { dbInsert, TABLES } from "../../lib/supabase";
import { REVIEW_SERVICES } from "../../lib/reviews";

// false = new reviews wait as 'pending' until you set status to 'approved' in
// Supabase (Table Editor, reviews). Recommended, because the order number is
// not checked against anything automatically.
const AUTO_APPROVE = false;

// Light per-instance rate limit (same idea as the ATS checker route).
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const validContact = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^[+]?[\d\s()-]{7,20}$/.test(v);
const thanks = { status: "success", message: "Thanks for your review!" };
const err = (message) => ({ status: "error", message });

export async function submitReview(_prev, formData) {
  // Bots: filled honeypot or implausibly fast submit. Pretend it worked.
  if (String(formData.get("hp_field_9k2") || "").trim()) return thanks;
  const renderedAt = Number(formData.get("form_rendered_at") || 0);
  if (renderedAt && Date.now() - renderedAt < 1500) return thanks;

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) return err("Too many submissions. Please try again later.");

  const s = (k, max) => String(formData.get(k) || "").trim().slice(0, max);
  const name = s("name", 81), company = s("company", 81), country = s("country", 61);
  const service = s("service", 60), review = s("review", 1001), orderNumber = s("order_number", 61), contact = s("contact", 121);
  const rating = Number(s("rating", 2));

  if (!name || !country || !review) return err("Please fill in your name, country and review.");
  if (name.length > 80 || company.length > 80 || country.length > 60) return err("One of your answers is too long.");
  if (!orderNumber) return err("Please enter your order number.");
  if (!contact || !validContact(contact)) return err("Please enter a valid phone number or email address.");
  if (review.length > 1000) return err("Please keep your review under 1000 characters.");
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return err("Please choose a rating from 1 to 5.");
  if (service && !REVIEW_SERVICES.includes(service)) return err("Please choose a service from the list.");

  // status is set here, never read from the form.
  const res = await dbInsert(TABLES.reviews, {
    name, company: company || null, country, service: service || null, rating, review,
    status: AUTO_APPROVE ? "approved" : "pending", order_number: orderNumber, contact,
  });
  if (!res.ok) {
    return err(res.reason === "not-configured"
      ? "Reviews are not available right now. Please message us on WhatsApp instead."
      : "Something went wrong saving your review. Please try again in a moment.");
  }
  if (AUTO_APPROVE) { revalidatePath("/"); revalidatePath("/reviews"); }
  return {
    status: "success",
    message: AUTO_APPROVE ? "Your review is live. Thanks for sharing your experience!" : "Thanks! Your review was received and will appear once we have confirmed your order.",
  };
}
