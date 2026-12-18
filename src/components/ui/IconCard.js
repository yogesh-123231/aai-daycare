/**
 * IconCard: white card with violet-to-blue gradient icon square, title, and text.
 * Used in: IconCardGrid (src/components/ui/IconCardGrid.js)
 */
import ScrollCard from "@/components/motion/ScrollCard";
export default function IconCard({ icon: Icon, title, text }) {
  return (
    <ScrollCard className="h-full rounded-2xl border border-violet/15 bg-white p-[clamp(1.25rem,2.2vw,2rem)] shadow-xs transition duration-300 card-hover:-translate-y-1 card-hover:shadow-md">
      {Icon && (
        <span
          aria-hidden="true"
          className="inline-flex h-[clamp(2.5rem,3.4vw,3.1rem)] w-[clamp(2.5rem,3.4vw,3.1rem)] items-center justify-center rounded-xl bg-gradient-to-br from-violet to-blue text-white shadow-sm"
        >
          <Icon className="h-[clamp(1.2rem,1.6vw,1.45rem)] w-[clamp(1.2rem,1.6vw,1.45rem)]" />
        </span>
      )}
      <h3 className="mt-[clamp(0.9rem,1.4vw,1.25rem)] font-display text-[clamp(1.1rem,1.35vw,1.3rem)] font-bold text-violet-dark">
        {title}
      </h3>
      <p className="mt-[clamp(0.4rem,0.7vw,0.6rem)] text-[clamp(0.9rem,0.98vw,1rem)] leading-relaxed text-ink/80">
        {text}
      </p>
    </ScrollCard>
  );
}
