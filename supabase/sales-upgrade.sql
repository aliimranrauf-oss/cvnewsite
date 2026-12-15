-- SALES UPGRADE (run once in Supabase > SQL editor, AFTER supabase/outreach.sql). Safe to re-run.
-- Adds: team members, richer leads, activity timeline, sending metadata, suppression list,
-- template categories, enquiry <-> lead link and starter AI-service templates.
-- Nothing is deleted or renamed. Existing leads, messages and templates are untouched.

-- 1) Team (two partners). Rows are created automatically at first login.
create table if not exists public.ot_team (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text not null,
  created_at timestamptz not null default now()
);

-- 2) Richer leads
alter table public.ot_companies
  add column if not exists contact_name text,
  add column if not exists country text,
  add column if not exists industry text,
  add column if not exists source text,
  add column if not exists services text[] not null default '{}',
  add column if not exists assigned_to uuid references public.ot_team(id) on delete set null,
  add column if not exists next_action text,
  add column if not exists quote_value numeric(12,2),
  add column if not exists lost_reason text,
  add column if not exists status_changed_at timestamptz not null default now();

alter table public.ot_companies drop constraint if exists ot_status_check;
alter table public.ot_companies add constraint ot_status_check check (status in (
  'new','contacted','followup_due','replied','interested','demo_requested','proposal_sent',
  'negotiation','won','lost','not_interested','bad_email','closed','do_not_contact'));

create index if not exists ot_companies_assigned_idx on public.ot_companies (assigned_to);
create index if not exists ot_companies_status_idx on public.ot_companies (status);

-- 3) Activity timeline: notes, meetings, status history, assignments (who did what, when)
create table if not exists public.ot_activity (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.ot_companies(id) on delete cascade,
  type text not null,                         -- note, meeting, call, demo, status_change, assignment, converted, optout_flag ...
  actor_id uuid references public.ot_team(id) on delete set null,
  body text,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists ot_activity_company_idx on public.ot_activity (company_id, created_at desc);
create index if not exists ot_activity_type_idx on public.ot_activity (type, created_at desc);

-- 4) Messages: who sent it, delivery state, CC, AI-assisted flag
alter table public.ot_messages
  add column if not exists sent_by uuid references public.ot_team(id) on delete set null,
  add column if not exists status text not null default 'sent',
  add column if not exists cc text,
  add column if not exists to_address text,
  add column if not exists ai_assisted boolean not null default false;
alter table public.ot_messages drop constraint if exists ot_messages_status_check;
alter table public.ot_messages add constraint ot_messages_status_check check (status in ('sent','failed','draft'));
alter table public.ot_messages drop constraint if exists ot_messages_source_check;
alter table public.ot_messages add constraint ot_messages_source_check check (source in ('gmail_sync','manual','dashboard'));

-- 5) Templates: category + service
alter table public.ot_templates add column if not exists category text;
alter table public.ot_templates add column if not exists service text;

-- 6) Suppression ("do not contact") list, checked before every send
create table if not exists public.ot_suppressions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('email','domain')),
  value text not null,
  reason text,
  created_by uuid references public.ot_team(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (type, value)
);

-- 7) Settings: signature, opt-out line, hard limit, default sender
alter table public.ot_settings
  add column if not exists signature text not null default '',
  add column if not exists unsubscribe_footer text not null default 'If you would rather not hear from me, just reply "unsubscribe" and I will not contact you again.',
  add column if not exists hard_send_limit boolean not null default true,
  add column if not exists send_from text;

-- 8) Website enquiries can be linked to a lead and assigned
alter table public.enquiries add column if not exists lead_id uuid references public.ot_companies(id) on delete set null;
alter table public.enquiries add column if not exists assigned_to uuid references public.ot_team(id) on delete set null;

-- 9) Security: server-only access (service-role key), same as the other ot_ tables
alter table public.ot_team enable row level security;
alter table public.ot_activity enable row level security;
alter table public.ot_suppressions enable row level security;
alter table public.enquiries enable row level security;  -- no-op if already on; the site writes with the service-role key

-- 10) Starter templates (only added if a template with that name does not exist yet).
-- They carry a category, so your existing templates and the "Follow up 1/2/3" auto-pick keep working exactly as before.
-- Placeholders: {{name}} {{company}} {{domain}}. Your signature and opt-out line are added automatically when sending.
insert into public.ot_templates (name, channel, subject, body, category, service)
select v.name, 'email', v.subject, v.body, v.category, v.service from (values
($$AI chatbot: first email$$, $$A chatbot for {{company}}'s website$$, $$Hi {{name}},

I had a look at {{domain}} and thought an AI chatbot could help. It answers common questions from visitors straight away, collects their details and passes warm enquiries to you, even outside office hours.

We build these for small businesses and set everything up for you. If it would be useful, I can show you a short demo using content from your own site.

Would you be open to a quick look this week?

Kind regards$$, 'ai_chatbot', 'AI Chatbot'),
($$AI receptionist: first email$$, $$Answering your website visitors by voice$$, $$Hi {{name}},

Quick question: when someone lands on {{domain}} with a question and nobody is available, what happens?

We build an AI receptionist that lives on your website and talks to visitors by voice, answers the usual questions, and captures their details for your team. English and Arabic are supported.

Happy to show you a 5-minute demo if that sounds useful.

Kind regards$$, 'ai_receptionist', 'AI Receptionist'),
($$Introduction to our services$$, $$How we could help {{company}}$$, $$Hi {{name}},

I am getting in touch because we help businesses like {{company}} save time and win more enquiries with AI chatbots, website voice receptionists, custom automation, and websites and software.

If any of these are on your list, I would be glad to explain what is realistic for a business your size. No pressure either way.

Kind regards$$, 'introduction', null),
($$Check-in after first email$$, $$Re: {{company}}$$, $$Hi {{name}},

Just checking my earlier note did not get buried. If a quick demo would be useful, tell me a day that suits you and I will send over the details.

If this is not relevant, let me know and I will not follow up again.

Kind regards$$, 'follow_up', null),
($$Final check-in$$, $$Re: {{company}}$$, $$Hi {{name}},

I will close this off so I do not clutter your inbox. If improving how {{company}} handles website enquiries ever becomes a priority, just reply and we can pick it up.

Wishing you a good month ahead.

Kind regards$$, 'follow_up', null),
($$Demo invitation$$, $$Your demo for {{company}}$$, $$Hi {{name}},

Thanks for your interest. I would be happy to walk you through a short demo (about 15 minutes) and answer questions as we go.

Here are a few options: [day/time 1], [day/time 2], [day/time 3]. If none suit, suggest a time and I will do my best to match it.

Kind regards$$, 'demo', null),
($$Pricing and quotation response$$, $$Pricing for {{company}}$$, $$Hi {{name}},

Thank you for asking about pricing. Based on what you described ([what they need]), the setup would be [price] with a monthly plan of [price], which covers [what is included].

I can adjust the scope if you want to start smaller. Shall I send a short written proposal?

Kind regards$$, 'pricing', null),
($$Proposal delivery$$, $$Proposal for {{company}}$$, $$Hi {{name}},

As discussed, please find the proposal for {{company}} attached/linked here: [link].

It covers the scope, timeline and cost. I am happy to go through it on a call and adjust anything that does not fit. When would you like to talk?

Kind regards$$, 'proposal', null),
($$Thank you and next steps$$, $$Welcome aboard, {{company}}$$, $$Hi {{name}},

Thank you for choosing us. Here is what happens next: [step 1], [step 2], [step 3].

If you have questions at any point, reply to this email and I will get back to you quickly.

Kind regards$$, 'thank_you', null)
) as v(name, subject, body, category, service)
where not exists (select 1 from public.ot_templates t where t.name = v.name);
