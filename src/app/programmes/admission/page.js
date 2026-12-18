/**
 * Admission page (URL: /programmes/admission).
 * Content: src/data/admission.js
 */
import ScrollCard from "@/components/motion/ScrollCard";
import {
  LuFileHeart,
  LuBrain,
  LuGraduationCap,
  LuFileText,
  LuUsers,
  LuSearch,
  LuHouse,
  LuClipboardList,
  LuBookOpen,
  LuCalendar,
  LuPhone,
} from "@/lib/icons";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import AdmissionForm from "@/components/programmes/AdmissionForm";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { admissionData } from "@/data/admission";
import { site } from "@/data/site";
import { telLink } from "@/lib/links";

export const metadata = { title: "Admission" };

const afterIcons = {
  search: LuSearch,
  house: LuHouse,
  clipboard: LuClipboardList,
  book: LuBookOpen,
  calendar: LuCalendar,
};

export default function ProgrammesAdmissionPage() {
  return (
    <>
      <PageBanner
        label={admissionData.banner.label}
        title={admissionData.banner.title}
        image={admissionData.banner.image}
      />

      {/* Intro */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[6vw] top-[10%] h-[18vw] w-[18vw] rounded-full bg-mist"
        />
        <SectionTitle
          title={admissionData.intro.title}
          text={admissionData.intro.text}
        />
      </Section>

      {/* Section A: At the time of admission */}
      <Section tone="mist">
        <SectionTitle title="At the time of admission" />
        <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {admissionData.requirements.map((r, i) => {
            const icons = [LuFileHeart, LuBrain, LuGraduationCap, LuFileText, LuUsers];
            return (
              <li key={r.number}>
                <Reveal from="up" delay={i * 0.06} className="h-full">
                  <SpotlightCard
                    icon={icons[i]}
                    number={r.number}
                    title={r.title}
                    text={r.text}
                  />
                </Reveal>
              </li>
            );
          })}
          <li>
            <Reveal from="up" delay={0.3} className="h-full">
              <div className="flex h-full flex-col justify-center rounded-2xl bg-violet p-[clamp(1.25rem,2vw,1.75rem)] text-white shadow-md">
                <h3 className="font-display text-[clamp(1.1rem,1.3vw,1.25rem)] font-bold">
                  Need help with the papers?
                </h3>
                <p className="mt-2 text-[clamp(0.9rem,0.95vw,0.98rem)] text-white/90">
                  Call{" "}
                  <a
                    href={telLink(site.phones[0])}
                    className="inline-flex items-center gap-1 font-bold text-sun underline underline-offset-4"
                  >
                    <LuPhone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{site.phones[0]}</span>
                  </a>{" "}
                  and we will guide you.
                </p>
              </div>
            </Reveal>
          </li>
        </ul>
      </Section>

      {/* Section B: After admission */}
      <Section tone="white">
        <SectionTitle title="After admission" />
        <div className="mt-[clamp(2rem,4vw,3rem)] grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {admissionData.afterStepsRow1.map((item) => (
            <ScrollCard
              key={item.caption}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md"
            >
              <PhotoPlaceholder
                src={item.photo}
                alt={item.caption}
                icon={afterIcons[item.iconKey]}
                sizes="(min-width: 1024px) 30vw, 90vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-violet-dark/90 via-violet-dark/20 to-transparent"
              />
              <p className="absolute inset-x-4 bottom-4 font-display text-lg font-bold text-white">
                {item.caption}
              </p>
            </ScrollCard>
          ))}
        </div>

        <div className="mx-auto mt-[clamp(1rem,1.8vw,1.5rem)] grid max-w-3xl gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2">
          {admissionData.afterStepsRow2.map((item) => (
            <ScrollCard
              key={item.caption}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md"
            >
              <PhotoPlaceholder
                src={item.photo}
                alt={item.caption}
                icon={afterIcons[item.iconKey]}
                sizes="(min-width: 768px) 38vw, 90vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-violet-dark/90 via-violet-dark/20 to-transparent"
              />
              <p className="absolute inset-x-4 bottom-4 font-display text-lg font-bold text-white">
                {item.caption}
              </p>
            </ScrollCard>
          ))}
        </div>
      </Section>

      {/* Section C: Enquire for admission */}
      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[12%] h-10 w-10 rounded-full bg-sun"
        />
        <SectionTitle
          title="Enquire for admission"
          text="Tell us how to reach you and we will call back."
        />
        <div className="mt-[clamp(2rem,4vw,3rem)]">
          <AdmissionForm />
        </div>
      </Section>

      <JoinBand
        heading="Your support can light the path to independence for a special child"
        text="Every gift pays for teachers, therapy, meals and learning materials."
      />
    </>
  );
}
