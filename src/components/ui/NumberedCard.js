/**
 * NumberedCard: white rounded card with a blue-to-violet numbered circle badge.
 * Used in: Journey, About Us, Admission, and Goals pages.
 */
import ScrollCard from "@/components/motion/ScrollCard";
export default function NumberedCard({ number, title, text, horizontal = false }) {
  return (
    <ScrollCard
      className={`h-full rounded-2xl border border-violet/10 bg-white p-[clamp(1.25rem,2vw,1.75rem)] shadow-sm transition duration-300 card-hover:-translate-y-1 card-hover:shadow-md ${
        horizontal ? "flex items-start gap-[clamp(0.9rem,1.5vw,1.25rem)]" : ""
      }`}
    >
      <span className="inline-flex h-[clamp(2.25rem,2.8vw,2.6rem)] w-[clamp(2.25rem,2.8vw,2.6rem)] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue to-violet font-display text-[14px] font-bold text-white shadow-xs">
        {number}
      </span>
      <div className={horizontal ? "" : "mt-[clamp(0.75rem,1.2vw,1rem)]"}>
        {title && (
          <h3 className="font-display text-[clamp(1.05rem,1.25vw,1.2rem)] font-bold text-violet-dark">
            {title}
          </h3>
        )}
        {text && (
          <p
            className={`${
              title ? "mt-[clamp(0.3rem,0.6vw,0.45rem)]" : ""
            } text-[clamp(0.9rem,0.95vw,0.98rem)] leading-relaxed text-ink/80`}
          >
            {text}
          </p>
        )}
      </div>
    </ScrollCard>
  );
}
