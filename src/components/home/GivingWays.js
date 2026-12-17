/**
 * GivingWays: section 6 of the Home page.
 * Used in: src/app/page.js
 * Content: src/data/home.js
 */
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { giving } from "@/data/home";

export default function GivingWays() {
  return (
    <section className="wrap section">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[clamp(0.75rem,0.9vw,0.85rem)] font-bold uppercase tracking-widest text-violet">
          Your gift
        </p>
        <h2 className="heading mt-[clamp(0.4rem,0.8vw,0.65rem)] text-[clamp(1.85rem,3vw,2.75rem)]">
          What your gift does
        </h2>
        <p className="mt-[clamp(0.6rem,1.2vw,1rem)] text-[clamp(0.95rem,1.05vw,1.1rem)] text-ink/80">
          It pays for teachers, therapies, meals and transport.
        </p>
        {giving.showAmount && (
          <p className="mt-[clamp(0.75rem,1.2vw,1rem)] text-[clamp(1.15rem,1.6vw,1.5rem)] font-bold text-violet">
            {giving.amountText}
          </p>
        )}
      </div>

      <ul className="mt-[clamp(2rem,4vw,3.5rem)] grid items-center gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-4">
        {giving.ways.map((w, i) => {
          const isFeatured = i === 2;
          return (
            <li key={w.title} className="h-full">
              <Reveal delay={i * 0.08} className="h-full">
                <Link
                  href="/support/donate"
                  className={
                    isFeatured
                      ? "flex h-full flex-col justify-center rounded-[clamp(1rem,1.6vw,1.5rem)] bg-violet p-[clamp(1.5rem,2.4vw,2.25rem)] text-white shadow-xl shadow-violet/25 transition hover:-translate-y-1 lg:-translate-y-[clamp(0.5rem,1vw,0.85rem)]"
                      : "flex h-full flex-col justify-center rounded-[clamp(1rem,1.6vw,1.5rem)] border border-violet/15 bg-white p-[clamp(1.5rem,2.4vw,2.25rem)] transition hover:-translate-y-1 hover:border-violet hover:bg-mist"
                  }
                >
                  {isFeatured && (
                    <span className="mb-[clamp(0.75rem,1.2vw,1rem)] inline-block w-fit rounded-full bg-sun px-[clamp(0.75rem,1.1vw,1rem)] py-[clamp(0.2rem,0.35vw,0.3rem)] text-[clamp(0.72rem,0.8vw,0.82rem)] font-bold text-violet-dark">
                      Most impact
                    </span>
                  )}
                  <h3
                    className={`font-display text-[clamp(1.15rem,1.35vw,1.35rem)] font-bold ${
                      isFeatured ? "text-white" : "text-violet-dark"
                    }`}
                  >
                    {w.title}
                  </h3>
                  <p
                    className={`mt-[clamp(0.5rem,0.9vw,0.75rem)] text-[clamp(0.9rem,0.95vw,1rem)] leading-relaxed ${
                      isFeatured ? "text-white/90" : "text-ink/75"
                    }`}
                  >
                    {w.text}
                  </p>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
