/**
 * About us page (URL: /about).
 * Content: src/data/aboutPages.js
 */
import Image from "next/image";
import Link from "next/link";
import { FiPlay } from "react-icons/fi";
import {
  LuSearch,
  LuSparkles,
  LuTrendingUp,
  LuHeartHandshake,
  LuHouse,
  LuCalendarHeart,
} from "@/lib/icons";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import StatStrip from "@/components/ui/StatStrip";
import SpotlightCard from "@/components/ui/SpotlightCard";
import LightboxGrid from "@/components/ui/LightboxGrid";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { aboutData } from "@/data/aboutPages";
import { site } from "@/data/site";

export const metadata = { title: "About us" };

export default function AboutPage() {
  return (
    <>
      <PageBanner
        label={aboutData.banner.label}
        title={aboutData.banner.title}
        image={aboutData.banner.image}
      />

      {/* Section A: Split video thumbnail + Who we are */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[6vw] top-[12%] h-[20vw] w-[20vw] rounded-full bg-mist"
        />
        <div className="relative z-10 grid items-center gap-[clamp(2rem,5vw,4.5rem)] md:grid-cols-2">
          <Reveal from="left">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-[clamp(0.75rem,1.5vw,1.25rem)] -left-[clamp(0.75rem,1.5vw,1.25rem)] h-[clamp(5rem,10vw,8rem)] w-[clamp(5rem,10vw,8rem)] rounded-full bg-sun"
              />
              <Link
                href={site.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="Watch video about Aai Day Care"
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl bg-mist shadow-xl"
              >
                <Image
                  src={aboutData.intro.image}
                  alt={aboutData.intro.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 768px) 45vw, 95vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-violet-dark shadow-xl transition group-hover:scale-110">
                  <FiPlay className="ml-1 h-7 w-7" />
                </span>
              </Link>
            </div>
          </Reveal>

          <Reveal from="right">
            <span className="inline-block rounded-full bg-sun px-3.5 py-1 text-xs font-bold text-violet-dark">
              {aboutData.intro.tag}
            </span>
            <h2 className="heading mt-3">{aboutData.intro.title}</h2>
            <p className="mt-4 text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-ink/80">
              {aboutData.intro.text}
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Stats band */}
      <StatStrip items={aboutData.stats} />

      {/* Section B: 3x2 numbered cards */}
      <Section tone="mist">
        <SectionTitle title="Helping each other make the world better" />
        <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {aboutData.pillars.map((p, i) => {
            const icons = [
              LuSearch,
              LuSparkles,
              LuTrendingUp,
              LuHeartHandshake,
              LuHouse,
              LuCalendarHeart,
            ];
            return (
              <li key={p.number}>
                <Reveal from="up" delay={i * 0.06} className="h-full">
                  <SpotlightCard
                    icon={icons[i]}
                    number={p.number}
                    title={p.title}
                    text={p.text}
                  />
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Section C: 3x2 moments photo grid with lightbox */}
      <Section tone="white">
        <SectionTitle title="Moments from our home" />
        <div className="mt-[clamp(2rem,4vw,3rem)]">
          <LightboxGrid photos={aboutData.moments} />
        </div>
      </Section>

      <JoinBand
        heading="Your support can light the path to independence for a special child"
        text="Every gift pays for teachers, therapy, meals and learning materials."
      />
    </>
  );
}
