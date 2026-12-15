/**
 * HomeLink: Next.js Link to "/" that smooth-scrolls to top if already on "/".
 * Respects prefers-reduced-motion.
 */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HomeLink({ children, className = "", onClick }) {
  const pathname = usePathname();

  const handleClick = (e) => {
    onClick?.(e);
    if (pathname === "/") {
      e.preventDefault();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <Link href="/" onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
