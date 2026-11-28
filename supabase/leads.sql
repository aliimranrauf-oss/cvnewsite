-- Run once in the Supabase SQL editor.
create table if not exists public.ats_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  whatsapp text,
  role text,
  score int,
  engine text
);
-- The API route writes with the service-role key, which bypasses RLS.
-- With RLS on and no policies, nobody else can read or write this table.
alter table public.ats_leads enable row level security;
