/**
 * StatStrip: violet band with 4 animated CountUp statistics.
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
import CountUp from "@/components/motion/CountUp";

export default function StatStrip({ items = [] }) {
  return (
    <section className="bg-violet py-[clamp(2.5rem,5vw,4.5rem)] text-white">
      <ul className="wrap grid grid-cols-2 items-start gap-x-[clamp(1.25rem,2.5vw,2rem)] gap-y-[clamp(1.75rem,3vw,2.5rem)] md:grid-cols-4">
        {items.map((item) => (
          <li key={item.label} className="flex flex-col items-center text-center">
            <p className="font-display text-[clamp(2.75rem,5vw,4.25rem)] font-extrabold leading-none tabular-nums text-sun">
              <CountUp value={item.value} suffix={item.suffix || ""} />
            </p>
            <p className="mt-[clamp(0.4rem,0.8vw,0.6rem)] fs-18 leading-snug text-white/90">
              {item.label}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
