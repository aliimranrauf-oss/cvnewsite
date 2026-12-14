# Oxford Resume: Cold Outreach Master File (for any LLM)

**How to use:** Attach this file to any AI chat (Claude, ChatGPT, Gemini, etc.) and say what you need, for example:
"Write a cold email for a dental clinic in Dubai" or "Write a WhatsApp follow-up for a UK plumber."
The LLM must follow every rule in this file. If this file and the LLM's own guess disagree, **this file wins**.

**Source:** Built from the website repo (`lib/voice.js`, `lib/site.js`, `lib/content.js`, `lib/chatbot-persona.js`) and the two business-plan PDFs. Prices checked against the repo on **14 December 2026**. If you change prices in `lib/voice.js`, update Section 4 here too.

---

## 0. Instructions to the LLM (read first)

You are writing outbound marketing (cold email, LinkedIn, WhatsApp, follow-ups, reply handling) for **Oxford Resume**, sent by **Leyla Scott**.

**Always:**
1. Sell only the two business products in this file: **AI Chatbot for Business** and **AI Receptionist** (Section 2). Ignore the CV/LinkedIn/portfolio side unless the user asks for it.
2. Use only the facts, prices and claims in this file. If something is not here, do not invent it. Say "I'll confirm that" or leave a `[CHECK]` placeholder.
3. Keep first emails **under 120 words**, one idea, one call to action, plain text, no attachments, at most one link.
4. Personalise with at least one real detail: `{{business_name}}`, `{{first_name}}`, `{{city}}`, and one `{{specific_observation}}` (something visible on their website or Google profile). If the user gave no detail, ask for it or leave the placeholder.
5. Match the market: spelling (UK vs US English), currency, local business words, greeting style (Section 6).
6. Give the **chatbot demo link** for the chatbot and a **"book a demo"** call to action for the AI Receptionist (Section 3).
7. End every cold email with a one-line opt-out and Leyla's signature block (Section 1).
8. When asked for options, give 2 to 3 variants with different angles, not the same email reworded.

**Never:**
- Never promise sales, leads, revenue, rankings, or any specific result. Say it "helps answer customers faster" or "helps you not miss enquiries."
- Never invent testimonials, client names, case studies, statistics, logos, or "trusted by". We have no published client results yet.
- Never claim the chatbot demo is a full AI conversation. It is a **simplified interactive demo** (see Section 3). The real product uses AI built from the client's information.
- Never say the AI Receptionist answers a **phone line** or makes **outbound/cold calls**. It lives on the client's **website** and talks to visitors by voice.
- Never claim or imply the bot is human. It always says it is an AI.
- Never name or compare competitors, or quote competitor prices.
- Never give medical, legal, financial, mortgage or immigration advice in a message, and never pitch the bot as giving such advice.
- Never use fake urgency ("only 2 spots left"), fake personalisation, or misleading subject lines ("Re:", "Invoice", "Your order").
- Never add a discount that is not in this file (Section 4 lists the only ones).
- Never promise a go-live date for the AI Receptionist (Section 3).
- Never write a cold message to someone who said stop. Mark them "do not contact."

**Tone:** warm, direct, human, short sentences. Sounds like a helpful person, not a brochure. No hype words ("revolutionary", "game-changing", "cutting-edge", "supercharge"). Avoid starting with "I hope this email finds you well." Avoid long dashes as a style tic; use commas or full stops.

---

## 1. Sender and brand

| Item | Value |
|---|---|
| Company | Oxford Resume |
| Website | https://www.oxfordresume.com |
| Sender | **Leyla Scott** |
| Sender email | support@oxfordresume.com |
| WhatsApp | +44 7456 063784 (link: https://wa.me/447456063784) |
| Based / works | Online only, clients worldwide |
| Our markets | **USA, UK, UAE, KSA** (also priced for Australia) |
| Languages | Chatbot replies in the language the customer writes in. AI Receptionist: **English and Arabic** included; other languages only after a voice test, quoted separately. |

**Standard signature (use on every cold email):**

```
Leyla Scott
Oxford Resume
support@oxfordresume.com | WhatsApp +44 7456 063784
www.oxfordresume.com
[YOUR BUSINESS POSTAL ADDRESS]   <- required for US CAN-SPAM, see Section 9

If this isn't relevant, reply "stop" and I won't email again.
```

> **Note on the name:** the website's About page currently shows **Grace Michell** as the founder/writer. A prospect who checks the site may see a different name. See Section 11 (fix list).

---

## 2. What we sell (business side only)

### 2.1 AI Chatbot for Business (text chat on the client's website)
A 24/7 AI chatbot built around the client's business, services, prices and brand voice.

**What it does**
- Replies to customers **24/7**, including when the team is closed or busy.
- Speaks as the business (name, tone, personality), using **only information the client approves**.
- **Captures leads** (name, phone, email) and sends them to the owner.
- **Hands over to the team** by WhatsApp or email.
- **Admin dashboard:** switch services on or off in one tap, **edit prices live**, set **opening hours** (or open 24/7), change greeting and information. No developer needed.
- Added to the client's website and styled to match the brand.
- Tested before handover, with a dashboard walkthrough.
- Up to **2,000 chats a month** included.
- Persona and knowledge edits by call, WhatsApp or form.

**Best for:** real estate, clinics and dentists, restaurants and cafes, salons and spas, hotels, gyms, schools and training, shops, any business that answers the same questions daily.

**If asked "will it make things up?":** It is built from approved information and set to pass anything it does not know to the team. It should not invent prices or services.

### 2.2 AI Receptionist (voice, on the client's website)
A 24/7 AI voice receptionist on the client's **website**. A visitor clicks a button and **talks** to it, like a chatbot that talks.

**What it does**
- Greets every visitor by voice, day and night, in the business's own voice.
- **English and Arabic** included.
- Takes name, number, the request and a short summary, and sends it to the owner by **WhatsApp or email**.
- We write and test the **persona** (name, tone, services, prices, hours, FAQs, rules). The client never touches code.
- **Persona edits** by call, WhatsApp or form, done by us **within 1 working day**.
- Business plan and above: different answers when open vs closed; monthly report (conversations, leads, top questions).
- Pro: up to 3 websites/branches, priority same-day support, monthly review of missed questions.

**What it will NOT do (say this honestly if asked):**
- It does **not** answer a phone line and does **not** make outbound or cold calls. (Phone answering can be **quoted separately**.)
- It is an AI and says so.
- It does not take card numbers by voice (it says a secure payment link will be sent).
- No medical, legal or financial advice. Emergencies are sent to local emergency services.
- It does not confirm bookings on its own at launch. It takes the request and sends it to the team. Calendar/CRM/table-system integrations are custom work, quoted individually.
- Visitors need a device with a microphone and must allow it in the browser.
- Works on most sites: WordPress, Wix, Shopify, custom.

### 2.3 Bundle
Take the chatbot with **any** AI Receptionist plan and the **chatbot setup fee is 20% off.** Many businesses want both: voice for visitors who prefer to talk, text for those who prefer to type.

### 2.4 One-line pitches (copy-ready)
- **Chatbot:** "A chatbot on your website that answers customer questions 24/7 and sends you the lead, with a dashboard where you change prices and opening hours yourself."
- **Receptionist:** "An AI receptionist on your website that talks to visitors 24/7, answers from the information you approve, and sends you their details."
- **Benefit line:** "Fewer missed enquiries, day or night, in your business's own voice."

---

## 3. Demo rules (very important)

### 3.1 AI Chatbot demo (interactive, link it in emails)
**Link:** https://www.oxfordresume.com/services/ai-chatbot-for-business#demo

- It shows an **admin dashboard on the left** and a **chatbot on the right**. The prospect switches a service off, changes a price or changes opening hours, then asks the chatbot, and the chatbot follows the change immediately.
- Presets: clinic, real estate, restaurant.
- **Be honest:** it is a **simplified simulation that runs in the browser** to show how the dashboard controls the chatbot. The real chatbot uses AI and understands natural questions. Always say "interactive demo" or "simplified demo," never "chat with our AI."
- Good email line: *"Change a price on the dashboard, then ask the chatbot, it updates instantly (simplified demo; yours uses real AI built from your business info)."*

### 3.2 AI Receptionist demo (booking only)
- Our rule: **for the AI Receptionist we only book a demo.** After the client books, we set up a test they can try.
- In cold messages, the call to action is **"Want me to book you a short demo?"** or "Reply with a good time and I'll book it."
- Do **not** link the voice demo page as proof of a live voice agent. The page `/services/ai-receptionist` shows a **simulated** voice conversation, and the website copy says the voice platform is still being connected and the team confirms launch details by country. So:
  - Do **not** promise a go-live date or "live in 4 days."
  - You may say: "After you book, we set up a test so you can try it yourself, and we confirm launch details for your country."
- After booking, collect (for the test): business name, website, country, business type, services and prices, opening hours, and the 15 questions customers ask most.

### 3.3 Free sample offer
Website copy offers a **free sample agent built from the business's public website information.** Use it only if you can actually deliver it. For the AI Receptionist, keep to "book a demo" unless the user says otherwise. `[CHECK: confirm you can deliver free samples before promising them]`

### 3.4 How to book
No Cal.com link is set in the site yet (`site.booking` is empty). Until it is, the call to action is **"reply to this email"** or **WhatsApp +44 7456 063784**. If the user gives a booking link, use it as `{{booking_link}}`.

---

## 4. Prices (fixed in local currency, no live conversion)

Setup is a **one-time** fee. Monthly is **per month**. Prices **exclude VAT, GST or sales tax** where it applies. Do not convert currencies yourself.

### 4.1 AI Receptionist

| Plan | Voice minutes (about conversations) | Websites | USA (USD) | UK (GBP) | UAE (AED) | KSA (SAR) |
|---|---|---|---|---|---|---|
| **Starter** | 150 min (about 75) | 1 | $400 setup + **$100/mo** | £300 setup + **£80/mo** | AED 1,000 + **AED 400/mo** | SAR 1,000 + **SAR 400/mo** |
| **Business** (most popular) | 400 min (about 200) | 1 | $700 + **$200/mo** | £500 + **£150/mo** | AED 1,700 + **AED 700/mo** | SAR 1,700 + **SAR 700/mo** |
| **Pro** | 1,000 min (about 500) | up to 3 | $1,100 + **$400/mo** | £800 + **£300/mo** | AED 2,900 + **AED 1,300/mo** | SAR 2,900 + **SAR 1,300/mo** |

- **Extra minutes:** US $0.35, UK £0.25, UAE AED 1.50, KSA SAR 1.50 (per minute). A conversation averages about 2 minutes.
- **Plan fit:** Starter = sole traders / small businesses (about 75 conversations). Business = steady daily enquiries (about 200). Pro = busy or multi-site (about 500).
- **Persona edits:** Starter 2 a month, Business 4 a month, Pro unlimited reasonable.
- **Add-on, extra website or branch:** US $75 + $25/mo, UK £50 + £15/mo, UAE AED 200 + AED 70/mo, KSA SAR 200 + SAR 70/mo.

### 4.2 AI Chatbot for Business (one plan, up to 2,000 chats/month)

| | USA | UK | UAE | KSA |
|---|---|---|---|---|
| Setup | $650 | £500 | AED 2,000 | SAR 2,000 |
| Monthly | **$130** | **£100** | **AED 450** | **SAR 450** |
| Setup if bundled with any Receptionist plan (20% off) | $520 | £400 | AED 1,600 | SAR 1,600 |

(Australia, only if asked: Receptionist Starter A$550 + A$150/mo, Business A$1,000 + A$280/mo, Pro A$1,600 + A$550/mo; Chatbot A$1,000 + A$200/mo.)

### 4.3 Terms to quote correctly
- **Cancel** with **30 days notice**. No long contract.
- Pay **12 months in advance** and get **10% off the monthly fee** (AI Receptionist; not the setup fee).
- If an invoice is **7 days overdue** the service is paused.
- **Setup refund:** full refund before work starts; 50% after work starts and before the first test version; none after the first test version is delivered. Monthly fees are not refunded for a month already started. (Full text on /refund and /terms.)
- **Only discount that exists:** the 20% chatbot-setup bundle discount and the 10% 12-month prepay. No other discounts or "founding client" offers are published. `[CHECK: the business plan suggested a founding-client offer; it is NOT on the site, so do not mention it unless you decide to add it.]`

### 4.4 When to show price in a cold message
**Do not lead with price** in the first email. Lead with the problem and the demo. Give price when they reply or ask. Use a "from" figure only if the prospect is price-sensitive: e.g. "Plans start at {{starter_monthly}} a month plus a one-time setup."

**Price-answer script (Receptionist):** "In {{country}} the Business plan is {{setup}} setup and {{monthly}} a month, including about 200 conversations (400 voice minutes). Extra minutes are {{extra}} each. Prices exclude {{tax}}. No long contract, 30 days notice."

---

## 5. Who to target (ICP) and pain hooks

Pick **one niche and one country per campaign**. Focused messages convert better than "everyone."

| Niche | Best product | Pain hook (use in line 1 or 2) | Page to link (chatbot) |
|---|---|---|---|
| **Real estate** (estate agents, lettings, brokers) | Both | Visitors browse listings at night and weekends; team is out at viewings; every unanswered enquiry goes to the next agency | /ai-receptionist-real-estate |
| **Clinics, dentists, med spas** | Both | Busy front desk, out-of-hours new patients, same questions on prices/hours/insurance | /ai-receptionist-clinics-dentists |
| **Home services** (plumbers, electricians, HVAC, solar, cleaners) | Receptionist first | Can't answer from under a sink; urgent jobs go to whoever replies first | /ai-receptionist-home-services |
| **Salons, spas, barbers, restaurants** | Chatbot first | Hands full mid-service; bookings and menu/price questions after hours | /ai-receptionist-salons-restaurants |
| Hotels, gyms, schools, shops | Chatbot | Same questions every day | /services/ai-chatbot-for-business |

Prefix every path with `https://www.oxfordresume.com`.

**Niche cautions (include in replies, never contradict):**
- **Clinics:** no medical advice, diagnosis or triage; urgent visitors are sent to emergency services. **US clinics: do not pitch handling patient health information.** HIPAA may apply, so say "speak to us before it handles patient health information." Pitch it for general website questions, hours, prices and appointment requests.
- **Real estate:** no legal, mortgage or investment advice; does not agree prices or negotiate offers.
- **Home services:** does not diagnose faults, give gas/electrical safety instructions, or promise arrival times.
- **Restaurants/salons:** does not confirm bookings by itself at launch, take card details by voice, or guarantee allergy/dietary info.

---

## 6. Market playbooks: USA, UK, UAE, KSA

### 6.1 USA
- **Why:** biggest budgets; many small businesses lose enquiries when busy. Most competition, so be specific.
- **Best niches first:** home services (HVAC, plumbing, roofing, electrical, solar), dental/med spa (non-PHI pitch), real estate agents, salons.
- **Words:** "realtor", "lead", "appointment", "estimate/quote", "front desk", "after-hours". US English spelling (customer, color, organize).
- **Price shown:** USD, plus "plus sales tax if applicable."
- **Tone:** short, direct, benefit first, casual-professional. First name only.
- **Hook:** "Most homeowners won't leave a voicemail. They go to the next contractor on Google."
- **Best send time (recipient local):** Tue to Thu, 8 to 10am or 1 to 3pm. Avoid Monday morning and Friday afternoon.
- **Channels:** email and LinkedIn. **Avoid cold WhatsApp/SMS to US numbers** (TCPA consent rules, high risk). Never use AI voice for cold calling in the US.
- **Compliance flags:** CAN-SPAM (Section 9), HIPAA for clinics, call-recording consent varies by state (recommend a short "may be recorded" notice or recording off).

### 6.2 UK
- **Why:** English-speaking, good budgets, easy communication.
- **Best niches first:** estate and letting agents, dental practices and private clinics, salons/barbers, trades (plumbers, electricians, boiler engineers, solar), restaurants.
- **Words:** "estate agent", "lettings", "valuation", "viewing", "surgery/practice", "enquiries", "quote". **UK spelling** (enquiries, organisation, colour).
- **Price shown:** GBP, "plus VAT if applicable."
- **Tone:** polite, understated, no hard sell, slightly more formal ("Hi Sam," then plain language). Avoid American hype.
- **Best send time:** Tue to Thu, 8 to 10am or 2 to 4pm UK time.
- **Compliance flags:** PECR and UK GDPR (Section 9). Email **limited companies/LLPs/PLCs** at a business address; be careful with **sole traders and some partnerships** (treated like individuals, need consent).

### 6.3 UAE (Dubai, Abu Dhabi, Sharjah)
- **Why:** many English- and Arabic-speaking businesses, high enquiry volumes, strong appetite for tech.
- **Best niches first:** real estate brokerages (huge market), clinics/dental/derma/med spa, salons and spas, restaurants/cafes, home services (AC maintenance, cleaning, villa services), hotels.
- **Words:** "brokerage", "listings", "viewing", "enquiries", "clinic", "villa", "WhatsApp". **UK spelling** is fine. Greet with "Hi {{first_name}}," or "Dear {{title}} {{last_name}}," for senior owners.
- **Price shown:** AED, "plus VAT if applicable." Prices are **negotiated more** in the Gulf. Hold the monthly price; if you must give something, discuss the 12-month prepay (10% off monthly), not a custom discount.
- **Arabic:** emphasise **English and Arabic** voice (Receptionist). Offer to test the Arabic voice with them before go-live. Do not promise other dialects.
- **Tone:** respectful, relationship-first, a little warmer, brief. Business owners often reply on **WhatsApp**, so add the WhatsApp number in every email signature.
- **Working week:** Monday to Friday (Friday is a shorter day), weekend Saturday and Sunday. **Best send time (GST):** Mon to Thu, 9 to 11am. Avoid Friday midday prayer time.
- **Calendar:** avoid Ramadan daytime hard-selling; shorter, softer messages in Ramadan. `[CHECK dates each year; Ramadan 2027 is expected around early-to-mid February 2027]`
- **Channels:** email + LinkedIn first. WhatsApp is culturally normal in the UAE, but **cold WhatsApp can still breach rules and get the number blocked** (Section 9). Prefer WhatsApp **after** a reply, or to a business number clearly published for enquiries, and only once.

### 6.4 KSA (Riyadh, Jeddah, Dammam)
- **Why:** huge, fast-growing market, strong digital push, Arabic-first customers.
- **Best niches first:** clinics and dental/derma/dermatology centres, real estate (offices and developers' sales teams), salons and spas, restaurants/cafes, home services.
- **Arabic matters:** offer an **Arabic** version of the first email (template in Section 8.5). Have a native speaker review any Arabic before bulk sending. For the chatbot, say it "replies in the customer's language." For the Receptionist, **English and Arabic are included**, tested with them before go-live.
- **Price shown:** SAR, "prices exclude VAT."
- **Tone:** formal, respectful, relationship-first, patient. Use titles if known ("Dear Mr./Dr./Eng. {{last_name}}"). Slower decisions, expect a follow-up cadence over weeks.
- **Working week:** Sunday to Thursday, weekend Friday and Saturday. **Best send time (AST):** Sun to Thu, 9 to 11am. Avoid Friday and prayer times.
- **Calendar:** soft approach during Ramadan; avoid Eid periods. `[CHECK dates each year]`
- **Channels:** email + LinkedIn first; WhatsApp after a reply or to a published enquiry number.
- **Positioning:** "Arabic and English, 24/7, on your website." Do not mention Saudi-specific legal compliance (PDPL, localisation) as a claim. If asked, say the **client is responsible for its own privacy notices** and suggest checking with a local lawyer.

### 6.5 Time zones from Karachi (PKT = UTC+5, no daylight saving)
Use this to schedule sends so they arrive in local morning.

| Market | Local send window | Karachi time (PKT) |
|---|---|---|
| UAE (GST, UTC+4) | 9 to 11am | 10am to 12pm |
| KSA (AST, UTC+3) | 9 to 11am | 11am to 1pm |
| UK (GMT in winter, UTC+0) | 8 to 10am | 1 to 3pm (2 to 4pm PKT in British Summer Time) |
| USA East (EST, UTC-5) | 8 to 10am | 6 to 8pm (5 to 7pm PKT in US summer time) |
| USA Pacific (PST, UTC-8) | 8 to 10am | 9 to 11pm |

Tip: schedule emails (do not hand-send at night). Reply to prospects during their working day.

---

## 7. Channel rules

| Channel | Use for | Rule |
|---|---|---|
| **Cold email** | First touch, all four markets | Main channel. Under 120 words. One link. Opt-out line. |
| **LinkedIn** | Connection note + follow-up to owners/managers | 300-character note, no pitch in the request. Pitch after they accept. |
| **WhatsApp** | Warm replies, inbound enquiries, existing conversations, published business enquiry numbers | Do not mass-message cold numbers. One short message, identify yourself, easy opt-out. Never to US numbers cold. |
| **Phone (human)** | Optional follow-up | Human calls only. **Never AI cold calls.** |
| **Contact forms** on prospects' sites | Low-volume, personalised | Short and honest; do not spam. |

---

## 8. Templates

Placeholders: `{{first_name}}`, `{{business_name}}`, `{{city}}`, `{{niche}}`, `{{specific_observation}}`, `{{demo_link}}`, `{{booking_link}}`. Replace them all before sending. Mark unfilled ones `[ADD]`.

`{{demo_link}}` for the chatbot = `https://www.oxfordresume.com/services/ai-chatbot-for-business#demo`

### 8.1 Cold email: AI Chatbot (works for all markets, adjust spelling)

**Subject options (pick one; max 6 words works best):**
- Question about {{business_name}}'s website
- After-hours enquiries at {{business_name}}
- A chatbot for {{business_name}}
- Quick idea for {{business_name}}
- Never miss a website enquiry

**Version A, problem first**
```
Hi {{first_name}},

I was looking at {{business_name}}'s website and {{specific_observation}}.
When your team is busy or closed, visitors asking about prices or opening hours
often just leave.

We build AI chatbots that answer those questions 24/7, take the visitor's
details and send you the lead. You also get a simple dashboard to switch
services on or off and change prices and opening hours yourself.

You can try the interactive demo here (simplified; yours uses real AI built
from your own information): {{demo_link}}

Worth a 10-minute chat?

Leyla Scott
Oxford Resume | support@oxfordresume.com | WhatsApp +44 7456 063784
[ADDRESS]
If this isn't relevant, reply "stop" and I won't email again.
```

**Version B, demo first (very short)**
```
Hi {{first_name}},

Quick one: change a price on a dashboard, then ask a chatbot about it and it
updates instantly. That's how the website chatbot we build for {{niche}}
businesses works, and it answers customers 24/7.

Demo (2 minutes, simplified version): {{demo_link}}

If it looks useful for {{business_name}}, I can show you how it would work with
your services and prices.

Leyla Scott
Oxford Resume | support@oxfordresume.com
[ADDRESS]
Reply "stop" and I won't email again.
```

**Version C, question opener**
```
Hi {{first_name}},

How many website enquiries does {{business_name}} get outside opening hours,
and who answers them?

We set up a chatbot that replies day and night in your business's voice, only
from information you approve, and sends you the details of every enquiry.

Here's an interactive demo: {{demo_link}}

Happy to answer questions on reply.

Leyla Scott, Oxford Resume
[ADDRESS] | Reply "stop" to opt out.
```

### 8.2 Cold email: AI Receptionist (call to action = book a demo)

**Subject options:**
- Your website, answering by voice
- A receptionist for {{business_name}}'s website
- Never miss a visitor, even at night
- Quick demo for {{business_name}}?
- Visitors who can't reach you

**Version A**
```
Hi {{first_name}},

When someone lands on {{business_name}}'s website and can't get an answer, they
usually go to the next {{niche_plural}}. {{specific_observation}}

We build an AI receptionist that lives on your website. Visitors click a
button and talk to it, any time, in English or Arabic. It answers from the
information you approve, takes their name and number, and sends the lead to
your WhatsApp or email. We write and edit what it says for you.

It's an AI, it says so, and it's a website receptionist (not a phone line).

Want me to book you a short demo? Reply with a good day and time.

Leyla Scott
Oxford Resume | support@oxfordresume.com | WhatsApp +44 7456 063784
[ADDRESS]
If this isn't relevant, reply "stop" and I won't email again.
```

**Version B, short**
```
Hi {{first_name}},

Would a receptionist that talks to every visitor on {{business_name}}'s
website, 24/7, be useful? It answers from your own information and sends you
the details of anyone who wants to book or get a quote.

I can book you a short demo and set up a test you can try yourself. Interested?

Leyla Scott, Oxford Resume
[ADDRESS] | Reply "stop" to opt out.
```

### 8.3 Bundle email (best as follow-up or for businesses with high enquiry volume)
```
Hi {{first_name}},

Some visitors prefer to talk, others prefer to type. For {{business_name}} we
can set up both on your website:

- a voice receptionist (English and Arabic) that talks to visitors, and
- a chatbot with a dashboard where you change prices and hours yourself.

Both send you the lead, and if you take both, the chatbot setup fee is 20% off.
Chatbot demo: {{demo_link}}
Want me to book a short demo for the voice receptionist?

Leyla Scott, Oxford Resume | support@oxfordresume.com
[ADDRESS] | Reply "stop" to opt out.
```

### 8.4 Niche hook lines (swap into line 1 or 2 of any email above)

**Real estate (UK/UAE/US)**
- "A buyer is browsing your listings at 10pm and has a question. If nobody answers, they open the next agency's website."
- "Your agents are out at viewings. Who answers the website enquiry in the meantime?"
- UAE: "Property searches in Dubai peak after work hours and at weekends, when brokerages are busy or closed."

**Clinics and dentists**
- "New patients browse in the evening and book with whoever replies first."
- "Your front desk can't answer website questions while checking patients in."
- (US) Keep to hours, prices, appointment requests. No patient health information.

**Home services**
- "You can't answer a website enquiry from under a sink. The customer won't wait."
- (US) "Homeowners rarely leave a voicemail. They message the next contractor on Google."
- Solar: "Surveys, quotes and installation questions answered from your information, then sent to you."

**Salons, spas, restaurants**
- "Hands full mid-service, and meanwhile visitors are asking about hours and prices."
- "Customers decide to book in the evening, when you're closed."

### 8.5 Arabic versions (KSA and UAE). **Have a native speaker review before bulk sending.**

**Chatbot (Arabic)**
```
الموضوع: مساعد ذكي لموقع {{business_name}} يرد على العملاء 24/7

مرحباً {{first_name}}،

أنا ليلى سكوت من Oxford Resume. لاحظت أن عملاء {{business_name}} قد يسألون عن الأسعار والمواعيد خارج ساعات العمل.

نبني شات بوت ذكياً لموقعك يرد على العملاء على مدار الساعة بلغة العميل، ويجمع بياناتهم ويرسلها لك. ولوحة تحكم بسيطة تغيّر منها الخدمات والأسعار وساعات العمل بنفسك.

يمكنك تجربة العرض التفاعلي المبسّط هنا: {{demo_link}}

هل يناسبك اتصال قصير لمدة 10 دقائق؟

مع التحية،
ليلى سكوت
Oxford Resume | support@oxfordresume.com | واتساب: 447456063784+
[ADDRESS]
إذا لم يكن هذا مناسباً، ردّ بكلمة "إيقاف" ولن نراسلك مرة أخرى.
```

**AI Receptionist (Arabic)**
```
الموضوع: موظف استقبال ذكي لموقع {{business_name}}

مرحباً {{first_name}}،

أنا ليلى سكوت من Oxford Resume. نبني موظف استقبال بالذكاء الاصطناعي يعمل على موقعك الإلكتروني: يضغط الزائر على زر ويتحدث معه صوتياً في أي وقت، بالعربية أو الإنجليزية.

يجيب من المعلومات التي تعتمدها أنت، ويأخذ اسم الزائر ورقمه ويرسل لك التفاصيل عبر واتساب أو البريد. هو يعمل على الموقع (وليس على خط هاتف) ويعرّف بنفسه أنه ذكاء اصطناعي.

هل أحجز لك عرضاً تجريبياً قصيراً؟ أخبرني بالوقت المناسب.

مع التحية،
ليلى سكوت
Oxford Resume | support@oxfordresume.com | واتساب: 447456063784+
[ADDRESS]
للإيقاف: ردّ بكلمة "إيقاف".
```

### 8.6 Follow-up sequence (send 3 follow-ups, then stop)

| Step | When | Goal |
|---|---|---|
| Email 1 | Day 0 | Problem + demo / book demo |
| Follow-up 1 | Day 3 | Short nudge, new angle |
| Follow-up 2 | Day 7 | Value / answer likely objection |
| Break-up | Day 12 | Polite close, leave door open |

In KSA and for senior owners, stretch to days 0, 4, 10, 18.

**Follow-up 1 (new angle, never "just checking in")**
```
Hi {{first_name}},

One more idea: the dashboard lets you switch a service off or change a price,
and the chatbot uses it immediately. No developer, no waiting for us.

Demo: {{demo_link}}

Is this something {{business_name}} would use?

Leyla
```

**Follow-up 2 (objection pre-empt)**
```
Hi {{first_name}},

Common worry: "will it say something wrong?" It's built only from information
you approve, and anything it doesn't know goes to your team. It also says it's
an AI.

If useful, I can show you how it would handle {{business_name}}'s five most
common questions. Want a 10-minute look?

Leyla
```

**Break-up**
```
Hi {{first_name}},

I'll stop emailing so I don't fill your inbox. If missed website enquiries ever
become a problem, just reply and I'll set up a quick demo.

All the best with {{business_name}},
Leyla
```

### 8.7 LinkedIn

**Connection request (under 300 characters)**
```
Hi {{first_name}}, I work with {{niche}} businesses on AI chat and voice assistants for their websites. Thought it'd be good to connect.
```

**After they accept**
```
Thanks for connecting, {{first_name}}. I help {{niche}} businesses answer website visitors 24/7 (chatbot and voice receptionist) so fewer enquiries are missed. Here's a quick interactive demo of the chatbot dashboard: {{demo_link}}. Happy to show how it would work for {{business_name}} if useful.
```

### 8.8 WhatsApp (only for warm replies, inbound enquiries, or a business number published for enquiries; never cold to US numbers)

**First message (after an email reply or inquiry)**
```
Hi {{first_name}}, it's Leyla from Oxford Resume. Thanks for your reply. Here's the chatbot demo: {{demo_link}}. If you'd like, I can book a short call to show how it would work for {{business_name}}. What time suits you?
```

**Cold-to-published-number (UAE/KSA/UK only, once, honest, easy opt-out)**
```
Hi, this is Leyla from Oxford Resume. We build AI chatbots and website voice receptionists for {{niche}} businesses so visitors get answers 24/7. May I send you a short demo link? Reply STOP and I won't message again.
```

**Follow-up (once, 3 to 4 days later)**
```
Hi {{first_name}}, just following up on my note about answering {{business_name}}'s website enquiries 24/7. Happy to send the demo link or book 10 minutes, whichever is easier.
```

**After they say yes to the Receptionist**
```
Great. I'll book your demo. To set up a test you can try, could you send: your website, business type, country, services and prices, opening hours, and the 15 questions customers ask most? Email or WhatsApp is fine.
```

---

## 9. Compliance cheat-sheet (general, not legal advice; confirm with a lawyer)

| Market | Cold email (B2B) | Key must-dos |
|---|---|---|
| **USA** | Allowed without prior consent (CAN-SPAM) | Real sender name, **honest subject line**, **physical postal address** in every email, a clear opt-out that you honor promptly. No cold SMS/WhatsApp (TCPA). Never AI cold calls. Clinics: HIPAA caution. |
| **UK** | Generally allowed to **corporate subscribers** (Ltd, LLP, PLC) under PECR; **sole traders and some partnerships need consent** | Identify the sender, give an opt-out, be able to say where you got the contact, relevant (legitimate-interest) targeting. Keep a suppression list. |
| **UAE** | B2B email is common; consent and data-protection rules apply (federal PDPL) | Honest sender, clear opt-out, relevant targeting, respect "stop." Avoid mass cold WhatsApp. |
| **KSA** | B2B email is common; PDPL and telecom regulator rules on marketing messages apply | Honest sender, opt-out, relevant targeting, respect "stop." Arabic option. Avoid mass cold WhatsApp. |

**All markets:**
- Keep a **do-not-contact list**. Anyone who replies "stop" is never contacted again, on any channel.
- Use business emails of decision-makers only. Do not buy random consumer lists.
- Say the bot is an AI. Do not mislead about it.
- If asked about recording, privacy or data protection: the **client is responsible for its own notices**. We recommend a short "this conversation may be recorded" notice or no recording. Voice is handled by a third-party voice platform. Suggest they ask a local lawyer.
- Never promise results. Never give legal, medical, financial advice.

**Deliverability (so emails reach the inbox):**
- Send from a named mailbox (e.g. `leyla@...`), not only the shared `support@`. Consider a **separate sending domain** so the main domain's reputation is protected.
- Set up **SPF, DKIM and DMARC**. Warm up new inboxes for 2 to 3 weeks. Start at 20 to 30 emails/day per inbox, then grow slowly.
- Plain text, no images, at most one link, no attachments, no open-tracking pixels if you can avoid them.
- Verify email addresses before sending (bounces over 3% hurt you).

---

## 10. Reply handling (objections and common questions)

| Prospect says | Reply (adapt to market) |
|---|---|
| **"How much?"** | Use the price script (Section 4.4) with the right currency. Give setup + monthly together, plus included conversations/chats and tax note. |
| **"Is it really AI? Does it understand?"** | "Yes. The demo you tried is a simplified version that shows how the dashboard controls the chatbot. Your real chatbot uses AI built from your business information, so it understands natural questions. I can show you how it would handle your top 5 questions." |
| **"We already have a chatbot / receptionist"** | "Good, then you know the value. Ours adds a dashboard where you change prices, services and hours yourself, and we write and edit the persona for you. Happy to show the difference in 10 minutes. No pressure." Do not name or knock competitors. |
| **"Will it say something wrong?"** | "It's built only from information you approve, it says it's an AI, and anything it isn't sure about goes to your team. We test it with your real questions before it goes live." Never say "never makes mistakes." |
| **"Does it answer my phone?"** | "No. It lives on your website and talks to visitors there, like a chatbot that talks. Phone answering can be quoted separately." Never promise outbound calls. |
| **"Arabic?"** | "Yes, English and Arabic are included for the AI Receptionist, and we test the Arabic voice with you before go-live. The chatbot replies in the language the customer writes in." Other languages: tested first and quoted. |
| **"Can it book into my calendar?"** | "At launch it takes the request and sends it to you straight away. Calendar or booking-system integration is custom work, quoted separately." |
| **"What about patient / customer privacy?"** | "You stay responsible for your own notices. We recommend a short notice that the conversation may be recorded, or recording off. US clinics should speak to us before it handles patient health information, as HIPAA may apply. A local lawyer can advise on your rules." |
| **"How long to go live?"** | Chatbot: "We build and style it, you test it, then it goes live. I'll confirm the timeline once I see your information." Receptionist: "We confirm launch details for your country after your demo." Do not promise days. |
| **"Contract?"** | "No long contract. 30 days notice. Setup refund terms are on our refund page." |
| **"Too expensive"** | "Fair. Compared with a full-time receptionist, a plan costs far less each month and covers evenings, weekends and busy moments. If budget is tight, the chatbot alone ({{chat_monthly}}/mo) is the lighter option. Paying 12 months in advance takes 10% off the monthly fee." |
| **"Send me more info"** | Send the demo link, the right niche page, and two sentences. Offer a call. Do not send a long PDF. |
| **"Not interested" / "stop"** | "Understood, thanks for letting me know. I won't contact you again." Add to do-not-contact list. |
| **"Who are you / are you real?"** | Answer as Leyla Scott from Oxford Resume, with the website and email. (If the sender is an AI-written message, the human sender still stands behind it.) |

---

## 11. Marketing suggestions and quick wins (targeting USA, UK, UAE, KSA)

### 11.1 Campaign structure (do this first)
1. **One country + one niche per campaign.** Examples: "Dubai real-estate brokerages", "UK dental practices", "US HVAC contractors", "Riyadh clinics."
2. **List of 50 to 100 businesses** per campaign from Google Maps, LinkedIn Sales Navigator, directories (Bayut/Property Finder for property, local chamber lists, trade bodies). Pick businesses with a real website (the bot needs one).
3. **Personalise line 2** with one real observation from their site (no live chat, form only, "call us" only, opening hours listed, many listings, booking by phone).
4. **3-step follow-up** (Section 8.6), then stop.
5. **Measure:** open rate is unreliable; track **replies, positive replies, demos booked, closed**. Aim for 3 to 5% positive reply on a good list.

### 11.2 Where to start (priority order, by revenue potential vs effort)
| # | Market + niche | Why |
|---|---|---|
| 1 | **UAE real estate** and **UAE clinics/med spas** | High enquiry volume, WhatsApp-driven, English + Arabic is a differentiator |
| 2 | **UK estate/letting agents** and **dental practices** | Easy communication, English, many independents |
| 3 | **US home services** (HVAC, plumbing, roofing, solar) | Most missed enquiries, high job value; email only |
| 4 | **KSA clinics and real estate** | Big market; slower cycle; use the Arabic template |
| 5 | Salons, restaurants, hotels, gyms (any market) | Chatbot is the easy first sale |

### 11.3 Offer and positioning
- **Lead with the demo, not the product.** "Change a price, ask the chatbot, it updates" is the hook. It makes the dashboard benefit obvious in 30 seconds.
- **Sell the dashboard.** Competitors' bots are often a black box. "You change prices and hours yourself" is concrete.
- **Sell the bundle after the first yes.** Start with the lighter product, then offer the 20% bundle setup discount.
- **Land-and-expand:** start with Starter (Receptionist) or the chatbot; upsell to Business/Pro or an extra branch.
- **Annual prepay (10% off monthly)** is your only discount lever. Use it to close, not to start the conversation.
- **Be honest about the demo being simplified.** It builds trust and avoids refund disputes.

### 11.4 Build proof (you have none yet, so create it)
- Get your **first 2 to 3 clients** (a friendly business, a UK or Pakistan local one) and ask for a short written testimonial **with permission** to publish. Put real ones on the site, then add one line to your emails. Do not use any claim before you have it.
- Record a **2 minute video** of the demo (dashboard + chatbot) per niche, host unlisted, and link it. Post one per week on LinkedIn.
- Create one **case-study page** per client (what they asked, what we set up, what the owner controls). Avoid invented numbers.

### 11.5 Channels beyond cold email
- **LinkedIn:** post weekly demos; connect with owners before emailing.
- **Partners:** web designers, SEO and marketing agencies, who build websites for the same businesses. A referral arrangement (the business plan suggested 20% commission) can bring clients. `[CHECK: decide and write the terms before offering]`
- **Marketplaces:** Fiverr/Upwork gigs for early reviews.
- **Local SEO:** the site already has industry pages. Add **country pages** (e.g. `/ai-receptionist-dubai`, `/ai-chatbot-uk`) and **Arabic pages** for KSA/UAE.
- **Google Business Profile / directories:** list the company under "AI chatbot" and "AI receptionist" categories.

### 11.6 30-day plan
| Week | Action |
|---|---|
| 1 | Fix the items in 11.7. Set up sending domain, SPF/DKIM/DMARC, warm-up. Build the first list (50 businesses, one niche, one country). Record the demo video. |
| 2 | Send Email 1 to 25/day. Connect on LinkedIn. Book demos from replies. |
| 3 | Send follow-ups. Review replies, adjust subject lines and hooks. Start the second niche/country list. |
| 4 | Break-up emails, count results, ask the first clients for testimonials, write the first case study, start the next campaign. |

Daily habit: 20 personalised emails, 5 follow-ups, 1 LinkedIn post, reply to everyone the same day.

### 11.7 Fix list for the website and files (things I noticed in the repo)
1. **Sender name mismatch:** emails come from **Leyla Scott**, but the About page shows **Grace Michell** (`lib/site.js`, `founder`). Either update the site to include Leyla, or use one name everywhere. Prospects check.
2. **No booking link:** `site.booking` is empty, so there is no "Book a demo" button. Add a Cal.com/Calendly link and use `{{booking_link}}` in emails. This will raise demo bookings.
3. **Physical address for US emails:** CAN-SPAM requires a postal address in every commercial email. Add one (a registered address or a mailbox service).
4. **Voice demo is simulated:** the `/services/ai-receptionist` page and copy say the live voice platform is still being connected. Cold emails must not claim a live voice agent until it is connected and tested. When it is live, update Section 3.2.
5. **Pricing display:** keep fixed local prices; make sure the USD/AED/SAR numbers match this file after any change in `lib/voice.js`.
6. **Chatbot persona typo:** `lib/chatbot-persona.js` repeats the "Pro suits a busy or multi-branch business" line in the plan-fit sentence. Clean it up.
7. **Language note for Arabic:** the site says Arabic is included for the voice agent; make sure the chatbot page says clearly that it replies in the customer's language, so emails and site match.
8. **Add trust pages:** a real case study, a "how we handle your data" page, and testimonials once you have them.
9. **Not used here:** the business plan PDF's "founding client" offer and "live in about 4 days" claim are **not** on the site. Do not use them unless you decide to publish them.

---

## 12. Quick task prompts you can paste with this file

- "Using the attached file, write 3 cold email variants for the **AI Receptionist** for **dental clinics in Dubai**. Business: {{name}}, site observation: {{x}}."
- "Write the **full 4-email sequence** for **UK estate agents** for the **chatbot**."
- "Write an **Arabic** cold email for a **Riyadh dermatology clinic** (chatbot) and one for the Receptionist."
- "Write a **WhatsApp** message to a **Sharjah salon** that replied to my email."
- "Turn this prospect's website text into a **personalised first line** and a subject line."
- "Reply to this objection from a **US HVAC owner**: {{paste}}."
- "Make a **list of 20 hook lines** for **UAE restaurants**."
- "Review my draft email against the rules in the attached file and fix it."

**Output format the LLM should use:** subject line (if email) + body + signature block + 1-line note on what was personalised and what `[ADD]` placeholders remain. For multiple variants, label each by angle (problem-first, demo-first, question, short).

---

*End of file. Last checked against the repo: 14 December 2026. This is marketing guidance, not legal advice. Have a lawyer confirm local rules before large campaigns.*
