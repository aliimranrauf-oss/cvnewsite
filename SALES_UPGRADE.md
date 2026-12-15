# Sales upgrade: setup and how it works

The Outreach tracker is now a small shared sales system for two people. Same URL (`/admin/outreach`), same Supabase project, same design. Nothing was removed.

## What is new
| Area | What you get |
|---|---|
| Team | Two logins, names on every email/note/assignment, lead owner, "Mine / Everyone / Unassigned" filters |
| Pipeline | 14 statuses incl. Demo requested, Proposal sent, Negotiation, Won, Lost. Status history is kept in the timeline. New **Leads** page with stage counts + filters |
| Lead profile | Contact name, country, industry, source, services, deal value, next action, owner |
| Timeline | Emails, replies, internal notes, meetings, calls, demos, status changes, assignments, who did each |
| Send from dashboard | Composer on every lead. Sends through your Gmail, saves to the timeline, replies are tracked by the existing sync. Always "Review & send" then "Yes, send" |
| AI assistant | Write a draft from a one-line instruction, reply to the latest email, follow-up from the thread, rewrite, fix grammar, shorter, more persuasive, subject ideas. Text only: it never sends and never agrees prices or dates |
| Templates | Categories + service, duplicate, 9 starter templates for AI chatbot / AI receptionist / follow-ups / demo / pricing / proposal / thank-you |
| Follow-ups | Overdue + due today + next 7 days. Live deals (interested → negotiation) keep a follow-up date so they are never forgotten. Rule-based "what to do next" hints on each lead |
| Enquiries | Website orders, questions and chat leads now have an admin screen. "Convert to lead" for business enquiries |
| Safeguards | Do-not-contact list (checked before every send), hard daily limit, warning if your partner already emailed the lead in the last 48 h, opt-out line, possible opt-out replies are flagged |
| Stats | Sales overview (total/new/contacted/interested/due/overdue/proposals/won/lost/emails/response rate/conversion), stage funnel, per-person table, filters. Old weekly stats are kept below |

Your existing leads, messages, templates and the "Follow up 1/2/3" auto-pick work exactly as before.

## Setup (about 20 minutes)

### 1. Database
Supabase > SQL editor > run `supabase/sales-upgrade.sql` once. It is safe to re-run. (Run `supabase/outreach.sql` first only if you have not before.)

### 2. Second login
- Supabase > Authentication > Users > **Add user** for your partner (email + password).
- Vercel > Environment variables: add `ADMIN_EMAILS` = `you@example.com, partner@example.com` (comma separated). The old `ADMIN_EMAIL` still works if you prefer to keep it.
- Redeploy. Each person is added to the Team list automatically at first login. Rename them under Settings > Team.

### 3. Sending from the dashboard (Gmail)
Your current Gmail token is read-only. To send you need a token that also has the **gmail.send** scope:
1. Google Cloud Console > your OAuth client (the one already used). Make sure the Gmail API is enabled.
2. Create a new refresh token with scopes `https://www.googleapis.com/auth/gmail.readonly` and `https://www.googleapis.com/auth/gmail.send` (for example with the Google OAuth Playground using your own client ID and secret).
3. Put it in Vercel as `GMAIL_REFRESH_TOKEN` (replace the old one) or, to keep the old one for reading, as `GMAIL_SEND_REFRESH_TOKEN`.
4. **Important:** if the OAuth consent screen is in "Testing", Google expires refresh tokens after 7 days. Set it to "In production" (for your own use the "unverified app" warning is fine) or use a Google Workspace internal app.
5. Settings > Sender addresses: your Gmail "Send As" address(es). The address must exist in Gmail > Settings > Accounts > Send mail as.
6. Settings page shows a green tick next to "Gmail sending" when it is ready.

Both partners send through the same mailbox; the app records who pressed Send.

### 4. AI assistant
Uses the same `ANTHROPIC_API_KEY` as the ATS checker. Optional: `OUTREACH_AI_MODEL` to pick a model (default is the same as `ANTHROPIC_MODEL`, else `claude-sonnet-5-5`). Each AI click is one short request (about 1,000 tokens in, under 700 out). At 20–40 emails a day this costs a few dollars a month at most. Check current prices on Anthropic's pricing page.

### 5. Deliverability checklist (do before sending cold email at volume)
- Send cold outreach from a **separate domain** (a lookalike of oxfordresume.com), not `support@oxfordresume.com`, so a spam complaint cannot hurt customer email.
- Set SPF, DKIM and DMARC on that domain (Google Workspace Admin walks you through it).
- Warm up: 10 a day for the first week, then raise slowly. Keep the daily limit and "block at limit" on.
- Keep the opt-out line. If someone asks to stop, open the lead and press **Mark Do not contact**.
- B2B cold email to company addresses is generally allowed in the UK if you identify yourself and offer opt-out, but sole traders count as individuals. This is not legal advice: check the rules for each country you target.

### 6. Settings to fill in
Settings > signature, opt-out line, sender addresses, daily limit. Then Templates: edit the starter templates to your voice and fill the [bracketed] parts before sending.

## Daily routine
1. **Today**: Overdue and due today first. Live deals show a "Write follow-up" button that opens the composer.
2. **New replies** → open the lead → **Write email** → *Reply to latest email* (AI) → edit → Review & send.
3. After a call or demo add a note on the lead timeline, change the status, set the next follow-up date.
4. **Enquiries**: convert business enquiries to leads; manage CV orders with their own status list.
5. **Stats**: weekly check, plus the weekly CSV backup button.

## Deliberately not built (and why)
- A full inbox (folders, attachments, email search): Gmail does this better; the lead timeline shows every conversation that matters.
- Open/click tracking: unreliable (Apple Mail) and can hurt deliverability and consent. Reply detection is the real signal.
- Roles/permissions: two partners are both admins.
- Later, if needed: multiple mailboxes, per-person signatures, bulk assignment, AI lead scoring/summaries, calendar sync, attachments.

## Files changed or added
New: `supabase/sales-upgrade.sql`, `lib/outreach/{constants,activity,ai,send,rules}.js`, `app/admin/outreach/{pipeline,enquiries}/page.js`, `app/admin/outreach/company/[id]/Composer.js`.
Changed: `lib/outreach/{auth,logic,drafts,gmail}.js`, `app/admin/outreach/{actions,layout,page,ui}.js`, company, add, templates, settings, stats pages, `app/api/outreach/export/route.js`, login page text.

## Known limits
- One shared Gmail mailbox for sending (multiple mailboxes are a later phase).
- Attachments and CC/BCC: CC is supported, BCC and attachments are not.
- Duplicate sending is warned (48 h), not blocked.
- Sessions last 30 days and cannot be revoked individually: to cut someone off remove their email from `ADMIN_EMAILS` and change `ADMIN_SESSION_SECRET`.
