# Admin PWA (installable sales dashboard)

Last updated: 18 Dec 2026

## What we are doing
Making **only the admin area** (`/admin/login` and `/admin/outreach/*`) installable as a phone/desktop app
("Oxford Resume Admin") for the 2-person sales team (up to about 4 devices).
The **public website is NOT a PWA** on purpose: it has no manifest, so visitors are never offered an install.

## How it is scoped to admin only
- Manifest, install banner and service worker are wired in `app/admin/layout.js`, which only wraps `/admin/*`.
- Manifest `scope` is `/admin/` and `start_url` is `/admin/outreach`.
- Service worker is served from `/admin/sw.js`, so its scope can only be `/admin/`.
- Login still works as before (signed cookie, 30 days, only emails in `ADMIN_EMAILS`). The PWA adds no new access.

## Plan: 2 phases

### Phase 1: Installable (DONE, built, needs your real-phone test)
- [x] Admin icons from your logo: `public/admin-icons/` (192, 512, maskable 512, apple-touch 180)
- [x] Manifest route: `app/admin/manifest.webmanifest/route.js` (name "Oxford Resume Admin", short name "OR Admin", navy theme `#0a1430`, standalone)
- [x] Minimal service worker: `app/admin/sw.js/route.js` (pass-through, caches nothing, so admin data is always live)
- [x] Admin layout: `app/admin/layout.js` (manifest link, theme colour, iPhone title and icon, noindex)
- [x] Install banner: `app/admin/AdminInstall.js` (Android/Chrome Install button, iPhone "Share, Add to Home Screen" guide, hidden once installed, "Not now" hides it 14 days)
- [x] Checked locally: manifest and sw.js load with correct headers; admin pages include the manifest; public pages do not.

### Phase 2: Offline screen and polish (LEFT)
- [ ] Branded "You are offline" screen for admin (Retry button) instead of the browser error page
- [ ] Service worker rules: never cache admin pages, API calls or form posts; only cache the offline screen and icons; versioned cache
- [ ] Safe-area spacing (iPhone notch and home bar) in `Shell.js` header and bottom area
- [ ] Standalone-mode checks: no browser back button, so make sure every admin page has a clear way back; external links (WhatsApp, Gmail) open correctly
- [ ] Optional: app shortcuts (long-press icon: Today, Leads, Enquiries, Compose)
- [ ] Optional: 2 to 4 screenshots in the manifest for a richer Android install dialog
- [ ] Final test on real devices, then update this file

## Test Phase 1 (after deploying to Vercel)
1. Open `https://oxfordresume.com/admin/login` in **Chrome on Android**. Install banner appears (or menu, "Install app").
2. After installing, open the "OR Admin" icon: it opens full-screen, no address bar, at the login or Today page.
3. **iPhone**: open the same link in **Safari**, banner shows the steps: Share, then Add to Home Screen.
4. Check `https://oxfordresume.com/` shows **no** install option.
5. Log in as each team member on each device. Each device keeps its own 30-day login.
Desktop Chrome/Edge also shows an install icon in the address bar.

## Good to know
- There is no technical limit on devices. Anyone whose email is in `ADMIN_EMAILS` and who has the password can install it on any device. To restrict it, remove their email from `ADMIN_EMAILS`.
- iPhone has no automatic install prompt (Apple rule), so the banner only explains the manual steps.
- Updating the app is automatic: it is the live website, so every Vercel deploy updates it everywhere.
- The service worker file is `no-cache`, so changes to it reach devices quickly.
- To uninstall: long-press the icon and remove it (Android) or delete it from the home screen (iPhone).
- The project root has an old unused `/admin` folder (duplicate of `app/admin`). Next.js ignores it. Safe to delete later after you confirm.

## Files added or changed (Phase 1)
New: `app/admin/layout.js`, `app/admin/AdminInstall.js`, `app/admin/manifest.webmanifest/route.js`, `app/admin/sw.js/route.js`, `public/admin-icons/*`, `ADMIN_PWA.md`
Changed: `PROJECT.md` (one note at the top). No existing admin page or public page was edited.
