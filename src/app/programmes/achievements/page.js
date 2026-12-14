/**
 * Children's achievements page (URL: /programmes/achievements).
 * Content: src/data/programmesAndSupport.js
 */
import Image from "next/image";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { achievementsData } from "@/data/programmesAndSupport";

export const metadata = { title: "Children's achievements" };

export default function ProgrammesAchievementsPage() {
  return (
    <>
      <PageBanner
        label={achievementsData.banner.label}
        title={achievementsData.banner.title}
        image={achievementsData.banner.image}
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
            {achievementsData.tag}
          </span>
        </div>
        <div className="mt-3">
          <SectionTitle title={achievementsData.title} text={achievementsData.text} />
        </div>
      </Section>

      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <SectionTitle title={achievementsData.articlesTitle} />
        <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {achievementsData.articles.map((item, i) => (
            <li key={`${item.stat}-${item.label}`}>
              <Reveal from="up" delay={i * 0.05} className="h-full">
                <div className="group h-full overflow-hidden rounded-2xl border border-violet/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist">
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 30vw, 90vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-[clamp(1.1rem,1.8vw,1.5rem)]">
                    <p className="font-display text-[clamp(1.35rem,2vw,1.75rem)] font-extrabold text-violet-dark">
                      {item.stat}
                    </p>
                    <p className="mt-1 text-[clamp(0.88rem,0.95vw,0.98rem)] text-ink/80">
                      {item.label}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <JoinBand />
    </>
  );
}
