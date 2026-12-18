/**
 * BlogListing: client-side category filter, featured post, 3-col grid, and empty state.
 * Used in: src/app/blog/page.js
 */
"use client";

import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import BlogFeatured from "@/components/blog/BlogFeatured";
import BlogCard from "@/components/blog/BlogCard";
import BlogEmptyState from "@/components/blog/BlogEmptyState";
import { site } from "@/data/site";

export default function BlogListing({ posts = [], categories = [] }) {
  const [active, setActive] = useState("All");

  if (posts.length === 0) {
    return (
      <div className="wrap py-[clamp(2rem,5vw,4rem)]">
        <BlogEmptyState />
      </div>
    );
  }

  const filtered =
    active === "All" ? posts : posts.filter((p) => p.category === active);
  const [featured, ...rest] = filtered;
  const pills = ["All", ...categories];

  return (
    <div>
      {/* Category filter pills */}
      <div className="wrap pt-[clamp(2rem,4vw,3rem)]">
        <div className="flex flex-wrap justify-center gap-2.5">
          {pills.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(cat)}
                className={`rounded-full px-5 py-2 text-[14px] font-semibold transition ${
                  isActive
                    ? "bg-violet text-white shadow-sm"
                    : "bg-mist text-violet-dark hover:bg-violet/15"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {featured && (
          <div className="mt-[clamp(2rem,4vw,3rem)]">
            <BlogFeatured post={featured} />
          </div>
        )}
      </div>

      {/* More stories on lavender background */}
      <section className="mt-[clamp(3rem,6vw,5rem)] bg-mist py-[clamp(3rem,6vw,5rem)]">
        <div className="wrap">
          <h2 className="heading text-center">More stories</h2>
          <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1.25rem,2vw,1.75rem)] sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <li key={post.slug}>
                <Reveal from="up" delay={i * 0.06} className="h-full">
                  <BlogCard post={post} />
                </Reveal>
              </li>
            ))}

            <li>
              <Reveal from="up" delay={rest.length * 0.06} className="h-full">
                <div className="relative flex h-full min-h-[16rem] flex-col justify-between overflow-hidden rounded-3xl bg-violet p-7 text-white shadow-md">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-sun"
                  />
                  <div className="relative z-10">
                    <h3 className="font-display text-2xl font-extrabold leading-snug">
                      Never miss a story from Aai
                    </h3>
                    <p className="mt-2 text-sm text-white/85">
                      Watch celebrations, student crafts and updates on YouTube.
                    </p>
                  </div>
                  <a
                    href={site.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn relative z-10 mt-6 w-fit bg-sun text-violet-dark hover:brightness-95"
                  >
                    Follow us
                  </a>
                </div>
              </Reveal>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
