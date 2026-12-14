/**
 * Facilities page (URL: /programmes/facilities).
 * Content: src/data/programmesAndSupport.js
 */
import Image from "next/image";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { facilitiesData } from "@/data/programmesAndSupport";
import { site } from "@/data/site";
import { telLink } from "@/lib/links";

export const metadata = { title: "Facilities" };

export default function ProgrammesFacilitiesPage() {
  return (
    <>
      <PageBanner
        label={facilitiesData.banner.label}
        title={facilitiesData.banner.title}
        image={facilitiesData.banner.image}
      />

      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6vw] top-[15%] h-[16vw] w-[16vw] rounded-full bg-mist"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[22%] h-8 w-8 rounded-full bg-sun"
        />
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-sun px-3.5 py-1 text-xs font-bold text-violet-dark">
            {facilitiesData.tag}
          </span>
        </div>
        <div className="mt-3">
          <SectionTitle title={facilitiesData.title} text={facilitiesData.text} />
        </div>
      </Section>

      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <SectionTitle title={facilitiesData.gridTitle} />
        <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {facilitiesData.items.map((item, i) => (
            <li key={item.title}>
              <Reveal from="up" delay={i * 0.05} className="h-full">
                <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-md">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-violet-dark/90 via-violet-dark/20 to-transparent"
                  />
                  <p className="absolute inset-x-4 bottom-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
          <li>
            <Reveal from="up" delay={0.4} className="h-full">
              <div className="flex h-full min-h-[12rem] flex-col justify-center rounded-2xl bg-violet p-[clamp(1.25rem,2vw,1.75rem)] text-white shadow-md">
                <h3 className="font-display text-xl font-bold">
                  Want to see our centre?
                </h3>
                <p className="mt-2 text-sm text-white/90">
                  Call{" "}
                  <a
                    href={telLink(site.phones[0])}
                    className="font-bold text-sun underline underline-offset-4"
                  >
                    {site.phones[0]}
                  </a>{" "}
                  and we will happily show you around.
                </p>
              </div>
            </Reveal>
          </li>
        </ul>
      </Section>

      <JoinBand />
    </>
  );
}
