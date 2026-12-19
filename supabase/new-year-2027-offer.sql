-- New Year 2027 offer: 50% off AI chatbot + AI receptionist.
-- Run once in Supabase > SQL editor. Safe to run again (new templates are only added if the name is free).
--
-- The end date is NOT written here. Templates use {{offer_end}} and {{offer_discount}}, which come from
-- lib/outreach/servicecopy.js (OFFER block). Change the date in that one place.
--
-- IMPORTANT: the first two statements OVERWRITE the starter templates
-- "AI chatbot: first email" and "AI receptionist: first email" with the offer wording.
-- If you edited those two yourself, skip statements 1 and 2.
-- When the offer ends: set active:false in servicecopy.js, delete the "New Year" templates, and
-- restore the two first-email templates (copy their old text from supabase/sales-upgrade.sql).

-- 1) AI chatbot: first (cold) email
update public.ot_templates set
  subject = $$New Year offer: {{offer_discount}} off an AI chatbot for {{company}}$$,
  body = $$Hi {{name}},

I had a look at {{domain}} and thought an AI chatbot could help. It answers common questions from visitors straight away, collects their details and passes warm enquiries to you, even outside office hours.

To start 2027, we are offering {{offer_discount}} off our AI chatbot until {{offer_end}}. It is a limited-time New Year offer, and we set everything up for you.

If it would be useful, I can show you a short demo using content from your own site. Would you be open to a quick look this week?

Kind regards$$
where name = 'AI chatbot: first email';

-- 2) AI receptionist: first (cold) email
update public.ot_templates set
  subject = $$New Year offer: {{offer_discount}} off an AI receptionist for {{company}}$$,
  body = $$Hi {{name}},

Quick question: when someone lands on {{domain}} with a question and nobody is available, what happens?

We build an AI receptionist that lives on your website and talks to visitors by voice, answers the usual questions, and captures their details for your team. English and Arabic are supported.

To start 2027, we are offering {{offer_discount}} off our AI receptionist until {{offer_end}}. It is a limited-time New Year offer.

Happy to show you a 5-minute demo if that sounds useful.

Kind regards$$
where name = 'AI receptionist: first email';

-- 3) New templates (email, WhatsApp, follow-ups). Service-tagged ones are used automatically when that service is ticked on a lead.
insert into public.ot_templates (name, channel, subject, body, category, service)
select v.name, v.channel, v.subject, v.body, v.category, v.service from (values

($$AI chatbot: New Year follow-up$$, 'email', $$Re: {{company}}$$, $$Hi {{name}},

Just following up on my note about an AI chatbot for {{company}}.

A reminder that the {{offer_discount}} New Year offer on our AI chatbot ends on {{offer_end}}. If a short demo would help you decide, tell me a day that suits you and I will send the details.

Kind regards$$, 'follow_up', 'AI Chatbot'),

($$AI chatbot: New Year final reminder$$, 'email', $$Re: {{company}}$$, $$Hi {{name}},

I will close this off so I do not clutter your inbox. This is the last reminder that the {{offer_discount}} New Year offer on our AI chatbot ends on {{offer_end}}.

If it becomes useful for {{company}}, just reply and we can get you started.

Wishing you a great start to 2027.

Kind regards$$, 'follow_up', 'AI Chatbot'),

($$AI receptionist: New Year follow-up$$, 'email', $$Re: {{company}}$$, $$Hi {{name}},

Just following up on my note about an AI receptionist for {{company}}.

A reminder that the {{offer_discount}} New Year offer on our AI receptionist ends on {{offer_end}}. I am happy to show you a 5-minute demo if you would like to see it first.

Kind regards$$, 'follow_up', 'AI Receptionist'),

($$AI receptionist: New Year final reminder$$, 'email', $$Re: {{company}}$$, $$Hi {{name}},

I will close this off so I do not clutter your inbox. This is the last reminder that the {{offer_discount}} New Year offer on our AI receptionist ends on {{offer_end}}.

If it becomes useful for {{company}}, just reply and we can get you started.

Wishing you a great start to 2027.

Kind regards$$, 'follow_up', 'AI Receptionist'),

($$New Year 2027 offer: cold email (chatbot + receptionist)$$, 'email', $$New Year offer: {{offer_discount}} off AI chatbot and AI receptionist for {{company}}$$, $$Hi {{name}},

I had a look at {{domain}} and wanted to get in touch with something for the new year.

We build two things for businesses like {{company}}:
• An AI chatbot that answers common website questions straight away and collects visitor details, even outside office hours.
• An AI receptionist that talks to website visitors by voice, answers their questions and passes their details to your team.

To start 2027, we are offering {{offer_discount}} off both until {{offer_end}}. It is a limited-time New Year offer, and you can start with just one.

Would you be open to a short demo this week?

Kind regards$$, 'cold_outreach', null),

($$AI chatbot: New Year WhatsApp first$$, 'whatsapp', null, $$Hi {{name}}, we help businesses like {{company}} with an AI chatbot that answers website questions straight away and collects visitor details, even outside office hours.

New Year offer: {{offer_discount}} off our AI chatbot until {{offer_end}}.

Would you like a short demo?$$, 'ai_chatbot', 'AI Chatbot'),

($$AI chatbot: New Year WhatsApp follow-up$$, 'whatsapp', null, $$Hi {{name}}, just following up about an AI chatbot for {{company}}. Our {{offer_discount}} New Year offer ends on {{offer_end}}. Would a short demo help?$$, 'follow_up', 'AI Chatbot'),

($$AI chatbot: New Year WhatsApp final reminder$$, 'whatsapp', null, $$Hi {{name}}, last message from me about an AI chatbot. The {{offer_discount}} New Year offer ends on {{offer_end}}. If it becomes useful later, just reply here.$$, 'follow_up', 'AI Chatbot'),

($$AI receptionist: New Year WhatsApp first$$, 'whatsapp', null, $$Hi {{name}}, we help businesses like {{company}} with an AI receptionist that talks to website visitors by voice, answers their questions and passes their details to your team.

New Year offer: {{offer_discount}} off our AI receptionist until {{offer_end}}.

Would you like a short demo?$$, 'ai_receptionist', 'AI Receptionist'),

($$AI receptionist: New Year WhatsApp follow-up$$, 'whatsapp', null, $$Hi {{name}}, just following up about an AI receptionist for {{company}}. Our {{offer_discount}} New Year offer ends on {{offer_end}}. Would a short demo help?$$, 'follow_up', 'AI Receptionist'),

($$AI receptionist: New Year WhatsApp final reminder$$, 'whatsapp', null, $$Hi {{name}}, last message from me about an AI receptionist. The {{offer_discount}} New Year offer ends on {{offer_end}}. If it becomes useful later, just reply here.$$, 'follow_up', 'AI Receptionist'),

($$New Year 2027 offer: cold WhatsApp (chatbot + receptionist)$$, 'whatsapp', null, $$Hi {{name}}, we build an AI chatbot and an AI receptionist (voice) for business websites like {{domain}}.

To start 2027, we are offering {{offer_discount}} off both until {{offer_end}}. You can start with just one.

Would you like a short demo?$$, 'cold_outreach', null)

) as v(name, channel, subject, body, category, service)
where not exists (select 1 from public.ot_templates t where t.name = v.name);
