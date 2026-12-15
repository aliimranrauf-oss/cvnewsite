import { NextResponse } from "next/server";
import { isAdmin } from "../../../../lib/outreach/auth";
import { getSettings, findMatches, cleanLead } from "../../../../lib/outreach/logic";

export const dynamic = "force-dynamic";

// Live duplicate check used by the Add lead form.
export async function GET(req) {
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorised" }, { status: 401 });
  const p = new URL(req.url).searchParams;
  const s = await getSettings();
  const lead = cleanLead({ website: p.get("website"), email: p.get("email"), whatsapp: p.get("whatsapp") }, s.default_country_code);
  if (!lead.domain && !lead.email && !lead.phone) return NextResponse.json({ matches: [] });
  const matches = await findMatches({ domain: lead.domain, email: lead.email, phone: lead.phone });
  return NextResponse.json({
    matches: matches.map(({ company: c, reason }) => ({ id: c.id, name: c.name, status: c.status, last_contacted_at: c.last_contacted_at, last_channel: c.last_channel, next_followup_at: c.next_followup_at, reason })),
  });
}
