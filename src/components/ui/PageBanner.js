/**
 * PageBanner: dark violet hero banner for inner pages with faint background photo
 * and curved white bottom edge.
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";

export default function PageBanner({ label, title, image }) {
  return (
    <section className="relative overflow-hidden bg-violet-dark text-white max-md:overflow-clip">
      {image && (
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-violet-dark/75 via-violet/70 to-violet-dark/90"
      />

      {/* Decorative shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[4vw] -top-[4vw] h-[clamp(7rem,14vw,12rem)] w-[clamp(7rem,14vw,12rem)] rounded-full bg-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[3vw] top-[30%] h-[clamp(4rem,8vw,7rem)] w-[clamp(4rem,8vw,7rem)] rounded-full bg-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[6%] h-[clamp(2.5rem,5vw,4.5rem)] w-[clamp(5rem,10vw,9rem)] rounded-t-full bg-sun"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[22%] right-[10%] h-[clamp(1.1rem,2vw,1.75rem)] w-[clamp(1.1rem,2vw,1.75rem)] rounded-full bg-sun"
      />

      <div className="wrap relative z-10 pt-[clamp(2rem,4vw,3.25rem)] pb-[clamp(3rem,5.5vw,4.5rem)] text-center">
        <Reveal from="none">
          {label && (
            <p className="text-[clamp(0.75rem,0.9vw,0.9rem)] font-bold uppercase tracking-widest text-sun">
              {label}
            </p>
          )}
          <h1 className="mt-[clamp(0.5rem,1vw,0.85rem)] font-display text-[clamp(2.2rem,4vw+0.5rem,3.75rem)] font-extrabold leading-[1.1] text-white">
            {title}
          </h1>
        </Reveal>
      </div>

      <div className="curve-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 70" fill="none" preserveAspectRatio="none" className="h-[clamp(2rem,4.5vw,4rem)] w-full">
          <path d="M0 35C360 0 1080 0 1440 35V70H0V35Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
