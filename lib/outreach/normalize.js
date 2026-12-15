// Normalisation rules from the spec (section 5). Pure functions, no imports, unit tested.

export const FREE_PROVIDERS = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.uk", "ymail.com", "outlook.com", "hotmail.com",
  "hotmail.co.uk", "live.com", "msn.com", "icloud.com", "me.com", "aol.com", "proton.me", "protonmail.com",
  "gmx.com", "mail.com", "zoho.com",
]);

/** https://www.Example.com/shop?x=1  ->  example.com   (null if it does not look like a domain) */
export function normalizeDomain(input) {
  let s = String(input || "").trim().toLowerCase();
  if (!s) return null;
  s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//, "");   // protocol
  s = s.replace(/^[^@/]*@/, "");                   // user@ prefix (if an email was pasted)
  s = s.split(/[/?#]/)[0];                         // path, query, hash
  s = s.replace(/:\d+$/, "").replace(/^www\d*\./, "").replace(/\.+$/, "");
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(s) ? s : null;
}

export function normalizeEmail(input) {
  const s = String(input || "").trim().toLowerCase().replace(/^mailto:/, "").replace(/^<|>$/g, "");
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : null;
}

export const emailDomain = (email) => (email ? email.split("@")[1] : null);
export const isFreeProvider = (domain) => FREE_PROVIDERS.has(domain);

/** Domain used to match a company from an email address, or null for gmail/yahoo/etc. */
export function matchableEmailDomain(email) {
  const d = emailDomain(email);
  return d && !isFreeProvider(d) ? d : null;
}

/**
 * Phone -> E.164. defaultCode like "+92".
 * 0300 1234567 -> +923001234567 ; 00923001234567 -> +923001234567 ; +92 300-1234567 -> +923001234567
 */
export function normalizePhone(input, defaultCode = "+92") {
  let s = String(input || "").trim();
  if (!s) return null;
  const plus = s.startsWith("+");
  s = s.replace(/[^\d]/g, "");
  if (!s) return null;
  const cc = String(defaultCode).replace(/\D/g, "");
  if (plus) { /* already international */ }
  else if (s.startsWith("00")) s = s.slice(2);
  else if (s.startsWith("0")) s = cc + s.slice(1);
  else if (cc && !s.startsWith(cc) && s.length <= 10) s = cc + s;   // bare national number
  return s.length >= 8 && s.length <= 15 ? "+" + s : null;
}

/** Detect what a search box value is. */
export function classifyQuery(q, defaultCode) {
  const email = normalizeEmail(q);
  if (email) return { kind: "email", value: email };
  const raw = String(q || "").trim();
  if (/^[+\d][\d\s()\-+]{6,}$/.test(raw)) {
    const phone = normalizePhone(raw, defaultCode);
    if (phone) return { kind: "phone", value: phone };
  }
  const domain = normalizeDomain(raw);
  if (domain && /\./.test(raw) && !/\s/.test(raw)) return { kind: "domain", value: domain };
  return { kind: "name", value: raw };
}

/** Fill {{name}} {{company}} etc. Unknown placeholders are left as they are. */
export function fillTemplate(text, vars) {
  return String(text || "").replace(/\{\{\s*([\w]+)\s*\}\}/g, (m, k) => (vars[k] != null && vars[k] !== "" ? vars[k] : m));
}

/** Minimal CSV parser (quotes, commas, newlines). Returns array of objects keyed by lowercase header. */
export function parseCsv(text) {
  const rows = []; let row = [], cell = "", q = false;
  const s = String(text || "").replace(/^\uFEFF/, "");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && s[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((c) => c.trim() !== ""));
  if (!head) return [];
  const keys = head.map((h) => h.trim().toLowerCase());
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] || "").trim()])));
}

export const csvEscape = (v) => {
  const s = v == null ? "" : String(v);
  return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};
