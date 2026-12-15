/**
 * BlogEmptyState: friendly empty state when no blog posts exist yet.
 * Used in: src/components/blog/BlogListing.js
 */
import Link from "next/link";
import { site } from "@/data/site";

export default function BlogEmptyState() {
  return (
    <div className="mx-auto max-w-xl py-[clamp(2rem,5vw,4rem)] text-center">
      {/* Theme-circle illustration */}
      <div className="relative mx-auto mb-8 h-32 w-40" aria-hidden="true">
        <span className="absolute left-4 top-2 h-24 w-24 rounded-full bg-violet/15" />
        <span className="absolute right-4 top-6 h-20 w-20 rounded-full bg-sun" />
        <span className="absolute bottom-1 left-14 flex h-16 w-16 items-center justify-center rounded-full bg-violet text-2xl font-bold text-white shadow-md">
          ✦
        </span>
      </div>

      <h2 className="heading">Our first stories are coming soon</h2>
      <p className="mt-3 text-[clamp(0.95rem,1.05vw,1.1rem)] text-ink/80">
        We will share news, events and moments from Aai here.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <a
          href={site.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Follow us on YouTube
        </a>
        <Link href="/" className="btn-outline">
          Back to home
        </Link>
      </div>
    </div>
  );
}
