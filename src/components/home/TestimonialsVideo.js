/**
 * TestimonialsVideo: "Families who trust Aai" reviews + video preview.
 * Used in: src/app/page.js
 */
"use client";

import { useState } from "react";
import Image from "next/image";
import PlayButton from "@/components/ui/PlayButton";
import { images } from "@/data/home";

const reviews = [
  {
    initials: "NP",
    quote:
      "For us, Aai Day Care is more than a centre. It's a second home. The love and attention given to each child is heartwarming, and we feel supported every step of the way.",
    author: "Mr. Nitin Patil",
    role: "Parent",
  },
  {
    initials: "SD",
    quote:
      "My daughter has gained so much confidence since joining Aai. The teachers and therapists treat every child with patience, warmth, and respect.",
    author: "Mrs. Sunita Deshmukh",
    role: "Parent",
  },
  {
    initials: "RK",
    quote:
      "Seeing our children make diyas, rakhis, and paper bags and earn into their own bank accounts fills us with pride. Aai truly helps them stand on their own.",
    author: "Mr. Rajesh Kulkarni",
    role: "Parent",
  },
  {
    initials: "KJ",
    quote:
      "The hostel and day care team work tirelessly. Regular medical check-ups, speech therapy, and daily routines have made a huge difference for our son.",
    author: "Mrs. Kavita Joshi",
    role: "Parent",
  },
  {
    initials: "AJ",
    quote:
      "Supporting Aai Day Care has been deeply rewarding. Every contribution directly reaches the children's learning, meals, and vocational training.",
    author: "Dr. Arvind Joshi",
    role: "Supporter",
  },
];

export default function TestimonialsVideo() {
  const [active, setActive] = useState(0);
  const current = reviews[active];

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActive((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-white section">
      {/* Subtle decorative circle in top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[6vw] -top-[4vw] h-[24vw] w-[24vw] rounded-full bg-mist"
      />

      <div className="wrap relative z-10 grid w-full items-center gap-[clamp(2rem,4.5vw,4.5rem)] lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-[clamp(0.72rem,0.85vw,0.85rem)] font-bold uppercase tracking-widest text-violet">
            Real stories · Real impact
          </p>
          <h2 className="heading mt-[clamp(0.4rem,0.8vw,0.65rem)] text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1]">
            Families who{" "}
            <span className="relative inline-block">
              <span className="relative z-10">trust</span>
              <span
                aria-hidden="true"
                className="absolute bottom-[0.12em] left-0 right-0 h-[0.28em] bg-sun"
              />
            </span>{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Aai</span>
              <span
                aria-hidden="true"
                className="absolute bottom-[0.12em] left-0 right-0 h-[0.28em] bg-sun"
              />
            </span>
          </h2>

          {/* Stacked quote card */}
          <div className="relative mt-[clamp(1.5rem,3vw,2.5rem)]">
            <div
              aria-hidden="true"
              className="absolute -bottom-[clamp(0.5rem,0.9vw,0.8rem)] left-[4%] right-[4%] h-full rounded-[clamp(1rem,1.6vw,1.5rem)] bg-violet/15"
            />
            <div className="relative rounded-[clamp(1rem,1.6vw,1.5rem)] bg-white p-[clamp(1.4rem,2.5vw,2.25rem)] shadow-xl ring-1 ring-violet/10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-[clamp(1.25rem,2vw,1.75rem)] top-[clamp(0.75rem,1.2vw,1rem)] font-display text-[clamp(3.5rem,5vw,4.75rem)] font-extrabold leading-none text-violet/12"
              >
                &ldquo;
              </span>

              <p className="relative z-10 pr-[clamp(1.5rem,2.5vw,2.5rem)] text-[clamp(0.98rem,1.1vw,1.15rem)] leading-relaxed text-ink/90">
                {current.quote}
              </p>

              <div className="mt-[clamp(1.25rem,2vw,1.75rem)] flex items-center justify-between gap-4 border-t border-violet/10 pt-[clamp(1rem,1.6vw,1.35rem)] max-sm:flex-wrap">
                <div className="flex items-center gap-[clamp(0.75rem,1.2vw,1rem)]">
                  <span className="flex h-[clamp(2.5rem,3.2vw,3rem)] w-[clamp(2.5rem,3.2vw,3rem)] shrink-0 items-center justify-center rounded-full bg-violet font-display text-[clamp(0.85rem,0.95vw,0.95rem)] font-bold text-white">
                    {current.initials}
                  </span>
                  <div>
                    <p className="font-display text-[clamp(0.95rem,1.05vw,1.08rem)] font-bold text-violet-dark">
                      {current.author}
                    </p>
                    <span className="mt-[0.2vw] inline-block rounded-full bg-sun px-[clamp(0.6rem,0.9vw,0.8rem)] py-[0.12vw] text-[clamp(0.68rem,0.78vw,0.78rem)] font-bold text-violet-dark">
                      {current.role}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-[clamp(0.4rem,0.7vw,0.6rem)] max-lg:[&>button]:size-11">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous story"
                    className="flex h-[clamp(2.2rem,2.8vw,2.6rem)] w-[clamp(2.2rem,2.8vw,2.6rem)] items-center justify-center rounded-full border border-violet-dark/30 text-violet-dark transition hover:border-violet hover:bg-violet hover:text-white"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next story"
                    className="flex h-[clamp(2.2rem,2.8vw,2.6rem)] w-[clamp(2.2rem,2.8vw,2.6rem)] items-center justify-center rounded-full bg-violet text-white shadow-sm transition hover:bg-violet-dark"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Initials selector row */}
          <div className="mt-[clamp(1.5rem,2.6vw,2.25rem)] flex flex-wrap items-center gap-[clamp(0.65rem,1.1vw,1rem)]">
            <div className="flex items-center max-lg:gap-1 max-lg:[&>button]:size-11 lg:-space-x-[0.4vw]">
              {reviews.map((r, i) => (
                <button
                  key={r.initials}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Select story by ${r.author}`}
                  className={`flex h-[clamp(2.2rem,2.8vw,2.65rem)] w-[clamp(2.2rem,2.8vw,2.65rem)] items-center justify-center rounded-full border-2 border-white font-display text-[clamp(0.72rem,0.82vw,0.82rem)] font-bold transition ${
                    active === i
                      ? "z-10 scale-110 bg-violet text-white shadow-md"
                      : "bg-violet/15 text-violet-dark hover:bg-violet/30"
                  }`}
                >
                  {r.initials}
                </button>
              ))}
            </div>
            <p className="text-[clamp(0.78rem,0.88vw,0.9rem)] text-ink/65">
              5 stories from parents and supporters
            </p>
          </div>
        </div>

        {/* Right video/story preview card */}
        <PlayButton
          videoKey="home-testimonial"
          ariaLabel="Watch a day at Aai"
          className="group relative mx-auto block aspect-[4/4.2] w-full max-w-[clamp(20rem,34vw,30rem)] overflow-hidden rounded-bl-[clamp(1.25rem,2vw,2rem)] rounded-br-[clamp(1.25rem,2vw,2rem)] rounded-tl-[clamp(5rem,10vw,8.5rem)] rounded-tr-[clamp(1.25rem,2vw,2rem)] text-left shadow-2xl"
        >
          <Image
            src={images.hero}
            alt="Children at the annual function"
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-violet-dark/95 via-violet/45 to-violet/25"
          />

          <p className="absolute left-[clamp(1.25rem,2.2vw,1.85rem)] top-[clamp(1rem,1.8vw,1.5rem)] text-[clamp(0.72rem,0.85vw,0.85rem)] font-medium text-white/85">
            Children at the annual function
          </p>

          <span className="absolute left-1/2 top-1/2 flex h-[clamp(3.5rem,5vw,4.75rem)] w-[clamp(3.5rem,5vw,4.75rem)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-violet-dark shadow-xl transition group-hover:scale-110">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="ml-0.5 h-[clamp(1.4rem,2vw,1.85rem)] w-[clamp(1.4rem,2vw,1.85rem)]"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>

          <div className="absolute inset-x-0 bottom-0 p-[clamp(1.25rem,2.2vw,2rem)] text-white">
            <h3 className="font-display text-[clamp(1.25rem,1.75vw,1.65rem)] font-bold leading-snug">
              Watch a day at Aai
            </h3>
            <p className="mt-[0.25vw] text-[clamp(0.82rem,0.92vw,0.95rem)] text-white/85">
              A short film about our children and their teachers
            </p>
          </div>
        </PlayButton>
      </div>
    </section>
  );
}
