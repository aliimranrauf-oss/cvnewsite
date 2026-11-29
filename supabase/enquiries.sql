-- Run once in the Supabase SQL editor.
-- Stores orders and questions sent from the Contact page form.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  type text not null,                    -- 'Place an order' or 'Ask a question'
  name text not null,
  email text not null,
  phone text,
  service text,
  level text,                            -- Entry, Professional, Senior, Executive, Not sure
  target_role text,
  contact_method text,                   -- Email or WhatsApp
  message text not null,
  status text not null default 'new',    -- change this by hand as you work through them
  notes text,                            -- your private notes
  constraint enquiries_status_check check (status in ('new', 'in_progress', 'quoted', 'paid', 'completed', 'closed', 'spam')),
  constraint enquiries_message_len check (char_length(message) <= 2000)
);

create index if not exists enquiries_status_created_at_idx on public.enquiries (status, created_at desc);
create index if not exists enquiries_email_idx on public.enquiries (email);

-- The server action writes with the service-role key, which bypasses RLS.
-- With RLS on and no policies, nobody using the public (anon) key can read or write this table.
alter table public.enquiries enable row level security;
