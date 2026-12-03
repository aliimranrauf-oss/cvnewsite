import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Temporary check page: open https://oxfordresume.com/api/chat/status
// Shows only yes/no, never the key itself. You can delete this file once the chat works.
export async function GET() {
  const key = process.env.GEMINI_API_KEY || "";
  return NextResponse.json({
    geminiKeyFound: key.length > 0,
    keyLooksValid: key.startsWith("AIza") && key.length > 30,
    hasSpacesOrQuotes: /\s|["']/.test(key),
    model: process.env.GEMINI_MODEL || "gemini-3.6-flash (default)",
    environment: process.env.VERCEL_ENV || "unknown",
  });
}
