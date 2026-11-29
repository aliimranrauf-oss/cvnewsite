// Tiny Supabase REST helper (no extra npm package needed, same approach as
// app/api/ats-check/route.js). Server-only: never import from a "use client" file.
const URL_ = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Same schema and table names as the MakeMyStore (MVP) site. See supabase/blog-reviews.sql.
export const TABLES = { blogs: "blogs", reviews: "reviews", enquiries: "enquiries" };

export const hasDb = () => Boolean(URL_ && KEY);
export const hasServiceKey = () => Boolean(URL_ && process.env.SUPABASE_SERVICE_ROLE_KEY);

const headers = (extra = {}) => ({ apikey: KEY, Authorization: `Bearer ${KEY}`, ...extra });

// Returns an array of rows, or null when Supabase is missing or errors.
export async function dbSelect(table, query, revalidate = 300) {
  if (!hasDb()) return null;
  try {
    const res = await fetch(`${URL_}/rest/v1/${table}?${query}`, { headers: headers(), next: { revalidate } });
    if (!res.ok) {
      console.error(`Supabase select ${table} failed:`, res.status);
      return null;
    }
    return await res.json();
  } catch (e) {
    console.error(`Supabase select ${table} error:`, e.message);
    return null;
  }
}

export async function dbInsert(table, row) {
  if (!hasServiceKey()) return { ok: false, reason: "not-configured" };
  try {
    const res = await fetch(`${URL_}/rest/v1/${table}`, {
      method: "POST",
      headers: headers({ "content-type": "application/json", Prefer: "return=minimal" }),
      body: JSON.stringify(row),
    });
    if (!res.ok) console.error(`Supabase insert ${table} failed:`, res.status, await res.text());
    return { ok: res.ok, reason: res.ok ? "" : "failed" };
  } catch (e) {
    console.error(`Supabase insert ${table} error:`, e.message);
    return { ok: false, reason: "failed" };
  }
}
