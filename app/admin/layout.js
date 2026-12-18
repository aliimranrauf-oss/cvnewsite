import AdminInstall from "./AdminInstall";

// Everything under /admin (login + sales dashboard) is the installable "Oxford Resume Admin" app.
// The manifest is linked here only, so the public website is never offered as an app.
export const metadata = {
  manifest: "/admin/manifest.webmanifest",
  appleWebApp: { capable: true, title: "OR Admin", statusBarStyle: "default" },
  icons: { apple: "/admin-icons/apple-touch-icon.png" },
  robots: { index: false, follow: false },
};
export const viewport = { themeColor: "#0a1430", viewportFit: "cover" };

export default function AdminLayout({ children }) {
  return (
    <>
      {children}
      <AdminInstall />
    </>
  );
}
