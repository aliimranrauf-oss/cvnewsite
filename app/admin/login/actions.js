"use server";
import { redirect } from "next/navigation";
import { loginWithPassword, logout } from "../../../lib/outreach/auth";

const hits = new Map(); // light per-instance throttle on top of Supabase's own auth rate limits
export async function loginAction(_prev, fd) {
  const now = Date.now();
  const recent = (hits.get("login") || []).filter((t) => now - t < 15 * 60 * 1000);
  recent.push(now); hits.set("login", recent);
  if (recent.length > 10) return { error: "Too many attempts. Wait 15 minutes." };
  const r = await loginWithPassword(String(fd.get("email") || ""), String(fd.get("password") || ""));
  if (!r.ok) return { error: r.error };
  redirect("/admin/outreach");
}
export async function logoutAction() { await logout(); redirect("/admin/login"); }
