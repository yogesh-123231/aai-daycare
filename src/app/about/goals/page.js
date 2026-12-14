/**
 * Our goals page (URL: /about/goals).
 * Content: src/data/aboutPages.js
 */
import Image from "next/image";
import { LuBriefcase, LuUsers, LuMegaphone, LuSparkles } from "@/lib/icons";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { goalsData } from "@/data/aboutPages";

export const metadata = { title: "Our goals" };

export default function AboutGoalsPage() {
  return (
    <>
      <PageBanner
        label={goalsData.banner.label}
        title={goalsData.banner.title}
        image={goalsData.banner.image}
      />

      {/* Section A: Centered intro */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6vw] top-[15%] h-[18vw] w-[18vw] rounded-full bg-mist"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[22%] h-7 w-7 rounded-full bg-sun"
        />
        <SectionTitle title={goalsData.intro.title} text={goalsData.intro.text} />
      </Section>

      {/* Section B: 2x2 SpotlightCards */}
      <Section tone="mist">
        <ul className="grid gap-[clamp(1rem,1.8vw,1.5rem)] md:grid-cols-2">
          {goalsData.goals.map((g, i) => {
            const icons = [LuBriefcase, LuUsers, LuMegaphone, LuSparkles];
            return (
              <li key={g.number}>
                <Reveal from="up" delay={i * 0.08} className="h-full">
                  <SpotlightCard icon={icons[i]} number={g.number} text={g.text} />
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Section C: Split promise */}
      <Section tone="white">
        <div className="grid items-center gap-[clamp(2rem,5vw,4.5rem)] md:grid-cols-2">
          <Reveal from="left">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-mist shadow-xl">
              <Image
                src={goalsData.promise.image}
                alt={goalsData.promise.imageAlt}
                fill
                loading="lazy"
                sizes="(min-width: 768px) 45vw, 95vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
          </Reveal>

          <Reveal from="right">
            <span className="inline-block rounded-full bg-sun px-3.5 py-1 text-xs font-bold text-violet-dark">
              {goalsData.promise.tag}
            </span>
            <h2 className="heading mt-3">{goalsData.promise.title}</h2>
            <p className="mt-4 text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-ink/80">
              {goalsData.promise.text}
            </p>
          </Reveal>
        </div>
      </Section>

      <JoinBand
        heading="Your support can light the path to independence for a special child"
        text="Every gift pays for teachers, therapy, meals and learning materials."
      />
    </>
  );
}
