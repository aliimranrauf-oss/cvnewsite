import { NextResponse } from "next/server";
import { isAdmin } from "../../../../lib/outreach/auth";
import { syncGmail } from "../../../../lib/outreach/gmail";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Called by Supabase pg_cron every 10 min (header x-cron-secret) and by the "Sync now" button (admin cookie).
async function run(req) {
  const secret = process.env.OUTREACH_CRON_SECRET;
  const okCron = secret && req.headers.get("x-cron-secret") === secret;
  if (!okCron && !(await isAdmin())) return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  return NextResponse.json(await syncGmail());
}
export const POST = run;
export const GET = run;
