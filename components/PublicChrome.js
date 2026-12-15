"use client";
// Hides the public website chrome (header, footer, chat bubble, analytics) on /admin pages.
// This is the main reason the admin felt slow: it was loading the chat widget and the site footer for nothing.
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const ChatWidget = dynamic(() => import("./ChatWidget"), { ssr: false });
const isAdmin = (p) => (p || "").startsWith("/admin");

export function PublicOnly({ children }) {
  return isAdmin(usePathname()) ? null : children;
}
export function LazyChat() {
  return isAdmin(usePathname()) ? null : <ChatWidget />;
}
