// Single-user admin auth. Supabase Auth checks the password once at login; after that we keep a
// signed, httpOnly cookie (30 days). Only the email in ADMIN_EMAIL is allowed in.
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import crypto from "node:crypto";

const COOKIE = "ot_admin";
const DAYS = 30;
const secret = () => process.env.ADMIN_SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const sign = (payload) => crypto.createHmac("sha256", secret()).update(payload).digest("base64url");

export async function loginWithPassword(email, password) {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  const admin = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  if (!url || !key || !admin || !secret()) return { ok: false, error: "Server not configured (ADMIN_EMAIL / Supabase env vars)." };
  if (String(email).trim().toLowerCase() !== admin) return { ok: false, error: "Wrong email or password." };
  const res = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: "POST", headers: { apikey: key, "content-type": "application/json" },
    body: JSON.stringify({ email: admin, password }), cache: "no-store",
  });
  if (!res.ok) return { ok: false, error: "Wrong email or password." };
  const exp = Date.now() + DAYS * 864e5;
  const payload = `${admin}|${exp}`;
  const jar = await cookies();
  jar.set(COOKIE, `${Buffer.from(payload).toString("base64url")}.${sign(payload)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: DAYS * 86400,
  });
  return { ok: true };
}

export async function logout() { (await cookies()).delete(COOKIE); }

export async function isAdmin() {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw || !secret()) return false;
  const [b64, sig] = raw.split(".");
  if (!b64 || !sig) return false;
  const payload = Buffer.from(b64, "base64url").toString();
  const expected = sign(payload);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  const [email, exp] = payload.split("|");
  return email === (process.env.ADMIN_EMAIL || "").trim().toLowerCase() && Number(exp) > Date.now();
}

/** Call at the top of every admin page and server action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
