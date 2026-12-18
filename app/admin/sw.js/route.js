// Admin service worker, served from /admin/sw.js so its scope is /admin/ only.
// Phase 1: minimal worker (makes the app installable, caches nothing, so admin data is always live).
// Phase 2 will add the offline screen. Admin pages and API calls must never be cached.
export const dynamic = "force-static";

const SW = `// Oxford Resume Admin service worker (phase 1: pass-through)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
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
