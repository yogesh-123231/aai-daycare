/**
 * Volunteer page (URL: /support/volunteer).
 */
import Image from "next/image";
import Link from "next/link";
import {
  LuBookOpen,
  LuUsers,
  LuShoppingBag,
  LuMessageSquare,
  LuPhone,
  LuCheck,
} from "@/lib/icons";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Reveal from "@/components/motion/Reveal";

export const metadata = { title: "Volunteer" };

const roles = [
  {
    number: 1,
    icon: LuBookOpen,
    title: "Teach a skill",
    text: "Share a skill you have with our children.",
  },
  {
    number: 2,
    icon: LuUsers,
    title: "Help at an event",
    text: "Lend a hand at our workshops, awareness events and annual functions.",
  },
  {
    number: 3,
    icon: LuShoppingBag,
    title: "Help children sell",
    text: "Help our children sell the things they make.",
  },
];

const steps = [
  { icon: LuMessageSquare, text: "Call us or send a message" },
  { icon: LuPhone, text: "We talk about your time and skills" },
  { icon: LuCheck, text: "We find a role that suits you" },
];

export default function VolunteerPage() {
  return (
    <>
      <PageBanner
        label="Support"
        title="Volunteer"
        image="/media/2020/09/annual1.jpg"
      />

      {/* 3 SpotlightCards */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6vw] top-[15%] h-[16vw] w-[16vw] rounded-full bg-mist"
        />
        <SectionTitle
          title="You can teach, help at an event, or help children sell what they make"
          text="Call us and we will find a role that suits you."
        />

        <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1rem,1.8vw,1.5rem)] md:grid-cols-3">
          {roles.map((r, i) => (
            <li key={r.number}>
              <Reveal from="up" delay={i * 0.08} className="h-full">
                <SpotlightCard
                  icon={r.icon}
                  number={r.number}
                  title={r.title}
                  text={r.text}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* Overlapping photos + Want to volunteer? purple gradient panel */}
      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <div className="grid items-center gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-2">
          {/* Left overlapping photos */}
          <Reveal from="left">
            <div className="relative mx-auto max-w-lg pb-12">
              <div
                aria-hidden="true"
                className="absolute -bottom-2 left-4 h-12 w-12 rounded-full bg-sun"
              />
              <div className="relative aspect-[4/3] w-3/4 overflow-hidden rounded-3xl border-[6px] border-white bg-white shadow-xl">
                <Image
                  src="/media/2020/09/annual1.jpg"
                  alt="Volunteers with children at Aai"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 30vw, 75vw"
                  className="object-cover"
                />
              </div>
              <div className="relative -mt-20 ml-auto aspect-[4/3] w-3/5 overflow-hidden rounded-3xl border-[6px] border-white bg-white shadow-xl">
                <Image
                  src="/media/2020/09/file1.jpg"
                  alt="Children crafting at Aai"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 24vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div className="relative -mt-12 ml-12 aspect-[16/10] w-3/5 overflow-hidden rounded-3xl border-[6px] border-white bg-white shadow-xl">
                <Image
                  src="/media/2020/09/teacher1.jpg"
                  alt="Classroom learning at Aai"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 24vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Right purple gradient panel */}
          <Reveal from="right">
            <div
              className="relative overflow-hidden rounded-[32px] px-[clamp(1.75rem,4vw,50px)] py-[clamp(2rem,4vw,52px)] text-white shadow-2xl"
              style={{
                background: "linear-gradient(150deg, #5a1359, #7B1E7A)",
              }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10"
              />

              <h2 className="relative z-10 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-extrabold">
                Want to volunteer?
              </h2>
              <p className="relative z-10 mt-2 text-sm text-white/85">
                Give your time to a child. It takes one message.
              </p>

              <ul className="relative z-10 mt-6 space-y-4">
                {steps.map((s) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.text} className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F9EE00] text-[#3E0F40] shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-white/95 sm:text-base">
                        {s.text}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="relative z-10 mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact?subject=volunteer#contact-form"
                  className="btn bg-[#F9EE00] text-[#3E0F40] hover:brightness-95"
                >
                  Volunteer with us →
                </Link>
                <a
                  href="tel:+919766628593"
                  className="btn inline-flex items-center gap-2 border border-white/60 text-white hover:bg-white/10"
                >
                  <LuPhone className="h-4 w-4" aria-hidden="true" />
                  <span>97666 28593</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
