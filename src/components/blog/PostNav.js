/**
 * PostNav: Previous / Next story cards on a lavender section + Back to all stories.
 * Used in: src/components/blog/BlogPost.js
 */
import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";
import Link from "next/link";

export default function PostNav({ previous, next }) {
  return (
    <section className="bg-mist py-[clamp(3rem,6vw,5rem)]">
      <div className="wrap max-w-4xl">
        <div className="grid gap-5 md:grid-cols-2">
          {/* Previous story (older) */}
          {previous ? (
            <ScrollCard
              as="Link"
              href={`/blog/${previous.slug}`}
              className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm transition card-hover:-translate-y-0.5 card-hover:shadow-md"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet font-bold text-white">
                ←
              </span>
              <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-mist">
                <Image
                  src={previous.cover}
                  alt={previous.title}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-ink/50">
                  Previous story
                </p>
                <p className="truncate font-display text-base font-bold text-violet-dark card-child:text-violet">
                  {previous.title}
                </p>
              </div>
            </ScrollCard>
          ) : (
            <div className="flex items-center gap-4 rounded-2xl bg-white/50 p-4 opacity-50">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet/30 font-bold text-white">
                ←
              </span>
              <p className="text-sm font-semibold text-ink/50">No older story</p>
            </div>
          )}

          {/* Next story (newer) */}
          {next ? (
            <ScrollCard
              as="Link"
              href={`/blog/${next.slug}`}
              className="flex items-center justify-end gap-4 rounded-2xl bg-white p-4 text-right shadow-sm transition card-hover:-translate-y-0.5 card-hover:shadow-md"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-ink/50">
                  Next story
                </p>
                <p className="truncate font-display text-base font-bold text-violet-dark card-child:text-violet">
                  {next.title}
                </p>
              </div>
              <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-mist">
                <Image
                  src={next.cover}
                  alt={next.title}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sun font-bold text-violet-dark">
                →
              </span>
            </ScrollCard>
          ) : (
            <div className="flex items-center justify-end gap-4 rounded-2xl bg-white/50 p-4 text-right opacity-50">
              <p className="text-sm font-semibold text-ink/50">No newer story</p>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sun/50 font-bold text-violet-dark">
                →
              </span>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <Link href="/blog" className="btn-outline">
            Back to all stories
          </Link>
        </div>
      </div>
    </section>
  );
}
