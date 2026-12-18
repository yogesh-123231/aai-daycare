/**
 * LightboxGrid: responsive photo grid with hover zoom and keyboard-accessible lightbox.
 * Used in: About Us and Certificates & Awards pages.
 */
"use client";

import ScrollCard from "@/components/motion/ScrollCard";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

export default function LightboxGrid({
  photos = [],
  columns = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  aspect = "aspect-[4/3]",
  framed = false,
}) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowLeft")
        setActive((i) => (i - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % photos.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, photos.length]);

  return (
    <>
      <div className={`grid gap-[clamp(1rem,1.8vw,1.5rem)] ${columns}`}>
        {photos.map((p, i) => (
          <ScrollCard
            as="button"
            key={`${p.src}-${i}`}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`View ${p.alt}`}
            className={`relative overflow-hidden rounded-2xl shadow-md transition card-hover:-translate-y-1 card-hover:shadow-xl ${
              framed ? "bg-white p-[clamp(0.75rem,1.4vw,1.25rem)]" : "bg-mist"
            }`}
          >
            <div className={`relative w-full overflow-hidden rounded-xl ${aspect}`}>
              <Image
                src={p.src}
                alt={p.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
                className="object-cover transition duration-500 card-child:scale-105"
              />
            </div>
          </ScrollCard>
        ))}
      </div>

      {active !== null && photos[active] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[active].alt}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-violet-dark p-2 shadow-2xl max-lg:max-h-[90svh] max-lg:overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/75 max-lg:size-11"
            >
              <FiX className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-black">
              <Image
                src={photos[active].src}
                alt={photos[active].alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            {photos.length > 1 && (
              <div className="mt-2 flex items-center justify-between px-2 py-1 text-white max-lg:gap-2 max-lg:[&>button]:size-11 max-lg:[&>button]:shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActive((i) => (i - 1 + photos.length) % photos.length)
                  }
                  aria-label="Previous photo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 hover:bg-white/15"
                >
                  <FiChevronLeft className="h-5 w-5" />
                </button>
                <p className="text-sm text-white/85">{photos[active].alt}</p>
                <button
                  type="button"
                  onClick={() => setActive((i) => (i + 1) % photos.length)}
                  aria-label="Next photo"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 hover:bg-white/15"
                >
                  <FiChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
