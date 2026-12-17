/**
 * Temporary content for pages that are not built yet.
 * Used in: every page.js except Home. Remove once all pages are built.
 */
import Link from "next/link";
import { mainNav } from "@/data/navigation";
import { site } from "@/data/site";

export default function PagePlaceholder({ title, section }) {
  const links = mainNav.find((item) => item.href === section)?.children;

  return (
    <section className="wrap py-28 text-center">
      <h1 className="heading">{title}</h1>
      <p className="mt-4">This page is coming soon. For now, call us on +91 {site.phones[0]}.</p>
      {links && (
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="rounded-full bg-mist px-4 py-2 font-medium text-violet">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link href="/" className="btn-primary mt-8">Back to home</Link>
    </section>
  );
}
