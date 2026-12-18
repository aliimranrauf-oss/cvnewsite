// Admin service worker, served from /admin/sw.js so its scope is /admin/ only.
// Phase 2: it stores ONLY an offline screen and the app icon. Admin pages, API calls, form posts and
// data are never cached, so the dashboard is always live and nothing private stays on the device.
// To roll out a change to this worker, bump VERSION (old caches are deleted automatically).
export const dynamic = "force-static";

const VERSION = "v2";
const ICON = "/admin-icons/icon-192.png";

// Self-contained page (inline CSS, no scripts from the site), so it still works with no internet.
const OFFLINE_HTML = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0a1430">
<title>Offline | Oxford Resume Admin</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#0a1430;color:#0a1430;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.card{width:100%;max-width:380px;background:#fff;border-radius:24px;border-top:8px solid #1560e8;padding:28px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.35)}
img{width:72px;height:72px;border-radius:18px}h1{margin:16px 0 6px;font-size:22px}p{margin:0 0 20px;font-size:14px;line-height:1.5;color:rgba(10,20,48,.65)}
button{width:100%;padding:13px;border:0;border-radius:14px;background:#1560e8;color:#fff;font-size:15px;font-weight:700}
</style></head><body><div class="card">
<img src="${ICON}" alt="" width="72" height="72">
<h1>You are offline</h1>
<p>The sales dashboard needs the internet so you always see live leads and enquiries. Check your connection, then try again. It will reload by itself when you are back online.</p>
<button onclick="location.reload()">Try again</button>
</div><script>addEventListener("online",function(){location.reload()})</script></body></html>`;

const SW = `// Oxford Resume Admin service worker ${VERSION}
const CACHE = "or-admin-${VERSION}";
const OFFLINE = "/admin/offline-shell";
const ICON = ${JSON.stringify(ICON)};
const OFFLINE_HTML = ${JSON.stringify(OFFLINE_HTML)};

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then(async (c) => {
        await c.put(OFFLINE, new Response(OFFLINE_HTML, { headers: { "content-type": "text/html; charset=utf-8" } }));
        await c.add(ICON).catch(() => {});
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("or-admin-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return; // form posts and server actions go straight to the network
  const url = new URL(req.url);
  // Opening or reloading an admin page: always the live page; only if the network fails show the offline screen.
  if (req.mode === "navigate" && url.pathname.startsWith("/admin")) {
    e.respondWith(fetch(req).catch(() => caches.match(OFFLINE)));
    return;
  }
  // The offline screen's icon.
  if (url.pathname === ICON) e.respondWith(caches.match(ICON).then((r) => r || fetch(req)));
  // Everything else (pages data, /_next files, /api): not touched.
});
`;

export function GET() {
  return new Response(SW, {
    headers: {
      "content-type": "application/javascript; charset=utf-8",
      "cache-control": "no-cache, no-store, must-revalidate",
      "service-worker-allowed": "/admin/",
    },
  });
}
