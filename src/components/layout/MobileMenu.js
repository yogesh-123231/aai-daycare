/**
 * Slide-down menu for phones and tablets.
 * Used in: Navbar
 */
"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { mainNav } from "@/data/navigation";

export default function MobileMenu({ open, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-menu"
          aria-label="Mobile"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden border-t border-violet/10 bg-white lg:hidden"
        >
          <div className="wrap max-h-[calc(100dvh-5rem)] overflow-y-auto py-2">
            {mainNav.map((item) =>
              item.children ? (
                <details key={item.href} name="mobile-section">
                  <summary className="cursor-pointer py-3 text-lg font-medium">{item.label}</summary>
                  <div className="mb-2 flex flex-col border-l-2 border-violet/20 pl-4">
                    {item.children.map((child) => (
                      <Link key={child.href} href={child.href} onClick={onNavigate} className="py-2">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link key={item.href} href={item.href} onClick={onNavigate} className="block py-3 text-lg font-medium">
                  {item.label}
                </Link>
              )
            )}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
