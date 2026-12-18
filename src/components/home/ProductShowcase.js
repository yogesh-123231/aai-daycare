/**
 * ProductShowcase: "Made by our children" with right-to-left horizontal marquee
 * and white sparkling hover effect.
 * Used in: src/app/page.js
 * Content: src/data/home.js
 */
"use client";

import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";
import { products } from "@/data/home";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/links";

export default function ProductShowcase() {
  const marqueeItems = [...products, ...products];

  return (
    <section className="relative overflow-hidden bg-mist section">
      {/* Subtle decorative sun circle on top-left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[6vw] -top-[4vw] h-[16vw] w-[16vw] rounded-full bg-sun/25"
      />

      <div className="wrap relative z-10">
        <p className="fs-14-4 font-bold uppercase tracking-widest text-violet">
          Our products
        </p>
        <h2 className="heading mt-[clamp(0.35rem,0.7vw,0.6rem)] text-[clamp(1.85rem,3vw,2.75rem)]">
          Made by our children
        </h2>
        <p className="mt-[clamp(0.6rem,1.1vw,0.9rem)] max-w-xl fs-18 leading-relaxed text-ink/80">
          Every order builds their skill and confidence, and their earnings go
          straight into their own bank accounts.
        </p>
      </div>

      {/* Continuous right-to-left horizontal scrolling marquee */}
      <div className="group/marquee relative z-10 mt-[clamp(2rem,4vw,3.25rem)] overflow-hidden py-[clamp(0.75rem,1.5vw,1.25rem)]">
        <ul className="flex w-max animate-[marquee-rtl_28s_linear_infinite] gap-[clamp(1rem,1.8vw,1.5rem)] group-hover/marquee:[animation-play-state:paused]">
          {marqueeItems.map((p, i) => (
            <li
              key={`${p.name}-${i}`}
              className="w-[clamp(15rem,22vw,20rem)] shrink-0"
            >
              <ScrollCard
                as="a"
                href={whatsappLink(
                  site.whatsapp,
                  `Hello, I would like to enquire about ${p.name}.`
                )}
                target="_blank"
                rel="noreferrer"
                className="relative block aspect-[3/3.8] overflow-hidden rounded-[clamp(1rem,1.6vw,1.5rem)] shadow-lg transition duration-300 card-hover:-translate-y-1.5 card-hover:shadow-2xl"
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(min-width: 1024px) 22vw, 60vw"
                  className="object-cover transition duration-500 card-child:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-violet-dark/95 via-violet-dark/35 to-transparent"
                />

                {/* White sparkling shimmer sweep on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out card-child:translate-x-[200%]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[12%] top-[12%] text-lg text-white opacity-0 transition duration-300 card-child:scale-125 card-child:opacity-100"
                >
                  ✦
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[14%] top-[22%] text-sm text-white opacity-0 transition delay-75 duration-300 card-child:scale-125 card-child:opacity-90"
                >
                  ✦
                </span>

                <div className="absolute inset-x-0 bottom-0 p-[clamp(1.15rem,1.8vw,1.6rem)]">
                  <h3 className="font-display text-[clamp(1.15rem,1.4vw,1.4rem)] font-bold leading-snug text-white">
                    {p.name}
                  </h3>
                  <span className="mt-[clamp(0.65rem,1vw,0.85rem)] inline-block rounded-full bg-sun px-[clamp(0.95rem,1.4vw,1.25rem)] py-[clamp(0.4rem,0.65vw,0.55rem)] text-[clamp(0.78rem,0.88vw,0.88rem)] font-bold text-violet-dark transition card-child:brightness-95">
                    Enquire on WhatsApp
                  </span>
                </div>
              </ScrollCard>
            </li>
          ))}
        </ul>
      </div>

      <style jsx>{`
        @keyframes marquee-rtl {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
