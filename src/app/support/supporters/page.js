/**
 * Our supporters page (URL: /support/supporters).
 * Content: src/data/programmesAndSupport.js
 */
import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { supportersData } from "@/data/programmesAndSupport";

export const metadata = { title: "Our supporters" };

export default function SupportSupportersPage() {
  return (
    <>
      <PageBanner
        label={supportersData.banner.label}
        title={supportersData.banner.title}
        image={supportersData.banner.image}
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
          <span className="info-pill bg-sun font-bold text-violet-dark">
            {supportersData.tag}
          </span>
        </div>
        <div className="mt-3">
          <SectionTitle title={supportersData.title} text={supportersData.text} />
        </div>
      </Section>

      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <ul className="grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {supportersData.items.map((item, i) => {
            const photo = item.logo;
            return (
              <li key={item.name}>
                <Reveal from="up" delay={i * 0.06} className="h-full">
                  <ScrollCard className="flex h-full flex-col items-center justify-center rounded-2xl border border-violet/10 bg-white p-[clamp(1.5rem,2.4vw,2rem)] text-center shadow-sm transition card-hover:-translate-y-1 card-hover:shadow-md">
                    <div className="relative h-24 w-44">
                      {photo && (
                        <Image
                          src={photo}
                          alt={item.name}
                          fill
                          unoptimized
                          loading="lazy"
                          className="object-contain"
                        />
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-violet-dark">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-ink/70">{item.sub}</p>
                  </ScrollCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      <JoinBand />
    </>
  );
}
