/**
 * TrainingCardGrid: 440px class cards with curved photo that shrinks on hover/focus/tap
 * to reveal the class description and "Learn more" link.
 * Used in: src/app/programmes/training/page.js
 */
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function TrainingCardGrid({ items = [] }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <ul className="grid gap-[clamp(1.25rem,2vw,1.75rem)] sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const isOpen = expanded === item.number;
        return (
          <li key={item.number}>
            <article
              tabIndex={0}
              onClick={() => setExpanded(isOpen ? null : item.number)}
              className="group relative h-[440px] cursor-pointer overflow-hidden rounded-[30px] bg-white shadow-[0_16px_44px_rgba(123,30,122,0.15)] outline-none"
            >
              {/* Photo filling top, shrinking on hover/focus/tap */}
              <div
                className={`absolute inset-x-0 top-0 overflow-hidden rounded-br-[88px] bg-gradient-to-br from-violet to-blue transition-[bottom] duration-500 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none ${
                  isOpen
                    ? "bottom-[262px]"
                    : "bottom-[118px] group-hover:bottom-[262px] group-focus-within:bottom-[262px]"
                }`}
              >
                {item.photo && (
                  <Image
                    src={item.photo}
                    alt={item.title}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
                    className="object-cover"
                  />
                )}
                <span className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue to-violet font-display text-base font-bold text-white shadow-md">
                  {item.number}
                </span>
              </div>

              {/* Bottom white panel */}
              <div
                className={`absolute inset-x-0 bottom-0 flex flex-col justify-between bg-white px-6 py-5 transition-[height] duration-500 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none ${
                  isOpen
                    ? "h-[262px]"
                    : "h-[118px] group-hover:h-[262px] group-focus-within:h-[262px]"
                }`}
              >
                <div>
                  <span className="inline-block rounded-full bg-sun px-3 py-0.5 text-xs font-bold text-violet-dark">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 font-display text-[25px] font-bold leading-tight text-[#3E0F40]">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed text-ink/80 transition-opacity duration-400 delay-100 motion-reduce:transition-none ${
                      isOpen
                        ? "opacity-100"
                        : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                    }`}
                  >
                    Our {item.title} programme builds confidence, daily independence and
                    practical skills at each child&rsquo;s own pace.
                  </p>
                </div>

                <Link
                  href="/programmes/admission"
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex items-center justify-between text-sm font-bold text-violet-dark transition-opacity duration-400 delay-100 motion-reduce:transition-none ${
                    isOpen
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                  }`}
                >
                  <span className="underline underline-offset-4">Learn more</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun text-violet-dark">
                    →
                  </span>
                </Link>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
