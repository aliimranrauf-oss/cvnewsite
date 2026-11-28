# Project: Gulf Career Services Website

## What we are building
A global-looking service website selling **ATS CVs, LinkedIn optimisation and AI portfolio websites**, targeting professionals in the **UAE and KSA** (global clients welcome). Brand name is English with no Gulf keywords; UAE/KSA keywords live in page content and URLs for SEO.

**Stack:** Next.js (App Router) + Tailwind CSS v4, GitHub, Vercel. Supabase and Claude API to be added.

## Done
- [x] Positioning, page list, package structure, style direction
- [x] Home page: hero with before/after ATS CV card, services, Gulf CV section, AED packages, process, FAQ, final CTA, footer, mobile WhatsApp button
- [x] Brand/pricing/WhatsApp config in one file: `lib/site.js`
- [x] Home page redesign: document-style hero, bento services, Gulf CV header, free-tool section, shared header/footer, mobile menu
- [x] Free ATS Score Checker at `/ats-checker` (PDF/DOCX/TXT or pasted text, job ad matching, report, WhatsApp handoff). Uses Claude when `ANTHROPIC_API_KEY` is set, otherwise a built-in rules scorer
- [x] Leads saved to Supabase `ats_leads` when env vars are set (`supabase/leads.sql`)
- [x] Naming direction: English, includes "CV" or "Resume"

## Left to do
### Before launch
- [ ] Choose final brand name and domain (check domain price + renewal, social handles)
- [ ] Edit `lib/site.js`: brand name, WhatsApp number, email, final AED prices
- [ ] Confirm the "48-hour delivery" promise is realistic
- [ ] Privacy, Terms and Refund pages (footer links are placeholders)
- [ ] Add real testimonials/results once you have clients (none are shown now on purpose)
- [ ] Favicon, logo, Open Graph image
- [ ] Add Vercel Analytics or Google Analytics

### Pages
- [ ] `/services` and per-service pages
- [ ] SEO landing pages: `/cv-writing-dubai`, `/cv-writing-abu-dhabi`, `/cv-writing-saudi-arabia`, `/ats-cv-uae`, `/linkedin-optimization-uae`, `/ai-portfolio-website-dubai` (unique content on each)
- [ ] `/samples` (anonymised CVs and portfolio demos)
- [ ] `/blog` (UAE CV format, Saudization, expat job search)
- [ ] `/about`, `/contact` (booking via Cal.com)

### Features
- [ ] ATS checker: add Claude key + Supabase env vars on Vercel, send the report by email, replace in-memory rate limit with Upstash/Vercel KV
- [ ] AI chatbot (Claude API, services-only system prompt, WhatsApp handoff)
- [ ] Supabase: leads, orders, client files, login
- [ ] Client dashboard (drafts, revisions)
- [ ] English/Arabic toggle with RTL

### Payments and business
- [ ] Payoneer account (Individual or Sole Proprietor, from Pakistan); start with Payment Links/Requests
- [ ] Optional later: US LLC + EIN + US bank + Stripe for card checkout on site
- [ ] Accountant check: NTN, filer status, tax on foreign income

## Environment
Copy `.env.example` to `.env.local` locally, and add the same variables in Vercel under Settings, Environment Variables. All are optional; the checker works without them.

## Run locally
```bash
npm install
npm run dev
```

## Deploy
1. Push this folder to a GitHub repo.
2. On vercel.com choose Add New, then Project, import the repo, and deploy (no settings needed).
3. Add the custom domain under Project Settings, then Domains.

## Design tokens
Ink `#10201a`, Paper `#f7f8f5`, Emerald `#0b4d3a`, Mint `#e3efe8`, Sand `#b8893b`. Fonts: Newsreader (headings), Plus Jakarta Sans (body).
