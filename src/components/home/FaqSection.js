/**
 * FaqSection: FAQ & quick support cards placed before AdmissionSteps.
 * Used in: src/app/page.js
 */
"use client";

import ScrollCard from "@/components/motion/ScrollCard";
import { useState } from "react";

const supportCards = [
  {
    label: "QUICK FUNDRAISE",
    href: "/support",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="mx-auto h-[clamp(1.75rem,2.6vw,2.5rem)] w-[clamp(1.75rem,2.6vw,2.5rem)] shrink-0 lg:mx-0" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-6.75-4.35-9-8.5C1.2 9.2 3.1 5.5 6.8 5.5c2 0 3.7 1.1 4.7 2.7 1-1.6 2.7-2.7 4.7-2.7 3.7 0 5.6 3.7 3.8 7-2.25 4.15-8 8.5-8 8.5z" />
      </svg>
    ),
  },
  {
    label: "GIVE DONATION",
    href: "/support/donate",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="mx-auto h-[clamp(1.75rem,2.6vw,2.5rem)] w-[clamp(1.75rem,2.6vw,2.5rem)] shrink-0 lg:mx-0" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2v-7m16 0H4m16 0l-2-5H6l-2 5m8-5v14" />
      </svg>
    ),
  },
  {
    label: "GIVE SCHOLARSHIP",
    href: "/support/donate",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="mx-auto h-[clamp(1.75rem,2.6vw,2.5rem)] w-[clamp(1.75rem,2.6vw,2.5rem)] shrink-0 lg:mx-0" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3L2 8l10 5 10-5-10-5zm-6 7.5V16c0 1.66 2.69 3 6 3s6-1.34 6-3v-5.5" />
      </svg>
    ),
  },
];

const faqs = [
  {
    q: "What services does Aai Day Care sanstha provide?",
    a: "We provide special education, speech therapy, occupational therapy, physiotherapy, computer education, free medical check-ups, hostel care, and vocational training.",
  },
  {
    q: "Who can enroll their child at Aai Day Care sanstha?",
    a: "Children with intellectual and developmental disabilities can apply. Parents can call or visit our centre in Pen, Raigad with the required medical and assessment reports.",
  },
  {
    q: "How is Aai Day Care sanstha different from other care sanstha?",
    a: "Started by parents in 2010, Aai combines loving day and hostel care with structured therapy and vocational training so young adults can earn a living with dignity.",
  },
  {
    q: "How can I support or volunteer at Aai Day Care sanstha?",
    a: "You can donate once or monthly, sponsor a child's learning and therapy, contribute raw materials, buy products made by our children, or volunteer your time and skills.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="bg-violet text-white section">
      <div className="wrap grid items-center gap-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="fs-14-4 font-semibold uppercase tracking-widest text-white/80">
            Frequently asked questions
          </p>
          <h2 className="mt-[clamp(0.4rem,0.8vw,0.65rem)] font-display text-[clamp(1.85rem,3vw,2.75rem)] font-extrabold leading-tight text-white">
            How can you help us?
          </h2>

          <div className="mt-[clamp(1.5rem,3vw,2.5rem)] grid grid-cols-1 gap-[clamp(0.6rem,1.2vw,1rem)] sm:grid-cols-3 lg:grid-cols-1">
            {supportCards.map((card) => (
              <ScrollCard
                as="Link"
                key={card.label}
                href={card.href}
                className="flex flex-col items-center justify-center rounded-[clamp(1rem,1.8vw,1.6rem)] bg-white/20 px-[clamp(0.5rem,1vw,1rem)] py-[clamp(1.25rem,2.4vw,2.25rem)] text-center lg:flex-row lg:justify-start lg:gap-4 lg:px-6 lg:py-4 lg:text-left transition card-hover:-translate-y-1 card-hover:bg-white/30"
              >
                {card.icon}
                <span className="fs-17 mt-[clamp(0.6rem,1.2vw,1rem)] font-bold tracking-wide text-white lg:mt-0">
                  {card.label}
                </span>
              </ScrollCard>
            ))}
          </div>
        </div>

        <div className="space-y-[clamp(0.75rem,1.2vw,1rem)]">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-[clamp(0.75rem,1.1vw,1rem)] bg-white text-violet-dark shadow-sm"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-[clamp(1.1rem,1.8vw,1.5rem)] py-[clamp(0.95rem,1.4vw,1.25rem)] text-left font-display fs-18 font-bold"
                >
                  <span>{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-[clamp(1.5rem,1.9vw,1.75rem)] w-[clamp(1.5rem,1.9vw,1.75rem)] shrink-0 items-center justify-center rounded border border-violet text-violet"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-[clamp(1.1rem,1.8vw,1.5rem)] pb-[clamp(1rem,1.5vw,1.25rem)] fs-15 leading-relaxed text-ink/80">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
