"use client";
import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { submitReview } from "../app/reviews/actions";
import { REVIEW_SERVICES } from "../lib/reviews";

const input = "w-full rounded-xl border border-line bg-white px-4 py-3 text-base outline-none transition-colors focus:border-emerald";
const labels = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="inline-flex w-full items-center justify-center rounded-full bg-emerald px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink disabled:opacity-60 sm:w-auto">
      {pending ? "Submitting…" : "Submit review"}
    </button>
  );
}

function Field({ label, id, required, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}{required && <span className="text-emerald"> *</span>}
        {hint && <span className="ml-1.5 font-normal text-ink/55">({hint})</span>}
      </label>
      {children}
    </div>
  );
}

export default function ReviewForm() {
  const [state, action] = useActionState(submitReview, { status: "idle" });
  const [rating, setRating] = useState(0);
  const [renderedAt, setRenderedAt] = useState("");
  useEffect(() => setRenderedAt(String(Date.now())), []);

  if (state.status === "success") {
    return (
      <div className="rounded-3xl bg-mint p-8 text-center" role="status">
        <span aria-hidden className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald text-white">
          <svg viewBox="0 0 20 20" fill="none" className="h-6 w-6"><path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <h3 className="mt-4 font-serif text-2xl">Thank you!</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/70">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5">
      {/* Honeypot: hidden from real people */}
      <div aria-hidden style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="hp_field_9k2">Leave this empty</label>
        <input id="hp_field_9k2" name="hp_field_9k2" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="form_rendered_at" value={renderedAt} readOnly />

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Your rating<span className="text-emerald"> *</span></legend>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer p-1">
              <input type="radio" name="rating" value={n} required className="peer sr-only" onChange={() => setRating(n)} aria-label={`${n} out of 5`} />
              <svg viewBox="0 0 24 24" className="h-9 w-9 rounded peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-emerald" fill={n <= rating ? "#b8893b" : "none"} stroke={n <= rating ? "#b8893b" : "#c9d1ca"} strokeWidth="1.5" aria-hidden>
                <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 3.5z" strokeLinejoin="round" />
              </svg>
            </label>
          ))}
          <span className="ml-2 text-sm text-ink/60" aria-live="polite">{labels[rating]}</span>
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" id="name" required><input id="name" name="name" required maxLength={80} autoComplete="name" className={input} /></Field>
        <Field label="Job title or company" id="company" hint="optional"><input id="company" name="company" maxLength={80} className={input} /></Field>
        <Field label="Country" id="country" required><input id="country" name="country" required maxLength={60} autoComplete="country-name" className={input} placeholder="United Arab Emirates" /></Field>
        <Field label="Service" id="service">
          <select id="service" name="service" defaultValue="" className={input}>
            <option value="">Select a service</option>
            {REVIEW_SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Order number" id="order_number" required hint="from your invoice or chat"><input id="order_number" name="order_number" required maxLength={60} className={input} /></Field>
        <Field label="Phone or email" id="contact" required hint="private"><input id="contact" name="contact" required maxLength={120} autoComplete="email" className={input} /></Field>
      </div>

      <Field label="Your review" id="review" required>
        <textarea id="review" name="review" required rows={5} maxLength={1000} className={`${input} resize-none`} placeholder="What was it like working with us? What changed for you?" />
      </Field>

      {state.status === "error" && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{state.message}</p>}

      <Submit />
      <p className="text-xs leading-relaxed text-ink/55">Your order number and contact details stay private. We use them only to confirm you are a real client before your review goes live.</p>
    </form>
  );
}
