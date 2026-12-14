/**
 * StatStrip: violet band with 4 animated CountUp statistics.
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
import CountUp from "@/components/motion/CountUp";

export default function StatStrip({ items = [] }) {
  return (
    <section className="bg-violet py-[clamp(2.5rem,5vw,4.5rem)] text-white">
      <ul className="wrap grid grid-cols-2 gap-[clamp(1.25rem,2.5vw,2rem)] md:grid-cols-4">
        {items.map((item) => (
          <li key={item.label} className="text-center">
            <p className="font-display text-[clamp(2rem,3.5vw,3rem)] font-extrabold leading-none text-sun">
              <CountUp value={item.value} suffix={item.suffix || ""} />
            </p>
            <p className="mt-[clamp(0.4rem,0.8vw,0.6rem)] text-[clamp(0.85rem,0.95vw,1rem)] text-white/90">
              {item.label}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
