/**
 * IconCardGrid: staggered grid of IconCards using Reveal from "up".
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
import Reveal from "@/components/motion/Reveal";
import IconCard from "@/components/ui/IconCard";

export default function IconCardGrid({ items = [] }) {
  return (
    <ul className="grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.title} className="h-full">
          <Reveal from="up" delay={i * 0.08} className="h-full">
            <IconCard icon={item.icon} title={item.title} text={item.text} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
