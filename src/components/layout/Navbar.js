/**
 * Top bar with logo, dropdown menus, Donate button and mobile menu.
 * Wraps usePathname() consumers in <Suspense> for Next.js 16 Cache Components.
 * Used in: src/app/layout.js (every page)
 * Content: src/data/navigation.js
 */
"use client";

import { useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuMenu, LuX } from "react-icons/lu";
import DesktopMenu from "@/components/layout/DesktopMenu";
import MobileMenu from "@/components/layout/MobileMenu";
import HomeLink from "@/components/layout/HomeLink";
import { site } from "@/data/site";
import { mainNav } from "@/data/navigation";

function DesktopMenuFallback() {
  return (
    <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
      {mainNav.map((item) => (
        <Link key={item.href} href={item.href} className="block py-3 font-medium">
          {item.label}
          {item.children && <span aria-hidden="true" className="ml-1 text-xs">▾</span>}
        </Link>
      ))}
    </nav>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-violet/10 bg-white/95 backdrop-blur">
      <div className="wrap flex h-20 items-center justify-between gap-2 lg:gap-4">
        <Suspense
          fallback={
            <Link href="/" className="min-w-0 lg:shrink-0">
              <Image src={site.logo} alt={site.name} width={160} height={64} className="h-14 w-auto max-lg:object-contain" loading="eager" />
            </Link>
          }
        >
          <HomeLink onClick={close} className="min-w-0 lg:shrink-0">
            <Image src={site.logo} alt={site.name} width={160} height={64} className="h-14 w-auto max-lg:object-contain" loading="eager" />
          </HomeLink>
        </Suspense>

        <Suspense fallback={<DesktopMenuFallback />}>
          <DesktopMenu />
        </Suspense>

        <div className="flex shrink-0 items-center gap-2">
          <Link href="/support/donate" onClick={close} className="btn-primary px-5! py-2! max-lg:min-h-11">
            Donate
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-11 place-items-center rounded-full border border-violet/30 text-violet lg:hidden"
          >
            {open ? <LuX size={24} aria-hidden="true" /> : <LuMenu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <Suspense fallback={null}>
        <MobileMenu open={open} onNavigate={close} />
      </Suspense>
    </header>
  );
}
