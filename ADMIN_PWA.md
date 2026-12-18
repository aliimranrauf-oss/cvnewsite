# Admin PWA (installable sales dashboard)

Last updated: 18 Dec 2026

## What we are doing
Making **only the admin area** (`/admin/login` and `/admin/outreach/*`) installable as a phone/desktop app
("Oxford Resume Admin") for the 2-person sales team (up to about 4 devices).
The **public website is NOT a PWA** on purpose: it has no manifest, so visitors are never offered an install.

## Status: both phases built. Only your real-device test is left.

## How it is scoped to admin only
- Manifest, install banner and service worker are wired in `app/admin/layout.js`, which only wraps `/admin/*`.
- Manifest `scope` is `/admin/` and `start_url` is `/admin/outreach`.
- Service worker is served from `/admin/sw.js`, so its scope can only be `/admin/`.
- Login is unchanged (signed cookie, 30 days, only emails in `ADMIN_EMAILS`). The PWA adds no new access.

## Phase 1: Installable (DONE)
- [x] Admin icons from your logo: `public/admin-icons/` (192, 512, maskable 512, apple-touch 180)
- [x] Manifest route: `app/admin/manifest.webmanifest/route.js`
- [x] Admin layout: `app/admin/layout.js` (manifest link, navy theme colour, iPhone title and icon, noindex)
- [x] Install banner: `app/admin/AdminInstall.js` (Android/Chrome Install button, iPhone "Share, Add to Home Screen" guide, hidden once installed, "Not now" hides it 14 days)

## Phase 2: Offline screen and polish (DONE)
- [x] Offline screen: if there is no internet, opening an admin page shows a branded "You are offline" card with a Try again button; it reloads by itself when the connection returns. The screen is built into `app/admin/sw.js/route.js` so it works with zero internet.
- [x] Safe service worker rules: stores ONLY the offline screen and the icon. Admin pages, API calls, form posts, and lead data are never cached (nothing private stays on the phone). Cache is versioned (`VERSION` in `sw.js/route.js`); old caches are deleted automatically.
- [x] Safe-area spacing for iPhone notch and home bar (`app/admin/outreach/admin.css`, applies only inside the installed app) plus `viewportFit: "cover"` in `app/admin/layout.js`
- [x] Back button: the installed app shows a Back arrow in the header on every page except Today (`Shell.js`). Hidden in the normal browser.
- [x] External links checked: WhatsApp, Gmail and website links already use `target="_blank"` / `window.open` with `noopener`, so they open outside the app correctly. No change needed.
- [x] App shortcuts: long-press the icon (Android) for Today, Leads, Enquiries, Compose.
- [x] Tested here: offline logic simulated (live page when online, offline screen when not, POSTs, /api and /_next untouched, old cache deleted); manifest, shortcuts, login and the dashboard shell render without errors.
- [ ] SKIPPED: manifest screenshots. They need real screenshots of your logged-in dashboard (private lead data). Optional; only makes the Android install dialog look richer. Send 2 to 4 phone screenshots and they can be added.

## Test on real devices (after deploying to Vercel)
1. **Android Chrome**: open `https://oxfordresume.com/admin/login`. Banner appears (or menu, "Install app"). Install, then open "OR Admin": full-screen, no address bar.
2. **iPhone Safari**: same link. Banner shows Share, then Add to Home Screen. Open the icon; the status bar should look clean and the header not touch the notch.
3. **Offline**: in the installed app turn on airplane mode, then open or refresh a page. You should see the "You are offline" card. Turn it off: it reloads to the live page.
4. **Back button**: open Leads, then a company. A Back arrow shows in the header and works.
5. **Shortcuts (Android)**: long-press the icon; four shortcuts show.
6. Check `https://oxfordresume.com/` shows **no** install option.
7. Log in as each team member on each device. Each device keeps its own 30-day login.
Desktop Chrome/Edge also shows an install icon in the address bar.

## Good to know
- No technical device limit. Anyone whose email is in `ADMIN_EMAILS` with the password can install on any device. To remove someone, delete their email from `ADMIN_EMAILS`.
- iPhone has no automatic install prompt (Apple rule), so the banner only explains the manual steps.
- Updates are automatic: the app is the live website, so every Vercel deploy updates it everywhere.
- If you ever change `sw.js/route.js`, bump `VERSION` there so devices drop the old offline cache.
- To uninstall: long-press the icon and remove it (Android) or delete it from the home screen (iPhone).
- The project root has an old unused `/admin` folder (duplicate of `app/admin`). Next.js ignores it. Safe to delete later after you confirm.

## Files
New (phase 1): `app/admin/layout.js`, `app/admin/AdminInstall.js`, `app/admin/manifest.webmanifest/route.js`, `app/admin/sw.js/route.js`, `public/admin-icons/*`, `ADMIN_PWA.md`
Changed (phase 2): `app/admin/sw.js/route.js` (offline), `app/admin/manifest.webmanifest/route.js` (shortcuts), `app/admin/layout.js` (viewport-fit), `app/admin/outreach/Shell.js` (back button), `app/admin/outreach/icons.js` (back icon), `app/admin/outreach/admin.css` (safe areas)
No public page was edited.
