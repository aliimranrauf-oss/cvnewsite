# Outreach tracker: setup (about 15 minutes)

Lives at **/admin/outreach** inside this site. Same Vercel project, same Supabase project, same repo.
All tables start with `ot_`, so nothing existing (blogs, reviews, enquiries) is touched.

## 1. Database
Supabase > SQL editor > paste and run `supabase/outreach.sql`.

## 2. Your login
Supabase > Authentication > Users > **Add user** (your email + a strong password).
Then Authentication > Sign In / Providers > turn **off** "Allow new users to sign up".
Only the email in `ADMIN_EMAIL` can enter, even if someone else had an account.

## 3. Vercel environment variables (Settings > Environment Variables)
| Name | Value |
|---|---|
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | already set for the website |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase > Project settings > API (anon key) |
| `ADMIN_EMAIL` | the email you created in step 2 |
| `ADMIN_SESSION_SECRET` | any long random string |
| `OUTREACH_CRON_SECRET` | any long random string |
| `OUTREACH_TZ` | `Asia/Karachi` |
| `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN` | copy the same Google values from your other site's Vercel project |

The refresh token must have the `gmail.readonly` scope (or a wider Gmail scope). The app only ever reads.
Redeploy after adding variables.

## 4. Gmail
1. Make a label called `Outreach`.
2. Filter: from = your Send As address > apply label `Outreach`.
3. In /admin/outreach/settings add that Send As address under Sender addresses.
4. Click "Sync Gmail now" on the Today screen. First run reads the last 30 days.

## 5. Automatic sync every 10 minutes
Edit `supabase/outreach-cron.sql` (your domain + the same `OUTREACH_CRON_SECRET`) and run it in the SQL editor.
(Vercel Hobby only allows one cron per day, so Supabase calls the sync route instead. Free.)

## 6. Tests
`node --test lib/outreach/normalize.test.mjs`
