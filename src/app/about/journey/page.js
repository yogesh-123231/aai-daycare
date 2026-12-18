/**
 * Our journey page (URL: /about/journey).
 * Content: src/data/aboutPages.js
 */
import ScrollCard from "@/components/motion/ScrollCard";
import {
  LuBookOpen,
  LuBriefcase,
  LuMessageCircle,
  LuHandHelping,
  LuActivity,
  LuUsers,
  LuClipboardList,
  LuSmile,
  LuHeartHandshake,
} from "@/lib/icons";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { journeyData } from "@/data/journey";

export const metadata = { title: "Our journey" };

export default function AboutJourneyPage() {
  return (
    <>
      <PageBanner
        label={journeyData.banner.label}
        title={journeyData.banner.title}
        image={journeyData.banner.image}
      />

      {/* Section A: Split intro */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[6vw] top-[10%] h-[20vw] w-[20vw] rounded-full bg-mist"
        />
        <div className="relative z-10 grid items-center gap-[clamp(2rem,5vw,4.5rem)] md:grid-cols-2">
          <Reveal from="left">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-[clamp(0.75rem,1.5vw,1.25rem)] -left-[clamp(0.75rem,1.5vw,1.25rem)] h-[clamp(5rem,10vw,8rem)] w-[clamp(5rem,10vw,8rem)] rounded-full bg-sun"
              />
              <ScrollCard className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-mist shadow-xl">
                <PhotoPlaceholder
                  src={journeyData.intro.photo}
                  alt={journeyData.intro.imageAlt}
                  icon={LuHeartHandshake}
                  sizes="(min-width: 768px) 45vw, 95vw"
                />
              </ScrollCard>
            </div>
          </Reveal>

          <Reveal from="right">
            <span className="info-pill bg-sun font-bold text-violet-dark">
              {journeyData.intro.tag}
            </span>
            <h2 className="heading mt-3">{journeyData.intro.title}</h2>
            <p className="mt-4 fs-18 leading-relaxed text-ink/80">
              {journeyData.intro.text}
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Section B: Milestones timeline */}
      <Section tone="mist" className="overflow-x-clip">
        <SectionTitle title="Milestones" />

        <div className="relative mt-[clamp(2.5rem,5vw,4rem)]">
          <ol className="space-y-[clamp(1.5rem,3vw,2.5rem)]">
            {journeyData.milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              const isLast = i === journeyData.milestones.length - 1;
              return (
                <li
                  key={m.number}
                  className="relative grid items-center gap-4 pl-12 md:grid-cols-2 md:gap-[clamp(2rem,4vw,3.5rem)] md:pl-0"
                >
                  {/* Connecting line from this node to the next node only */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-[calc(clamp(1.5rem,3vw,2.5rem)+1.5rem)] left-[1.15rem] top-6 w-0.5 bg-gradient-to-b from-blue via-violet to-violet-dark md:left-1/2 md:-translate-x-1/2"
                    />
                  )}
                  {/* Numbered node */}
                  <span className="absolute left-0 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue to-violet font-display text-[14px] font-bold text-white shadow-md md:left-1/2 md:-translate-x-1/2">
                    {m.number}
                  </span>

                  <div className={isLeft ? "md:pr-6" : "md:col-start-2 md:pl-6"}>
                    <Reveal
                      from={isLeft ? "left" : "right"}
                      distance="var(--slide-x)"
                      className={isLeft ? "[--slide-x:-32px] md:[--slide-x:-76px]" : "[--slide-x:32px] md:[--slide-x:76px]"}
                      duration={0.7}
                    >
                      <div className="rounded-2xl border border-violet/10 bg-white p-[clamp(1.25rem,2vw,1.75rem)] shadow-sm">
                        <span className="info-pill bg-sun font-bold text-violet-dark">
                          {m.tag}
                        </span>
                        <h3 className="mt-2 font-display text-[clamp(1.1rem,1.3vw,1.25rem)] font-bold text-violet-dark">
                          {m.title}
                        </h3>
                        <p className="mt-1.5 text-[clamp(0.9rem,0.95vw,0.98rem)] leading-relaxed text-ink/80">
                          {m.text}
                        </p>
                      </div>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      {/* Section C: What we offer today (4x2) */}
      <Section tone="white">
        <SectionTitle title="What we offer today" />
        <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-4">
          {journeyData.offerings.map((o, i) => {
            const icons = [
              LuBookOpen,
              LuBriefcase,
              LuMessageCircle,
              LuHandHelping,
              LuActivity,
              LuUsers,
              LuClipboardList,
              LuSmile,
            ];
            return (
              <li key={o.number}>
                <Reveal from="up" delay={i * 0.05} className="h-full">
                  <SpotlightCard
                    icon={icons[i]}
                    number={o.number}
                    title={o.title}
                    text={o.text}
                  />
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      <JoinBand
        heading="Your support can light the path to independence for a special child"
        text="Every gift pays for teachers, therapy, meals and learning materials."
      />
    </>
  );
}
