/**
 * ServicesSection: "Our services" with 4 gently floating arch-top cards.
 * Replaces LearningPath in: src/app/page.js
 */
"use client";

import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";
import { motion } from "motion/react";

const services = [
  {
    title: "Training",
    text: "Skills from daily habits to making candles, bags and jewellery.",
    href: "/programmes/training",
    image: "/images/about/journey/image1.jpg",
    offsetClass: "lg:translate-y-0",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[clamp(1.1rem,1.5vw,1.35rem)] w-[clamp(1.1rem,1.5vw,1.35rem)]" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "Facilities",
    text: "Classrooms, therapy rooms, a hostel and healthy meals.",
    href: "/programmes/facilities",
    image: "/images/shared/other1.jpg",
    offsetClass: "lg:translate-y-[clamp(1.25rem,2.4vw,2.25rem)]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[clamp(1.1rem,1.5vw,1.35rem)] w-[clamp(1.1rem,1.5vw,1.35rem)]" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />
      </svg>
    ),
  },
  {
    title: "Children's achievement",
    text: "Awards and proud moments of our children.",
    href: "/programmes/achievements",
    image: "/images/shared/annual1.jpg",
    offsetClass: "lg:translate-y-0",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[clamp(1.1rem,1.5vw,1.35rem)] w-[clamp(1.1rem,1.5vw,1.35rem)]" aria-hidden="true">
        <circle cx="12" cy="9" r="5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 13.5L8 21l4-2 4 2-1.5-7.5" />
      </svg>
    ),
  },
  {
    title: "Join our volunteers",
    text: "Give your time and skills to a child's day.",
    href: "/support/volunteer",
    image: "/images/shared/teacher1.jpg",
    offsetClass: "lg:translate-y-[clamp(1.25rem,2.4vw,2.25rem)]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[clamp(1.1rem,1.5vw,1.35rem)] w-[clamp(1.1rem,1.5vw,1.35rem)]" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-mist section">
      {/* Subtle decorative circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[6vw] top-[8%] h-[18vw] w-[18vw] rounded-full bg-sun/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[5vw] -right-[5vw] h-[16vw] w-[16vw] rounded-full bg-violet/15"
      />

      <div className="wrap relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="fs-14-4 font-bold uppercase tracking-widest text-violet">
            What we do
          </p>
          <h2 className="heading mt-[clamp(0.35rem,0.7vw,0.6rem)] text-[clamp(1.85rem,3vw,2.75rem)]">
            Our services
          </h2>
          <p className="mt-[clamp(0.6rem,1.1vw,0.9rem)] fs-18 text-ink/80">
            Care and support shaped around every child&rsquo;s own journey.
          </p>
        </div>

        <div className="mt-[clamp(2.25rem,4.5vw,3.75rem)] grid grid-cols-1 gap-[clamp(1.25rem,2vw,1.75rem)] pb-[clamp(1.25rem,2.4vw,2.25rem)] sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className={s.offsetClass}
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3.6 + i * 0.35,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.4,
              }}
            >
              <ScrollCard
                as="Link"
                href={s.href}
                className="flex h-full flex-col overflow-hidden rounded-t-full rounded-b-[clamp(1rem,1.6vw,1.5rem)] bg-violet text-white shadow-lg transition card-hover:-translate-y-1 card-hover:shadow-xl"
              >
                <div className="relative aspect-[4/3.4] w-full overflow-hidden bg-violet/20">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 95vw"
                    className="object-cover transition duration-500 card-child:scale-105"
                  />
                </div>

                <div className="relative flex flex-1 flex-col items-center px-[clamp(1.1rem,1.8vw,1.6rem)] pb-[clamp(1.5rem,2.4vw,2.1rem)] pt-[clamp(1.75rem,2.6vw,2.25rem)] text-center">
                  {/* Overlapping sun icon badge */}
                  <span className="absolute -top-[clamp(1.4rem,2vw,1.85rem)] left-1/2 flex h-[clamp(2.8rem,4vw,3.7rem)] w-[clamp(2.8rem,4vw,3.7rem)] -translate-x-1/2 items-center justify-center rounded-full border-[clamp(0.2rem,0.3vw,0.3rem)] border-violet bg-sun text-violet-dark shadow-md">
                    {s.icon}
                  </span>

                  <h3 className="font-display text-[clamp(1.15rem,1.4vw,1.35rem)] font-bold leading-snug text-white">
                    {s.title}
                  </h3>
                  <p className="mt-[clamp(0.4rem,0.8vw,0.65rem)] text-[clamp(0.85rem,0.92vw,0.95rem)] leading-relaxed text-white/85">
                    {s.text}
                  </p>
                  <span className="mt-auto pt-[clamp(0.9rem,1.5vw,1.25rem)] text-[clamp(0.82rem,0.9vw,0.92rem)] font-bold text-sun underline underline-offset-4">
                    Read more →
                  </span>
                </div>
              </ScrollCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
