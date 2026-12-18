/**
 * Programmes page (URL: /programmes).
 */
import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";
import { FaGraduationCap, FaHome, FaStar, FaUserCheck } from "react-icons/fa";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";

export const metadata = { title: "Programmes" };

const highlights = [
  { num: "6", title: "Class Levels", sub: "From pre-primary to vocational work" },
  { num: "1", title: "Individual Education Program", sub: "Made for every child" },
  { num: "3", title: "Months", sub: "Between each review" },
];

const cards = [
  {
    title: "Training",
    text: "Six class levels, from pre-primary to vocational work.",
    cta: "See the training",
    href: "/programmes/training",
    image: "/images/shared/teacher1.jpg",
    icon: FaGraduationCap,
  },
  {
    title: "Facilities",
    text: "Classrooms, therapy rooms and a hostel.",
    cta: "Take a look around",
    href: "/programmes/facilities",
    image: "/images/about/journey/image1.jpg",
    icon: FaHome,
  },
  {
    title: "Achievements",
    text: "What our children make and earn.",
    cta: "See achievements",
    href: "/programmes/achievements",
    image: "/images/shared/annual5-scaled.jpg",
    icon: FaStar,
  },
  {
    title: "Admission",
    text: "How to enrol your child.",
    cta: "How to join",
    href: "/programmes/admission",
    image: "/images/shared/other1.jpg",
    icon: FaUserCheck,
  },
];

export default function ProgrammesPage() {
  return (
    <>
      <PageBanner
        label="Programmes"
        title="Programmes"
        image="/images/about/journey/image1.jpg"
      />

      {/* Intro + 3 stat pills */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[6vw] top-[15%] h-[16vw] w-[16vw] rounded-full bg-mist"
        />
        <SectionTitle
          title="Every child moves at their own pace"
          text="Each child joins a class that suits their age and ability, and moves forward at their own pace. Every child has an Individual Education Program, reviewed every three months."
        />

        <ul className="mt-[clamp(2rem,4vw,3rem)] grid auto-rows-fr gap-4 md:grid-cols-3">
          {highlights.map((h) => (
            <li
              key={h.title}
              className="flex items-center gap-4 [overflow-wrap:anywhere] rounded-2xl border border-violet/10 bg-white px-6 py-5 shadow-sm"
            >
              <span className="font-display text-3xl font-extrabold text-violet">
                {h.num}
              </span>
              <div>
                <p className="font-display text-[22px] font-bold text-violet-dark">
                  {h.title}
                </p>
                <p className="text-[16.5px] text-ink/70">{h.sub}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      {/* Explore our programmes (2x2) */}
      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[4vw] top-8 h-20 w-20 rounded-full bg-sun"
        />
        <SectionTitle title="Explore our programmes" />

        <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1.25rem,2vw,1.75rem)] md:grid-cols-2">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <li key={c.title}>
                <Reveal from="up" delay={i * 0.06} className="h-full">
                  <ScrollCard
                    as="Link"
                    href={c.href}
                    className="block h-full overflow-hidden rounded-2xl border border-violet/10 bg-white shadow-sm transition card-hover:-translate-y-1 card-hover:shadow-md"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-mist">
                      <Image
                        src={c.image}
                        alt={c.title}
                        fill
                        loading="lazy"
                        sizes="(min-width: 768px) 45vw, 95vw"
                        className="object-cover transition duration-500 card-child:scale-105"
                      />
                    </div>
                    <div className="relative px-6 pb-6 pt-5">
                      <span className="absolute -top-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue to-violet text-white shadow-md">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-[22px] font-bold text-violet-dark">
                        {c.title}
                      </h3>
                      <p className="mt-1 text-[16.5px] text-ink/75">{c.text}</p>
                      <div className="mt-4 flex items-center justify-between text-sm font-bold text-violet-dark">
                        <span className="underline underline-offset-4">{c.cta}</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun text-violet-dark transition card-child:translate-x-1">
                          →
                        </span>
                      </div>
                    </div>
                  </ScrollCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      <JoinBand
        heading="Ready to enrol your child?"
        text="Call 97666 28593 and we will guide you through the papers and the first meeting."
      />
    </>
  );
}
