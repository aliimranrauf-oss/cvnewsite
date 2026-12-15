-- Outreach tracker. Run once in the Supabase SQL editor (same project as the website).
-- All tables are prefixed ot_ so they never clash with blogs / reviews / enquiries.
-- RLS is ON with no policies: only the server (service-role key) can touch them, same as `enquiries`.

create table if not exists public.ot_companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  website_raw text,
  domain text unique,                      -- normalised; null for WhatsApp-only leads
  status text not null default 'new',
  temperature text,
  notes text,
  next_followup_at date,
  followup_count int not null default 0,
  last_contacted_at timestamptz,
  last_channel text,
  unread_reply boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint ot_status_check check (status in ('new','contacted','followup_due','replied','interested','not_interested','won','bad_email','closed','do_not_contact')),
  constraint ot_temp_check check (temperature is null or temperature in ('hot','warm','cold'))
);

create table if not exists public.ot_contacts (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.ot_companies(id) on delete cascade,
  type text not null check (type in ('email','whatsapp')),
  value text not null,
  created_at timestamptz not null default now(),
  unique (type, value)
);

create table if not exists public.ot_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  channel text not null check (channel in ('email','whatsapp')),
  subject text,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.ot_messages (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.ot_companies(id) on delete cascade,
  contact_id uuid references public.ot_contacts(id) on delete set null,
  channel text not null check (channel in ('email','whatsapp')),
  direction text not null check (direction in ('outbound','inbound')),
  subject text,
  body text not null default '',
  sent_at timestamptz not null default now(),
  source text not null default 'manual' check (source in ('gmail_sync','manual')),
  gmail_message_id text unique,
  gmail_thread_id text,
  template_id uuid references public.ot_templates(id) on delete set null
);

-- Single row (id = 1).
create table if not exists public.ot_settings (
  id int primary key default 1 check (id = 1),
  sender_addresses text[] not null default '{}',
  gmail_label text not null default 'Outreach',
  followup_schedule int[] not null default '{3,7,14}',
  max_followups int not null default 3,
  daily_send_limit int not null default 40,
  default_country_code text not null default '+92',
  gmail_last_sync_at timestamptz,
  gmail_error text,
  last_export_at timestamptz
);
insert into public.ot_settings (id) values (1) on conflict do nothing;

create index if not exists ot_companies_followup_idx on public.ot_companies (next_followup_at) where next_followup_at is not null;
create index if not exists ot_companies_name_idx on public.ot_companies (lower(name));
create index if not exists ot_messages_company_idx on public.ot_messages (company_id, sent_at desc);
create index if not exists ot_messages_thread_idx on public.ot_messages (gmail_thread_id);
create index if not exists ot_contacts_company_idx on public.ot_contacts (company_id);

alter table public.ot_companies enable row level security;
alter table public.ot_contacts  enable row level security;
alter table public.ot_messages  enable row level security;
alter table public.ot_templates enable row level security;
alter table public.ot_settings  enable row level security;
