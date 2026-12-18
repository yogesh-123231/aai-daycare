/**
 * Support us page (URL: /support).
 */
import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { FaBookOpen, FaHeart, FaUtensils, FaBus, FaPencilAlt } from "react-icons/fa";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";

export const metadata = { title: "Support us" };

const covers = [
  { title: "Teachers", text: "Special educators for every class", icon: FaBookOpen },
  { title: "Therapies", text: "Speech, physio and occupational therapy", icon: FaHeart },
  { title: "Meals", text: "Daily meals for the children", icon: FaUtensils },
  { title: "Transport", text: "Buses to bring children to school", icon: FaBus },
  { title: "Learning materials", text: "Books and tools for learning", icon: FaPencilAlt },
];

export default function SupportPage() {
  return (
    <>
      <PageBanner
        label="Support"
        title="Support us"
        image="/images/shared/annual11-scaled.jpg"
      />

      {/* Your support pays for (5 icons) */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6vw] top-[15%] h-[16vw] w-[16vw] rounded-full bg-mist"
        />
        <SectionTitle
          title="Your support pays for"
          text="Five things every gift helps to cover."
        />

        <ul className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {covers.map((c) => {
            const Icon = c.icon;
            return (
              <li key={c.title} className="text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue to-violet text-white shadow-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-violet-dark">
                  {c.title}
                </h3>
                <p className="mt-1 text-xs text-ink/70">{c.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Four ways to stand with Aai */}
      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <SectionTitle title="Four ways to stand with Aai" />

        <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-5 lg:grid-cols-2">
          {/* Left large violet Donate card */}
          <Reveal from="left">
            <div className="relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-3xl bg-violet p-8 text-white shadow-lg">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 right-8 h-28 w-28 rounded-full bg-sun"
              />

              <div className="relative z-10">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-sun text-violet-dark">
                  <FaHeart className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-3xl font-extrabold">Donate</h3>
                <p className="mt-2 max-w-xs text-sm text-white/90">
                  One-time or monthly gifts that reach a child directly.
                </p>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-3">
                <Link
                  href="/support/donate"
                  className="btn bg-sun fs-17 font-bold text-violet-dark hover:brightness-95"
                >
                  Donate now
                </Link>
                <Link
                  href="/support/donate"
                  className="btn border border-white/60 fs-17 text-white hover:bg-white/10"
                >
                  Give monthly
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right stacked 2 horizontal cards */}
          <div className="grid gap-5">
            <Reveal from="right">
              <ScrollCard
                as="Link"
                href="/support/donors"
                className="grid overflow-hidden rounded-2xl border border-violet/10 bg-white shadow-sm transition card-hover:-translate-y-1 card-hover:shadow-md sm:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mist sm:aspect-auto">
                  <Image
                    src="/images/shared/annual5-scaled.jpg"
                    alt="Our donors"
                    fill
                    loading="lazy"
                    sizes="(min-width: 640px) 22vw, 90vw"
                    className="object-cover transition duration-500 card-child:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-violet-dark">
                      Our donors
                    </h3>
                    <p className="mt-1 text-sm text-ink/75">
                      People who have helped us grow.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm font-bold text-violet-dark">
                    <span className="underline underline-offset-4">See our donors</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun">
                      →
                    </span>
                  </div>
                </div>
              </ScrollCard>
            </Reveal>

            <Reveal from="right" delay={0.08}>
              <ScrollCard
                as="Link"
                href="/support/supporters"
                className="grid overflow-hidden rounded-2xl border border-violet/10 bg-white shadow-sm transition card-hover:-translate-y-1 card-hover:shadow-md sm:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-mist sm:aspect-auto">
                  <Image
                    src="/images/about/journey/image1.jpg"
                    alt="Supporters"
                    fill
                    loading="lazy"
                    sizes="(min-width: 640px) 22vw, 90vw"
                    className="object-cover transition duration-500 card-child:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-violet-dark">
                      Supporters
                    </h3>
                    <p className="mt-1 text-sm text-ink/75">
                      Companies that stand with us.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm font-bold text-violet-dark">
                    <span className="underline underline-offset-4">
                      Meet our supporters
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun">
                      →
                    </span>
                  </div>
                </div>
              </ScrollCard>
            </Reveal>
          </div>
        </div>

        {/* Bottom full-width Volunteer card */}
        <Reveal from="up" className="mt-5">
          <ScrollCard
            as="Link"
            href={ROUTES.volunteer}
            className="grid overflow-hidden rounded-2xl border border-violet/10 bg-white shadow-sm transition card-hover:-translate-y-1 card-hover:shadow-md md:grid-cols-[0.42fr_0.58fr]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-mist md:aspect-auto md:min-h-[12rem]">
              <Image
                src="/images/shared/annual1.jpg"
                alt="Volunteer at Aai Day Care"
                fill
                loading="lazy"
                sizes="(min-width: 768px) 40vw, 95vw"
                className="object-cover transition duration-500 card-child:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-8">
              <h3 className="font-display text-2xl font-bold text-violet-dark">
                Volunteer
              </h3>
              <p className="mt-1.5 text-sm text-ink/75">
                Give your time and skills to help the children of Aai.
              </p>
              <div className="mt-4 inline-flex items-center gap-3 text-sm font-bold text-violet-dark">
                <span className="underline underline-offset-4">Become a volunteer</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun">
                  →
                </span>
              </div>
            </div>
          </ScrollCard>
        </Reveal>
      </Section>

      <JoinBand />
    </>
  );
}
