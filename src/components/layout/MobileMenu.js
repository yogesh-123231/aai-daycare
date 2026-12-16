/**
 * Slide-down menu for phones and tablets with separate title Link + expand button.
 * Used in: Navbar
 */
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { FiChevronDown } from "react-icons/fi";
import { mainNav } from "@/data/navigation";

export default function MobileMenu({ open, onNavigate }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(null);

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-menu"
          aria-label="Mobile"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="absolute inset-x-0 top-full overflow-hidden border-t border-violet/10 bg-white lg:hidden"
        >
          <div className="wrap max-h-[calc(100dvh-5rem)] overflow-y-auto py-2">
            {mainNav.map((item) => {
              const isOpen = expanded === item.href;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(item.href + "/");

              return item.children ? (
                <div key={item.href} className="border-b border-violet/5 last:border-b-0">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={`flex-1 py-3 text-lg font-medium ${
                        isActive ? "font-semibold text-violet" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`Expand ${item.label} menu`}
                      onClick={() => setExpanded(isOpen ? null : item.href)}
                      className="flex size-11 items-center justify-center rounded-lg text-violet-dark hover:bg-mist"
                    >
                      <FiChevronDown
                        className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {isOpen && (
                    <div className="mb-2 flex flex-col border-l-2 border-violet/20 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={onNavigate}
                          className={`min-h-11 py-2 ${
                            pathname === child.href ? "font-semibold text-violet" : ""
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={`block border-b border-violet/5 py-3 text-lg font-medium last:border-b-0 ${
                    isActive ? "font-semibold text-violet" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
