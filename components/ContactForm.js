"use client";
import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { submitEnquiry } from "../app/contact/actions";
import { ENQUIRY_TYPES, ENQUIRY_SERVICES, ENQUIRY_LEVELS, CONTACT_METHODS } from "../lib/enquiries";

const input = "block w-full min-w-0 max-w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-brand focus:ring-2 focus:ring-brand/15";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="inline-flex w-full items-center justify-center rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink disabled:opacity-60 sm:w-auto sm:min-w-44">
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}

function Field({ label, id, required, hint, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}{required && <span className="text-brand"> *</span>}
        {hint && <span className="ml-1.5 font-normal text-ink/55">({hint})</span>}
      </label>
      {children}
    </div>
  );
}

export default function ContactForm() {
  const [state, action] = useActionState(submitEnquiry, { status: "idle" });
  const [renderedAt, setRenderedAt] = useState("");
  useEffect(() => setRenderedAt(String(Date.now())), []);

  if (state.status === "success") {
    return (
      <div className="rounded-3xl bg-mint p-8 text-center" role="status">
        <span aria-hidden className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand text-white">
          <svg viewBox="0 0 20 20" fill="none" className="h-6 w-6"><path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <h3 className="mt-4 font-serif text-2xl">Message sent</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/70">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="relative space-y-5">
      {/* Honeypot: hidden from real people */}
      <div aria-hidden style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="hp_field_7x1">Leave this empty</label>
        <input id="hp_field_7x1" name="hp_field_7x1" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="form_rendered_at" value={renderedAt} readOnly />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        <Field label="I want to" id="type" required>
          <select id="type" name="type" required defaultValue={ENQUIRY_TYPES[0]} className={input}>
            {ENQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Service" id="service">
          <select id="service" name="service" defaultValue="" className={input}>
            <option value="">Select a service</option>
            {ENQUIRY_SERVICES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Career level" id="level" hint="optional">
          <select id="level" name="level" defaultValue="" className={input}>
            <option value="">Select a level</option>
            {ENQUIRY_LEVELS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Target job title" id="target_role" hint="optional"><input id="target_role" name="target_role" maxLength={120} className={input} placeholder="e.g. Project Manager" /></Field>
        <Field label="Your name" id="name" required><input id="name" name="name" required maxLength={80} autoComplete="name" className={input} /></Field>
        <Field label="Email" id="email" required><input id="email" name="email" type="email" required maxLength={120} autoComplete="email" className={input} /></Field>
        <Field label="Phone or WhatsApp" id="phone" hint="optional"><input id="phone" name="phone" type="tel" maxLength={30} autoComplete="tel" className={input} placeholder="+44 7000 000000" /></Field>
        <Field label="Best way to reply" id="contact_method" hint="optional">
          <select id="contact_method" name="contact_method" defaultValue="" className={input}>
            <option value="">No preference</option>
            {CONTACT_METHODS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
      </div>

      <Field label="Your message" id="message" required>
        <textarea id="message" name="message" required rows={6} maxLength={2000} className={`${input} resize-none`} placeholder="Tell us what you need, the job you are aiming for and any deadline. Please do not paste sensitive documents here; we will ask for your CV by email or WhatsApp." />
      </Field>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-ink/70">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-brand" />
        <span>I agree to my details being used to reply to this message, as described in the <a href="/privacy" className="font-semibold text-brand hover:underline">Privacy Policy</a>.</span>
      </label>

      {state.status === "error" && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{state.message}</p>}

      <Submit />
    </form>
  );
}
