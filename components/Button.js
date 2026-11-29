import Link from "next/link";

const styles = {
  solid: "bg-brand text-white hover:bg-ink",
  light: "bg-white text-brand hover:bg-mint",
  outline: "border border-ink/20 text-ink hover:border-brand hover:text-brand",
  sky: "bg-sky text-ink hover:bg-white",
  outlineLight: "border border-white/40 text-white hover:bg-white/10",
};

export default function Button({ href, children, variant = "solid", className = "", ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${styles[variant]} ${className}`;
  const external = !href.startsWith("/") && !href.startsWith("#");
  if (external) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
  return <Link href={href} className={cls} {...rest}>{children}</Link>;
}

const sized = (c) => (/\bh-\d/.test(c) ? c : `h-4 w-4 ${c}`);

export const Check = ({ className = "" }) => (
  <svg aria-hidden viewBox="0 0 20 20" fill="none" className={`shrink-0 ${sized(className)}`}>
    <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Cross = ({ className = "" }) => (
  <svg aria-hidden viewBox="0 0 20 20" fill="none" className={`shrink-0 ${sized(className)}`}>
    <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const WhatsAppIcon = ({ className = "" }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={`shrink-0 ${sized(className)}`}>
    <path d="M12.04 2a9.9 9.9 0 00-8.45 15.07L2 22l5.07-1.33A9.9 9.9 0 1012.04 2zm0 1.8a8.1 8.1 0 11-4.2 15.03l-.3-.18-3 .79.8-2.92-.2-.31A8.1 8.1 0 0112.04 3.8zm-3 3.9c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.34 5.2 4.55 2.57 1 3.1.8 3.65.75.56-.05 1.8-.74 2.05-1.45.25-.7.25-1.31.18-1.44-.08-.12-.28-.2-.58-.35-.3-.15-1.8-.89-2.07-.99-.28-.1-.48-.15-.68.15-.2.3-.78.99-.95 1.19-.18.2-.35.22-.65.07-.3-.15-1.28-.47-2.43-1.5-.9-.8-1.5-1.8-1.68-2.1-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.65-.93-2.25-.24-.58-.49-.5-.68-.51h-.58z" />
  </svg>
);
