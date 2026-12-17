import { csvEscape } from "./normalize";
import { SERVICES } from "./constants";

// Other header spellings people use -> our column names.
const ALIAS = { company: "name", company_name: "name", domain: "website", url: "website", e_mail: "email", email_address: "email", phone: "whatsapp", mobile: "whatsapp", whatsapp_number: "whatsapp", contact: "contact_name", contact_person: "contact_name", service: "services", value: "quote_value", note: "notes" };

export const normalizeRow = (r) => Object.fromEntries(Object.entries(r).map(([k, v]) => { const key = k.replace(/[\s-]+/g, "_"); return [ALIAS[key] || key, v]; }));

/** Optional ot_companies columns found in an imported row. */
export function extraFields(r) {
  const text = (k, max) => String(r[k] || "").trim().slice(0, max) || null;
  const temperature = String(r.temperature || "").trim().toLowerCase();
  const value = Number(String(r.quote_value || "").replace(/,/g, ""));
  const wanted = String(r.services || "").split(/[;|,]/).map((x) => x.trim().toLowerCase());
  return {
    contact_name: text("contact_name", 120), country: text("country", 80), industry: text("industry", 120), next_action: text("next_action", 300),
    source: text("source", 60) || "CSV import", services: SERVICES.filter((s) => wanted.includes(s.toLowerCase())),
    temperature: ["hot", "warm", "cold"].includes(temperature) ? temperature : null,
    quote_value: value > 0 && value < 1e10 ? value : null,
  };
}

/** PDF text -> CSV. One lead per line that has an email, website or phone number. */
export function linesToCsv(lines) {
  const rows = [];
  for (const line of lines) {
    let rest = line;
    const take = (re) => { const m = rest.match(re)?.[0] || ""; if (m) rest = rest.replace(m, " "); return m.trim(); };
    const email = take(/[\w.+-]+@[\w-]+(\.[\w-]+)+/);
    const website = take(/(https?:\/\/)?(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}(\/\S*)?/i);
    const phone = take(/\+?\d[\d\s()-]{7,}\d/);
    if (!email && !website && !phone) continue;
    const name = rest.replace(/[|,;:\t]+/g, " ").replace(/\s+/g, " ").trim();
    rows.push([name, website, email, phone].map(csvEscape).join(","));
  }
  return rows.length ? ["name,website,email,whatsapp", ...rows].join("\n") : "";
}
