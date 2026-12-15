-- Run AFTER the site is deployed with OUTREACH_CRON_SECRET set.
-- Vercel Hobby only allows one cron per day, so Supabase calls the sync route every 10 minutes (free).
-- 1) Replace YOUR_DOMAIN and YOUR_SECRET below. 2) Run in the SQL editor.
create extension if not exists pg_net;
create extension if not exists pg_cron;

select cron.schedule(
  'outreach-gmail-sync',
  '*/10 * * * *',
  $$ select net.http_post(
       url := 'https://YOUR_DOMAIN/api/outreach/sync',
       headers := jsonb_build_object('x-cron-secret', 'YOUR_SECRET', 'content-type', 'application/json'),
       body := '{}'::jsonb,
       timeout_milliseconds := 55000
     ); $$
);
-- To stop it:  select cron.unschedule('outreach-gmail-sync');
