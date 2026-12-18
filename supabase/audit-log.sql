-- AUDIT LOG (run once in Supabase > SQL editor). Safe to re-run.
-- Records admin-level actions that do not belong to one lead's timeline: deleting a lead, settings,
-- templates, do-not-contact list and enquiries. Everything else is already stored in ot_activity / ot_messages.
create table if not exists public.ot_audit (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.ot_team(id) on delete set null,
  actor_email text,
  action text not null,
  company_id uuid,              -- no foreign key on purpose: the row must survive when the lead is deleted
  company_name text,
  detail text,
  created_at timestamptz not null default now()
);
create index if not exists ot_audit_created_idx on public.ot_audit (created_at desc);
alter table public.ot_audit enable row level security;
