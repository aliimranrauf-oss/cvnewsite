// Sends one email through the Gmail API as one of your own "Send As" addresses. Server-only.
// Needs a refresh token whose scopes include https://www.googleapis.com/auth/gmail.send
// (plus gmail.readonly for the reply sync). You can use the same token for both, or set GMAIL_SEND_REFRESH_TOKEN separately.
const env = (...k) => k.map((n) => process.env[n]).find(Boolean);
const CID = () => env("GMAIL_CLIENT_ID", "GOOGLE_CLIENT_ID");
const CSEC = () => env("GMAIL_CLIENT_SECRET", "GOOGLE_CLIENT_SECRET");
const RTOK = () => env("GMAIL_SEND_REFRESH_TOKEN", "GMAIL_REFRESH_TOKEN", "GOOGLE_REFRESH_TOKEN");
export const sendConfigured = () => Boolean(CID() && CSEC() && RTOK());

export const EMAIL_RE = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;
const oneLine = (v) => String(v || "").replace(/[\r\n]+/g, " ").trim();
const encWord = (s) => (/^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${Buffer.from(s, "utf8").toString("base64")}?=`);

export function buildRaw({ from, to, cc, subject, body }) {
  const b64 = Buffer.from(String(body).replace(/\r?\n/g, "\r\n"), "utf8").toString("base64").replace(/(.{76})/g, "$1\r\n");
  const head = [`From: ${oneLine(from)}`, `To: ${oneLine(to)}`, cc ? `Cc: ${oneLine(cc)}` : null, `Subject: ${encWord(oneLine(subject))}`,
    "MIME-Version: 1.0", 'Content-Type: text/plain; charset="UTF-8"', "Content-Transfer-Encoding: base64"].filter(Boolean).join("\r\n");
  return Buffer.from(`${head}\r\n\r\n${b64}`, "utf8").toString("base64url");
}

async function accessToken() {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: CID(), client_secret: CSEC(), refresh_token: RTOK(), grant_type: "refresh_token" }),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Google sign-in failed: ${j.error_description || j.error || res.status}. The refresh token may have expired.`);
  return j.access_token;
}

/** Returns { id, threadId }. Throws Error with a human-readable message. */
export async function sendViaGmail({ from, to, cc, subject, body, threadId }) {
  const token = await accessToken();
  const res = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST", headers: { Authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ raw: buildRaw({ from, to, cc, subject, body }), ...(threadId ? { threadId } : {}) }),
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) {
    const t = await res.text();
    if (res.status === 403 || res.status === 401) throw new Error("Gmail refused to send. The token needs the gmail.send permission (see SALES_UPGRADE.md, step 3).");
    throw new Error(`Gmail error ${res.status}: ${t.slice(0, 160)}`);
  }
  return res.json();
}
