/**
 * Top bar with logo, dropdown menus, Donate button and mobile menu.
 * Used in: src/app/layout.js (every page)
 * Content: src/data/navigation.js
 */
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DesktopMenu from "@/components/layout/DesktopMenu";
import MobileMenu from "@/components/layout/MobileMenu";
import HomeLink from "@/components/layout/HomeLink";
import { site } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-violet/10 bg-white/95 backdrop-blur">
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <HomeLink onClick={close} className="shrink-0">
          <Image src={site.logo} alt={site.name} width={160} height={64} className="h-14 w-auto" loading="eager" />
        </HomeLink>

        <DesktopMenu />

        <div className="flex items-center gap-2">
          <Link href="/support/donate" onClick={close} className="btn-primary px-5! py-2!">
            Donate
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded-lg border border-violet/30 px-3 py-2 font-semibold text-violet lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <MobileMenu open={open} onNavigate={close} />
    </header>
  );
}
