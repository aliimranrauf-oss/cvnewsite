> **Update (Admin PWA):** only the admin area is an installable app ("Oxford Resume Admin"); the public site is not. Both phases built (install, offline screen, back button, safe areas, shortcuts). Only your real-device test is left. See `ADMIN_PWA.md`.

> **Update (Sales upgrade):** the outreach tracker became a shared 2-person sales system (leads pipeline, send from dashboard, AI writing assistant, enquiries admin, team logins). Run `supabase/sales-upgrade.sql` and read `SALES_UPGRADE.md`.

> **Update (AI Receptionist, website voice):**
> - The voice service is now called **AI Receptionist** (page `/services/ai-receptionist`; the old `/services/ai-call-agent` redirects). It lives on the client's **website** and talks to visitors by voice, like a chatbot that talks. No phone numbers. Phone answering can be quoted separately.
> - English and Arabic, setup fee plus monthly plan, persona edited by us (call, WhatsApp or form). Simulated demo: `components/VoiceDemo.js`.
> - **All prices for this service and the business chatbot live in `lib/voice.js`** (GBP, USD, AUD, AED, SAR, fixed, no live conversion). The business chatbot is setup + monthly (no longer a one-off).
> - Four industry pages from `lib/voice.js` (`niches`): `/ai-receptionist-real-estate`, `-clinics-dentists`, `-home-services`, `-salons-restaurants`. Rendered by `app/[slug]/page.js` and `components/NichePage.js`.
> - **Hero images:** every service page uses `components/ServiceHero.js`. Upload `1200 x 1500 px` (4:5) WebP files to `public/images/heroes/`, named after the page slug (for example `ai-receptionist.webp`, `cv-writing.webp`). A missing file shows soft artwork instead.
> - The ATS Checker link was removed from the navbar (the page and the footer link still exist).
> - Currency switcher: `components/RegionPricing.js` + `components/useRegion.js`.
> - Legal: disclaimers, Terms, Refund and Privacy sections for the AI receptionist and chatbot (`lib/legal.js`). Have a lawyer review them.
> - Website chatbot persona and knowledge: `lib/chatbot-persona.js`, `lib/chat-knowledge.js` (reads `voiceKnowledge()` from `lib/voice.js`).
> - **Not connected yet:** Vapi (voice) and the real client chatbot. The demo is a simulation. See the two PDFs in the root.

> **Update (Business AI Chatbot + price change):**
> - New flagship product: **AI Chatbot for Business** (`/services/ai-chatbot-for-business`), £1,599, with a live interactive demo (admin dashboard + chatbot, `components/BusinessDemo.js`). Also on the home page, nav, footer, prices and in the chatbot's knowledge.
> - **All earlier prices were doubled.** Prices live in `lib/site.js` (`packageGroups` and the `prices` object). FAQs, service pages and the chatbot read from there, so edit prices in one place only.
> - The site chatbot persona (`lib/chatbot-persona.js`) now serves both job seekers and business owners.
> - To change the business price: edit `prices.business` in `lib/site.js`.

> **Update (UK pivot):** the site now targets UK job seekers and prices are in GBP. Gulf landing pages were removed. Packages and prices live in `lib/site.js` (`packageGroups`, placeholders, set your own). Service copy is in `lib/content.js`. Blog and reviews read Supabase tables `blogs` and `reviews` (`supabase/blog-reviews.sql`).

# Project: Gulf Career Services Website

## What we are building
A global-looking service website selling **ATS CVs, LinkedIn optimisation and AI portfolio websites**, targeting professionals in the **UAE and KSA** (global clients welcome). Brand name is English with no Gulf keywords; UAE/KSA keywords live in page content and URLs for SEO.

**Stack:** Next.js (App Router) + Tailwind CSS v4, GitHub, Vercel. Supabase and Claude API are optional and switch on through environment variables.

## Plan in two phases
- **Phase 1 (done, this zip):** launch readiness. Legal pages, favicon and share image, analytics, services pages, six SEO landing pages, About, Contact, sitemap and robots.
- **Phase 2 (next):** samples page, blog, AI chatbot, Supabase orders/login/client dashboard, English/Arabic toggle, emailed ATS reports, payments setup guide.

## Done
- [x] Positioning, page list, package structure, style direction, naming direction
- [x] Redesigned home page (document-style hero, services, Gulf CV section, free-tool section, AED packages, process, FAQ, final CTA)
- [x] Free ATS Score Checker `/ats-checker`: PDF/DOCX/TXT or pasted text, job-ad keyword match, scored report, WhatsApp handoff. Uses Claude if `ANTHROPIC_API_KEY` is set, otherwise a built-in rules scorer. Leads saved to Supabase `ats_leads` if configured (`supabase/leads.sql`)
- [x] **Phase 1:**
  - [x] `/services` plus `/services/ats-cv-writing`, `/services/linkedin-optimisation`, `/services/ai-portfolio-website`
  - [x] SEO landing pages with unique copy, FAQ and structured data: `/cv-writing-dubai`, `/cv-writing-abu-dhabi`, `/cv-writing-saudi-arabia`, `/ats-cv-uae`, `/linkedin-optimization-uae`, `/ai-portfolio-website-dubai`
  - [x] `/about`, `/contact` (Cal.com button appears when `site.booking` is set)
  - [x] `/privacy`, `/terms`, `/refund` (drafts, see "Review before launch")
  - [x] Favicon (`app/icon.svg`), Open Graph share image, `sitemap.xml`, `robots.txt`, canonical URLs
  - [x] Vercel Analytics, optional Google Analytics 4 (`NEXT_PUBLIC_GA_ID`)
  - [x] New header and footer linking every page, mobile menu

## Your to-do before launch (only you can do these)
- [ ] Choose final brand name and domain (check domain price + renewal, social handles)
- [x] WhatsApp number set (+44 7456 063784) and About page shows Grace Michell (edit her bio in `lib/site.js`)
- [ ] Edit `lib/site.js`: `name`, `legalName`, `email`, `country`, `governingLaw`, `booking`, final AED prices in `packages`
- [ ] Set `NEXT_PUBLIC_SITE_URL` on Vercel to your real domain (sitemap, canonical and share links use it)
- [ ] Logo and favicon done (public/logo.png, app/icon.png, app/favicon.ico, app/apple-icon.png)
- [ ] Confirm the "48-hour delivery" promise is realistic
- [ ] Add real testimonials/results once you have clients (none are shown now on purpose)
- [ ] Add the Claude API key and Supabase variables on Vercel when ready (see `.env.example`)
- [ ] Submit `/sitemap.xml` in Google Search Console after launch

## Review before launch
- **Legal pages are drafts.** `lib/legal.js` holds the text. I chose these defaults, so confirm or change them: refund 100% before work starts, 50% after start and before the first draft, none after the draft is delivered; checker leads kept up to 24 months; governing law is England and Wales. Ask a lawyer or accountant to review before you take payments.
- **Claims to confirm are true for you:** "reply the same day" (FAQ, Contact), "48-hour delivery", the services and add-ons listed.
- **SEO pages:** the market notes (Saudization, Emiratisation, degree/registration norms) are general. Read them once and adjust anything that does not match your experience.

## Phase 2 (left to do)
- [ ] `/samples` (anonymised CVs and portfolio demos; needs your real or consented examples)
- [x] `/blog` and `/blog/[slug]` (Supabase `blogs`, 3 starter posts until you publish your own; see `supabase/blog-reviews.sql`)
- [x] Client reviews: `/reviews` (list + submit form, moderated via Supabase `reviews`), home page reviews carousel (hidden until a review is approved)
- [ ] AI chatbot (Claude API, services-only system prompt, WhatsApp handoff)
- [ ] Supabase: orders, client files, login
- [ ] Client dashboard (drafts, revisions)
- [ ] English/Arabic toggle with RTL
- [ ] Email the ATS report to the visitor (e.g. Resend); replace in-memory rate limit with Upstash/Vercel KV
- [ ] Payments guide: Payoneer account (Individual or Sole Proprietor), start with Payment Links/Requests
- [ ] Optional later: US LLC + EIN + US bank + Stripe for card checkout on site
- [ ] Accountant check: NTN, filer status, tax on foreign income

## Where things live
- `lib/site.js`: brand, contact, prices, URL (edit this first)
- `lib/content.js`: all services and SEO landing page copy
- `lib/legal.js`: Privacy, Terms, Refund text
- `lib/ats.js`: ATS scoring (Claude and rules-based engines)
- `app/api/ats-check/route.js`: checker API (file reading, scoring, lead saving)
- `components/ContentPage.js`: template for services and landing pages

## Run locally
```bash
npm install
npm run dev
```
Copy `.env.example` to `.env.local` for optional keys. Everything works without them.

## Deploy
1. Push this folder to a GitHub repo.
2. On vercel.com choose Add New, then Project, import the repo, and deploy.
3. Add the custom domain under Project Settings, then Domains.
4. Add environment variables under Settings, then Environment Variables, and redeploy.

## Design tokens
Ink `#10201a`, Paper `#f7f8f5`, Emerald `#0b4d3a`, Mint `#e3efe8`, Sand `#b8893b`, Brick `#a4452c` (low scores only). Fonts: Newsreader (headings), Plus Jakarta Sans (body).

## Update (Oxford Resume rebrand)
- Brand: **Oxford Resume**, domain `oxfordresume.com`, email `support@oxfordresume.com` (all set in `lib/site.js`).
- `/disclaimer` page added (no affiliation with Oxford, no guaranteed results, AI content, not professional advice). Same text is in Terms and About; edit once in `lib/legal.js` (`disclaimers`).
- Contact page now has an order/enquiry form. Run `supabase/enquiries.sql`, then view submissions in Supabase Table Editor, `enquiries`.
- Coming soon: personal AI chatbot setup and more career services (mentioned in About and Terms).
