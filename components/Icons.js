// Simple stroke icons for services, keyed by service slug.
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const paths = {
  "ats-cv-writing": <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
  "cover-letter-writing": <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  "linkedin-optimisation": <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 015 0v3" /></>,
  "portfolio-website": <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5v.01M10 6.5v.01" /></>,
  "ai-chatbot": <><rect x="4" y="8" width="16" height="11" rx="3" /><path d="M12 4v4M9 13v1M15 13v1M2 13v2M22 13v2" /></>,
  "ai-chatbot-for-business": <><path d="M4 5h16v10H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
  "ai-receptionist": <><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" /><path d="M15 4a5 5 0 015 5M15 7.500a2.500 2.500 0 012.500 2.500" /></>,
  "academic-cv-writing": <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5" /></>,
};
export function ServiceIcon({ slug, className = "h-7 w-7" }) {
  return <svg {...base} className={className}>{paths[slug]}</svg>;
}
export const Shield = ({ className = "h-5 w-5" }) => <svg {...base} className={className}><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>;
export const User = ({ className = "h-5 w-5" }) => <svg {...base} className={className}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>;
export const Flag = ({ className = "h-5 w-5" }) => <svg {...base} className={className}><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></svg>;
export const Team = ({ className = "h-5 w-5" }) => <svg {...base} className={className}><circle cx="9" cy="8" r="3.2" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c.7-3.3 3-5 6-5s5.300 1.700 6 5M16 15c2.500 0 4.300 1.300 5 4" /></svg>;
