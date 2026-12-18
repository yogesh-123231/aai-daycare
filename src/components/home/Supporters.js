/**
 * Supporters: section 8 of the Home page.
 * Used in: src/app/page.js
 * Content: src/data/programmesAndSupport.js
 */
import Image from "next/image";
import { supportersData } from "@/data/programmesAndSupport";

export default function Supporters() {
  return (
    <section className="border-y border-violet/10 py-12">
      <div className="wrap">
        <h2 className="text-center font-display text-[38px] font-bold text-violet-dark">Our supporters</h2>
        <ul className="mt-8 flex snap-x snap-mandatory gap-8 overflow-x-auto scroll-px-3 px-3 [scrollbar-width:none] lg:justify-center lg:gap-6 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
          {supportersData.items.map(({ name, logo }) => (
            <li key={name} className="w-36 shrink-0 snap-start lg:min-w-0 lg:max-w-40 lg:flex-1">
              <Image src={logo} alt={name} width={160} height={72} unoptimized className="h-[72px] w-full object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
