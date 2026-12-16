/**
 * JoinBand: closing dark-purple (#51114f) CTA band with centered text, yellow bottom-left circle,
 * and translucent top-right circle. Merges seamlessly into Footer on inner pages.
 * Used in: inner pages above the footer.
 */
import Link from "next/link";
import { ROUTES } from "@/lib/routes";

export default function JoinBand({
  heading = "Your support can light the path to independence for a special child",
  text = "Every gift pays for teachers, therapy, meals and learning materials.",
}) {
  return (
    <section
      className="join-band relative overflow-hidden bg-[#51114f] pt-[clamp(3.5rem,7vw,5.5rem)] text-center text-white max-md:overflow-clip"
      style={{ paddingBottom: "calc(var(--footer-edge) + 48px)" }}
    >
      {/* Decorative circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[clamp(1.5rem,3vw,2.5rem)] -left-[clamp(2rem,4vw,3.5rem)] h-[clamp(6rem,12vw,10rem)] w-[clamp(6rem,12vw,10rem)] rounded-full bg-sun"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[clamp(2rem,4vw,3.5rem)] -top-[clamp(2rem,4vw,3.5rem)] h-[clamp(7rem,14vw,12rem)] w-[clamp(7rem,14vw,12rem)] rounded-full bg-white/10"
      />

      <div className="wrap relative z-10 mx-auto max-w-3xl">
        <h2 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-tight text-white">
          {heading}
        </h2>
        <p className="mt-[clamp(0.5rem,1vw,0.85rem)] text-[clamp(0.95rem,1.05vw,1.1rem)] text-white/85">
          {text}
        </p>
        <div className="mt-[clamp(1.25rem,2.5vw,2rem)] flex flex-wrap items-center justify-center gap-[clamp(0.75rem,1.2vw,1rem)]">
          <Link href={ROUTES.donate} className="btn bg-sun text-violet-dark hover:brightness-95">
            Donate now
          </Link>
          <Link
            href={ROUTES.volunteer}
            className="btn border border-white/60 text-white hover:bg-white/10"
          >
            Become a volunteer
          </Link>
        </div>
      </div>
    </section>
  );
}
