import Image from "next/image";
import { supportersData } from "@/data/programmesAndSupport";

export default function Supporters() {
  return (
    <section className="border-y border-violet/10 py-12">
      <div className="wrap text-center">
        <h2 className="font-display text-[38px] font-bold text-violet-dark">Our supporters</h2>
        <div
          className="supporters-window mt-8 overflow-clip motion-reduce:overflow-x-auto"
          role="region"
          aria-label="Supporter logos"
          tabIndex={0}
        >
          <div className="supporters-track flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex gap-8 pr-8 lg:gap-[26px] lg:pr-[26px]">
                {supportersData.items.map(({ name, logo }) => (
                  <li key={name} className="w-36 lg:w-40">
                    <Image src={logo} alt={name} width={160} height={72} unoptimized loading="eager" className="h-[72px] w-full object-contain" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
