// Web app manifest for the ADMIN app only. The public website has no manifest, so it is not installable.
// scope "/admin/" keeps the installed app inside the admin pages; anything else opens in the normal browser.
export const dynamic = "force-static";

export function GET() {
  const manifest = {
    id: "/admin/",
    name: "Oxford Resume Admin",
    short_name: "OR Admin",
    description: "Oxford Resume sales dashboard for the team.",
    start_url: "/admin/outreach",
    scope: "/admin/",
    display: "standalone",
    orientation: "any",
    lang: "en-GB",
    background_color: "#0a1430",
    theme_color: "#0a1430",
    categories: ["business", "productivity"],
    shortcuts: [
      { name: "Today", short_name: "Today", url: "/admin/outreach", icons: [{ src: "/admin-icons/icon-192.png", sizes: "192x192", type: "image/png" }] },
      { name: "Leads", short_name: "Leads", url: "/admin/outreach/pipeline", icons: [{ src: "/admin-icons/icon-192.png", sizes: "192x192", type: "image/png" }] },
      { name: "Enquiries", short_name: "Enquiries", url: "/admin/outreach/enquiries", icons: [{ src: "/admin-icons/icon-192.png", sizes: "192x192", type: "image/png" }] },
      { name: "Compose", short_name: "Compose", url: "/admin/outreach/compose", icons: [{ src: "/admin-icons/icon-192.png", sizes: "192x192", type: "image/png" }] },
    ],
    icons: [
      { src: "/admin-icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/admin-icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/admin-icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
  return new Response(JSON.stringify(manifest), {
    headers: { "content-type": "application/manifest+json", "cache-control": "public, max-age=3600" },
  });
}
