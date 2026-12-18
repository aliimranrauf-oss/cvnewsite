const P = {
  today: "M3 12l9-8 9 8M5 10v10h14V10", compose: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4", leads: "M16 20v-2a4 4 0 0 0-8 0v2M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M21 20v-2a3 3 0 0 0-3-3M3 20v-2a3 3 0 0 1 3-3",
  add: "M12 5v14M5 12h14", enquiries: "M4 5h16v11H9l-5 4z", whatsapp: "M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12", import: "M12 3v12m-5-5 5 5 5-5M4 20h16",
  templates: "M6 3h9l4 4v14H6zM9 12h7M9 16h7", stats: "M5 20v-8M12 20V4M19 20v-11", activity: "M3 12h4l3-8 4 16 3-8h4", settings: "M4 7h9m4 0h3M4 17h3m4 0h9M15 4v6M9 14v6",
  check: "M5 12.5l4.5 4.5L19 7.5", clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0", star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z", close: "M6 6l12 12M18 6 6 18", menu: "M4 6h16M4 12h16M4 18h16", back: "M15 6l-6 6 6 6",
};
export default function Icon({ name, className = "h-5 w-5" }) {
  return <svg className={`${className} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[name]} /></svg>;
}
