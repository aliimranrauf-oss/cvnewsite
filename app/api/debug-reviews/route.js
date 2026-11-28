import { NextResponse } from "next/server";

// TEMPORARY diagnostic. Delete this file after fixing reviews.
// Shows only yes/no and status codes, never the keys themselves.
export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  let host = null;
  try { host = url ? new URL(url).host : null; } catch { host = "INVALID URL"; }

  const out = {
    hasUrl: Boolean(url),
    urlHost: host,
    hasServiceKey: Boolean(service),
    serviceKeyFormat: !service ? null : service.startsWith("eyJ") ? "legacy JWT (good)" : service.startsWith("sb_secret") ? "sb_secret (may not work, use legacy service_role)" : "unknown format",
    hasAnonKey: Boolean(anon),
    keyUsedForReviews: service ? "service" : anon ? "anon (reviews will be EMPTY)" : "none",
    tests: {},
  };

  const key = service || anon;
  if (url && key && host !== "INVALID URL") {
    for (const [name, table, q] of [
      ["reviews", "reviews", "select=id&status=eq.approved"],
      ["blogs", "blogs", "select=id&is_live=eq.true"],
    ]) {
      try {
        const res = await fetch(`${url}/rest/v1/${table}?${q}`, { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store" });
        const body = await res.json().catch(() => null);
        out.tests[name] = { httpStatus: res.status, rows: Array.isArray(body) ? body.length : null, error: Array.isArray(body) ? null : body?.message || body?.hint || null };
      } catch (e) {
        out.tests[name] = { error: e.message };
      }
    }
  }
  return NextResponse.json(out);
}
