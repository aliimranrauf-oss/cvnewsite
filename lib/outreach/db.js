// Server-only Supabase REST helper for the outreach tables (service-role key, never cached).
// Same approach as lib/supabase.js, but supports select/insert/update/delete and returns errors.
const URL_ = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const dbReady = () => Boolean(URL_ && KEY);

async function call(method, path, body, prefer) {
  if (!dbReady()) return { data: null, error: "Supabase env vars missing (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)" };
  try {
    const res = await fetch(`${URL_}/rest/v1/${path}`, {
      method,
      cache: "no-store",
      headers: {
        apikey: KEY, Authorization: `Bearer ${KEY}`,
        ...(body !== undefined ? { "content-type": "application/json" } : {}),
        ...(prefer ? { Prefer: prefer } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    if (!res.ok) { console.error(`outreach db ${method} ${path.split("?")[0]}:`, res.status, text.slice(0, 300)); return { data: null, error: text.slice(0, 300) || String(res.status) }; }
    return { data: text ? JSON.parse(text) : null, error: null };
  } catch (e) {
    console.error("outreach db error:", e.message);
    return { data: null, error: e.message };
  }
}

// PostgREST filter value helper: eq.value with safe encoding.
export const q = (v) => encodeURIComponent(String(v));
export const inList = (arr) => `in.(${arr.map((v) => `"${String(v).replace(/"/g, "")}"`).join(",")})`;

export const select = async (table, query = "") => (await call("GET", `${table}?${query}`)).data || [];
export const selectRaw = (table, query = "") => call("GET", `${table}?${query}`);
export const insert = async (table, row) => { const r = await call("POST", table, row, "return=representation"); return { row: Array.isArray(r.data) ? r.data[0] : r.data, error: r.error }; };
export const insertIgnore = (table, row, onConflict) => call("POST", `${table}?on_conflict=${onConflict}`, row, "resolution=ignore-duplicates,return=representation");
export const update = (table, filter, patch) => call("PATCH", `${table}?${filter}`, patch, "return=representation");
export const remove = (table, filter) => call("DELETE", `${table}?${filter}`);
export async function count(table, filter = "") {
  if (!dbReady()) return 0;
  const res = await fetch(`${URL_}/rest/v1/${table}?select=id&${filter}`, { cache: "no-store", headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, Prefer: "count=exact", Range: "0-0" } });
  const m = (res.headers.get("content-range") || "").match(/\/(\d+)$/);
  return m ? Number(m[1]) : 0;
}
