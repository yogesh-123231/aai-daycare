/**
 * Site footer: about, menus, contacts and social links.
 * Used in: src/app/layout.js (every page)
 * Content: src/data/site.js and src/data/navigation.js
 */
import Image from "next/image";
import Link from "next/link";
import { LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import Reveal from "@/components/motion/Reveal";
import FooterTitle from "@/components/layout/FooterTitle";
import { brushPath } from "@/components/layout/brushPath";
import { footerColumns, socialLinks } from "@/data/navigation";
import { site } from "@/data/site";
import { telLink } from "@/lib/links";

const photo = "/images/shared/annual1.jpg"; // footer background photo

export default function Footer() {
  return (
    <footer className="site-footer relative isolate z-2 overflow-hidden bg-violet text-white">
      <Image src={photo} alt="" fill sizes="100vw" className="-z-20 object-cover grayscale" />
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-violet/90 via-violet-dark/90 to-blue/85" />
      <svg viewBox="0 0 1440 84" preserveAspectRatio="none" className="footer-brush absolute inset-x-0 -top-px h-12 w-full fill-white md:h-20" aria-hidden="true">
        <path d={brushPath} />
      </svg>

      <Reveal className="wrap grid gap-x-8 gap-y-10 pb-14 pt-24 sm:grid-cols-2 md:pt-32 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div className="col-span-full sm:col-span-1">
          <FooterTitle>About</FooterTitle>
          <p className="mt-5 max-w-xs text-white/90">
            {site.name} offers education, therapy and vocational training to children with
            intellectual disabilities. Reg. No. {site.regNo}.
          </p>
          <ul className="mt-6 flex gap-3">
            {socialLinks.map(({ label, Icon, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-violet transition hover:-translate-y-1 hover:bg-sun"
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* The two menus stay side by side, even on phones */}
        <div className="grid grid-cols-2 gap-6 sm:contents">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <FooterTitle>{col.title}</FooterTitle>
              <ul className="mt-5 lg:space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="group inline-flex items-center text-white/90 hover:text-sun max-lg:min-h-11 max-lg:min-w-11">
                      <span className="h-0.5 w-0 rounded bg-sun transition-all duration-300 group-hover:mr-2 group-hover:w-4" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <address className="col-span-full not-italic sm:col-span-1">
          <FooterTitle>Contact</FooterTitle>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3">
              <LuMapPin className="mt-1 shrink-0 text-xl" aria-hidden="true" />
              <span>{site.address}</span>
            </li>
            <li className="flex gap-3">
              <LuMail className="mt-1 shrink-0 text-xl" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-sun">{site.email}</a>
            </li>
            <li className="flex gap-3">
              <LuPhone className="mt-1 shrink-0 text-xl" aria-hidden="true" />
              <span className="flex flex-col font-bold">
                {site.phones.map((p) => (
                  <a key={p} href={telLink(p)} className="hover:text-sun">+91 {p}</a>
                ))}
              </span>
            </li>
          </ul>
        </address>
      </Reveal>

      <div className="border-t border-white/20 py-5 text-center text-sm text-white/80">
        © {site.name}, {site.place}
      </div>
    </footer>
  );
}
