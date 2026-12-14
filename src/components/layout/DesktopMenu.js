/**
 * Large-screen menu with dropdowns (opens on hover or keyboard focus) and active state.
 * Used in: Navbar
 */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/data/navigation";

// Drop focus after a click so the dropdown closes.
const release = () => document.activeElement?.blur();

export default function DesktopMenu() {
  const pathname = usePathname();

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
      {mainNav.map((item) => {
        const active = isActive(item.href);
        return (
          <div key={item.href} className="group relative" onKeyDown={(e) => e.key === "Escape" && release()}>
            <Link
              href={item.href}
              onClick={release}
              className={`block py-3 font-medium transition group-hover:text-violet ${
                active ? "text-violet font-semibold" : ""
              }`}
            >
              {item.label}
              {item.children && <span aria-hidden="true" className="ml-1 text-xs">▾</span>}
            </Link>

            {item.children && (
              <ul className="invisible absolute left-0 top-full w-52 translate-y-2 rounded-2xl border border-violet/10 bg-white p-2 opacity-0 shadow-lg shadow-violet/10 transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      onClick={release}
                      className={`block rounded-xl px-3 py-2 hover:bg-mist hover:text-violet ${
                        pathname === child.href ? "bg-mist font-semibold text-violet" : ""
                      }`}
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}
