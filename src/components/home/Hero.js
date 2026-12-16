/**
 * Hero: split-fade photographic carousel for the Home page.
 * Used in: src/app/page.js
 * Content: src/data/home.js
 */
"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay } from "react-icons/fi";
import { heroSlides } from "@/data/home";

const DURATION_MS = 3000;

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const touchStartX = useRef(null);

  const total = heroSlides.length;
  const current = heroSlides[active];
  const autoPlayActive =
    !prefersReducedMotion && !isPaused && !isFocused && !isTabHidden;

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!autoPlayActive) return;
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % total);
    }, DURATION_MS);
    return () => clearInterval(timer);
  }, [autoPlayActive, total, active]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 40) prev();
    else if (diff < -40) next();
    touchStartX.current = null;
  };

  return (
    <section
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Aai Day Care highlights"
      onKeyDown={handleKeyDown}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[calc(100svh-5rem)] w-full overflow-hidden bg-violet-dark text-white outline-none max-lg:min-h-[26rem]"
    >
      {/* Photo: top on phone (fading down), 34%-100% on desktop (fading left) */}
      <div
        className="absolute inset-x-0 top-0 h-[44svh] overflow-hidden md:inset-y-0 md:left-[34%] md:right-0 md:h-auto"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, black 55%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)",
        }}
      >
        <div
          className="relative h-full w-full md:[mask-image:linear-gradient(to_right,transparent_0%,black_24%,black_100%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_24%,black_100%)]"
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 1, x: 0 }}
              animate={{
                opacity: 1,
                scale: prefersReducedMotion ? 1 : 1.08,
                x: prefersReducedMotion ? 0 : -16,
              }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.6, ease: "easeInOut" },
                scale: { duration: DURATION_MS / 1000, ease: "linear" },
                x: { duration: DURATION_MS / 1000, ease: "linear" },
              }}
              className="absolute inset-0"
            >
              <Image
                src={current.src}
                alt={`${current.line1} ${current.line2}`}
                fill
                loading={active === 0 ? "eager" : "lazy"}
                fetchPriority={active === 0 ? "high" : "auto"}
                sizes="(min-width: 768px) 66vw, 100vw"
                className={`object-cover ${current.position}`}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Foreground content aligned with navbar wrap */}
      <div className="wrap relative z-10 flex h-full flex-col justify-end pb-[clamp(1.25rem,3svh,2.25rem)] md:justify-center md:pb-0">
        <div className="max-w-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${active}`}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <h1 className="min-h-[clamp(5rem,10vw,8.5rem)] font-display text-[clamp(2rem,3.6vw+0.6svh,3.75rem)] font-extrabold leading-[1.08]">
                <motion.span
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="block text-white"
                >
                  {current.line1}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  className="block text-sun"
                >
                  {current.line2}
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="mt-[clamp(0.65rem,1.4svh,1.1rem)] text-[clamp(0.92rem,1vw+0.2svh,1.12rem)] leading-relaxed text-white/85"
              >
                {current.text}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-[clamp(1.75rem,3.5svh,2.5rem)] flex flex-wrap items-center gap-[clamp(0.75rem,1.4vw,1.25rem)] max-lg:[&>a]:inline-flex max-lg:[&>a]:min-h-11 max-lg:[&>a]:items-center">
            <Link
              href="/support/donate"
              className="btn bg-sun px-[clamp(1.2rem,2vw,1.75rem)] py-[clamp(0.55rem,1svh,0.8rem)] text-[clamp(0.88rem,0.95vw,1rem)] font-bold text-violet-dark hover:brightness-95"
            >
              Donate now →
            </Link>
            <Link
              href="/support"
              className="text-[clamp(0.88rem,0.95vw,1rem)] font-semibold text-white underline underline-offset-4 transition hover:text-sun"
            >
              See ways to help
            </Link>
          </div>
        </div>

        {/* Bottom-left controls */}
        <div className="mt-[clamp(1.25rem,3svh,2.25rem)] flex items-center gap-2 max-lg:[&>button]:size-11 md:absolute md:bottom-[clamp(1.25rem,3svh,2.25rem)] md:left-5 md:mt-0 lg:gap-[clamp(0.6rem,1vw,0.9rem)]">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-[clamp(2.1rem,2.8vw,2.5rem)] w-[clamp(2.1rem,2.8vw,2.5rem)] items-center justify-center rounded-full border border-white/40 text-white transition hover:border-sun hover:bg-sun hover:text-violet-dark"
          >
            <FiArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center lg:gap-[clamp(0.3rem,0.5vw,0.45rem)]">
            {heroSlides.map((s, i) => {
              const isCurrent = active === i;
              return (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className="grid place-items-center max-lg:size-11"
                >
                  <span className="relative h-[0.22rem] w-[clamp(1.25rem,2.2vw,2rem)] overflow-hidden rounded-full bg-white/30">
                    {isCurrent && (
                      <motion.span
                        key={`bar-${active}-${autoPlayActive}`}
                        initial={{ scaleX: autoPlayActive ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: autoPlayActive ? DURATION_MS / 1000 : 0,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "left" }}
                        className="absolute inset-0 bg-sun"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-[clamp(2.1rem,2.8vw,2.5rem)] w-[clamp(2.1rem,2.8vw,2.5rem)] items-center justify-center rounded-full border border-white/40 text-white transition hover:border-sun hover:bg-sun hover:text-violet-dark"
          >
            <FiArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
