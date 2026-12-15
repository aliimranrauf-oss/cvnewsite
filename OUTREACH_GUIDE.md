> **Sales upgrade:** team logins, pipeline, send-from-dashboard, AI assistant, enquiries and stats are described in `SALES_UPGRADE.md`. This guide still applies to Today, Add lead, WhatsApp log, Import, Templates and Settings.

# Outreach: how every feature works

Open /admin/outreach. Your daily routine takes 5 minutes: **Today** screen, top to bottom.

## Today (home screen)
- **4 cards**: follow-ups due, new replies, emails sent today (vs your daily limit), WhatsApp logged today.
- **Sync Gmail now**: reads your Gmail "Outreach" label, saves sent emails and replies. It also runs by itself every 10 minutes.
- **New replies** (green): a lead answered. *Open timeline* to read it, *Dismiss* when you have seen it.
- **Follow up today**: every lead whose follow-up date is today or late. Each row has:
  - **Follow up by Email**: opens Gmail with the follow-up already written. Send it, come back, press the amber **"I sent the Email, mark done"** button.
  - **Follow up by WhatsApp**: opens the WhatsApp chat with the message written. Send, come back, press the amber button.
  - If the lead has no email or no WhatsApp saved, that button shows "No Email saved" / "No WhatsApp saved".
  - **Replied**: they answered, stop follow-ups. **Not interested**: close it.
  - **Snooze 1d / 3d / 1w**: push the follow-up to later.
- Button colours: press = darker, working = amber with spinner, finished = green tick. The row slides away when done.

## Add lead
Type website / email / WhatsApp. While you type, it checks live if the company is already in your list (red banner). Blocks "Do not contact" companies.

## Log WhatsApp
Use when you sent (or received) a WhatsApp message by hand. Saved number = company filled automatically. Tick "Log reply received" to stop follow-ups.

## Import
Upload a CSV (name, website, email, whatsapp). Press Preview: you see new / duplicate / invalid rows. Then save the new ones (max 300 per import).

## Templates
Your ready-made messages. Use {{name}} and {{company}}. **Name follow-ups "Follow up 1", "Follow up 2"...** and the Today screen picks the right one by itself (email and WhatsApp separately). The list shows how many were sent and how many got replies.

## Stats
Last 7 days vs the 7 days before, per-day table, reply rate. **Download CSV backup** once a week.

## Settings
- Sender addresses: your Gmail "Send As" address(es).
- Follow-up schedule (3, 7, 14): days to wait after each message. Max follow-ups: after the last one the lead closes.
- Daily email limit: only a warning, not a block.
- Default country code: for numbers starting with 0 (+92).

## Company page
Everything about one lead: status, temperature (hot/warm/cold), next follow-up date, notes, the Email + WhatsApp send buttons, the copy-a-template tool and the full message timeline. "Do not contact" blocks the lead forever. "Delete" removes it and its history (asks first).

## Search bar (top)
Type a website, email, WhatsApp number or name to see if you already contacted them and what was said.

# Why it was slow, and what changed
1. The public site's header, footer, chat widget and analytics loaded on admin pages. Now hidden on /admin.
2. Today made 6 database calls one after another. Now 5 calls run together, with contacts and last message included.
3. Every page load did a database write (auto-close). Now it runs in the background.
4. Buttons waited for the whole page to reload. Now they react instantly and rows disappear immediately.
5. Added loading skeletons, so clicks on the menu feel instant.
6. Settings are read once per request. Stats loads less data.

Tip: in Vercel > Settings > Functions, set the region closest to your Supabase project. This alone can make every page 2-3x faster.
