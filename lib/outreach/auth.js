// Team admin auth (2+ people). Supabase Auth checks the password once at login; after that we keep a
// signed, httpOnly cookie (30 days). Only emails listed in ADMIN_EMAILS (comma separated; ADMIN_EMAIL still works)
// can enter, even if someone else had a Supabase account.
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import crypto from "node:crypto";
import { select, insert } from "./db";

const COOKIE = "ot_admin";
const DAYS = 30;
const secret = () => process.env.ADMIN_SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const sign = (payload) => crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
export const allowedEmails = () => (process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || "").split(/[\s,;]+/).map((e) => e.trim().toLowerCase()).filter(Boolean);

// Roles: the owner (support@oxfordresume.com by default, override with OWNER_EMAIL) is the Admin.
// Everyone else in ADMIN_EMAILS is a Worker: they can add leads, email and follow up, but cannot delete leads,
// change settings or see the full activity log.
export const OWNER_EMAIL = (process.env.OWNER_EMAIL || "support@oxfordresume.com").trim().toLowerCase();
export const roleOf = (email) => (String(email || "").trim().toLowerCase() === OWNER_EMAIL ? "admin" : "worker");
export const roleLabel = (email) => (roleOf(email) === "admin" ? "Admin" : "Worker");

export async function loginWithPassword(email, password) {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  const who = String(email).trim().toLowerCase();
  if (!url || !key || !allowedEmails().length || !secret()) return { ok: false, error: "Server not configured (ADMIN_EMAILS / Supabase env vars)." };
  if (!allowedEmails().includes(who)) return { ok: false, error: "Wrong email or password." };
  const res = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: "POST", headers: { apikey: key, "content-type": "application/json" },
    body: JSON.stringify({ email: who, password }), cache: "no-store",
  });
  if (!res.ok) return { ok: false, error: "Wrong email or password." };
  const exp = Date.now() + DAYS * 864e5;
  const payload = `${who}|${exp}`;
  const jar = await cookies();
  jar.set(COOKIE, `${Buffer.from(payload).toString("base64url")}.${sign(payload)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: DAYS * 86400,
  });
  return { ok: true };
}

export async function logout() { (await cookies()).delete(COOKIE); }

/** Email of the signed-in team member, or null. */
export async function sessionEmail() {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw || !secret()) return null;
  const [b64, sig] = raw.split(".");
  if (!b64 || !sig) return null;
  const payload = Buffer.from(b64, "base64url").toString();
  const expected = sign(payload);
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  const [email, exp] = payload.split("|");
  return allowedEmails().includes(email) && Number(exp) > Date.now() ? email : null;
}

/** True when the signed-in person is the Admin (owner). */
export async function isOwner() { return roleOf(await sessionEmail()) === "admin"; }

export async function isAdmin() { return Boolean(await sessionEmail()); }

/** Call at the top of every admin page and server action. */
export async function requireAdmin() {
  const email = await sessionEmail();
  if (!email) redirect("/admin/login");
  return email;
}

/** The signed-in team member as a row of ot_team ({id, email, name}). Created on first use. Cached per request. */
export const getActor = cache(async function getActor() {
  const email = await sessionEmail();
  if (!email) return null;
  const row = (await getTeam()).find((x) => x.email === email); // same request as the team list, no extra round trip
  if (row) return row;
  const pretty = email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
  const { row: created } = await insert("ot_team", { email, name: pretty });
  if (created) return created;
  const [again] = await select("ot_team", `email=eq.${encodeURIComponent(email)}`);
  return again || { id: null, email, name: pretty };
});

export const getTeam = cache(async function getTeam() { return select("ot_team", "order=created_at.asc"); });
