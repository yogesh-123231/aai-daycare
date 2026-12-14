/**
 * Donate page (URL: /support/donate).
 */
import Image from "next/image";
import Link from "next/link";
import {
  LuHeart,
  LuCalendar,
  LuGraduationCap,
  LuPackage,
  LuPhone,
  LuShieldCheck,
  LuMapPin,
} from "@/lib/icons";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { site } from "@/data/site";
import { telLink } from "@/lib/links";

export const metadata = { title: "Donate" };

const ways = [
  {
    number: 1,
    icon: LuHeart,
    title: "Give once",
    text: "Help with a need that cannot wait.",
  },
  {
    number: 2,
    icon: LuCalendar,
    title: "Give monthly",
    text: "Steady support for staff and meals.",
  },
  {
    number: 3,
    icon: LuGraduationCap,
    title: "Sponsor a child",
    text: "Cover a child's learning and therapy.",
  },
  {
    number: 4,
    icon: LuPackage,
    title: "Give materials",
    text: "Raw materials, kitchen supplies and teaching aids.",
  },
];

const steps = [
  { icon: LuPhone, text: "Call us or visit the centre" },
  { icon: LuShieldCheck, text: "We share the trust's official payment details directly" },
  { icon: LuHeart, text: "Your gift reaches a child" },
];

export default function SupportDonatePage() {
  return (
    <>
      <PageBanner
        label="Support"
        title="Donate"
        image="/images/shared/annual5-scaled.jpg"
      />

      {/* Choose how you want to give */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6vw] top-[15%] h-[16vw] w-[16vw] rounded-full bg-mist"
        />
        <SectionTitle
          title="Choose how you want to give"
          text="To donate, please call us or visit. We will share the trust's official payment details directly."
        />

        <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-4">
          {ways.map((w, i) => (
            <li key={w.number}>
              <Reveal from="up" delay={i * 0.06} className="h-full">
                <SpotlightCard
                  icon={w.icon}
                  number={w.number}
                  title={w.title}
                  text={w.text}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* Ready to give? + overlapping photos + Visit or call us */}
      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <div className="grid items-center gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-2">
          <Reveal from="left">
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
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 right-8 h-28 w-28 rounded-full bg-sun"
              />

              <h2 className="relative z-10 font-display text-[clamp(1.75rem,2.6vw,2.25rem)] font-extrabold">
                Ready to give?
              </h2>
              <p className="relative z-10 mt-2 text-sm text-white/85">
                Every gift reaches a child. Here is how it works.
              </p>

              <ul className="relative z-10 mt-6 space-y-4">
                {steps.map((s) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.text} className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sun text-violet-dark shadow-sm">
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
                <a
                  href={telLink(site.phones[0])}
                  className="btn inline-flex items-center gap-2 bg-sun text-violet-dark hover:brightness-95"
                >
                  <LuPhone className="h-4 w-4" aria-hidden="true" />
                  <span>{site.phones[0]}</span>
                </a>
                <Link
                  href="/contact"
                  className="btn border border-white/60 text-white hover:bg-white/10"
                >
                  Visit us →
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal from="right" className="space-y-6">
            <div className="relative mx-auto max-w-lg pb-6">
              <div className="relative aspect-[16/10] w-4/5 overflow-hidden rounded-3xl border-[6px] border-white bg-white shadow-lg">
                <Image
                  src="/images/gallery/events/dahihandi1-1.jpg"
                  alt="Celebration at Aai Day Care"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 30vw, 80vw"
                  className="object-cover"
                />
              </div>
              <div className="relative -mt-16 ml-auto aspect-[16/10] w-3/5 overflow-hidden rounded-3xl border-[6px] border-white bg-white shadow-xl">
                <Image
                  src="/images/about/journey/image1.jpg"
                  alt="Children learning at Aai Day Care"
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 24vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="rounded-3xl border border-violet/10 bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-violet-dark">
                Visit or call us
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-ink/80">
                <li className="flex items-start gap-3">
                  <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <span>{site.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <LuPhone className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <span className="font-semibold text-violet-dark">
                    +91 {site.phones[0]} / +91 {site.phones[1]} / +91 {site.phones[2]}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <LuShieldCheck className="h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  <span>Registered trust. Reg. No. {site.regNo}</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <JoinBand
        heading="Prefer to give your time?"
        text="Teach a skill, help at an event, or help our children sell what they make."
      />
    </>
  );
}
