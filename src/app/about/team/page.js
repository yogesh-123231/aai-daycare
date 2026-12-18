/**
 * Our team page (URL: /about/team).
 * Content: src/data/team.js
 */
import Image from "next/image";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { teamMembers } from "@/data/team";
import { teamPhotos, teamFraming, teamCrop } from "@/data/teamPhotos";

export const metadata = { title: "Our team" };

const defaultFrame = { zoom: 1, x: 50, y: 20 };

function frameStyle(name) {
  const f = teamFraming[name] || defaultFrame;
  return {
    objectPosition: `${f.x}% ${f.y}%`,
    transform: `scale(${f.zoom})`,
    transformOrigin: `${f.x}% ${f.y}%`,
  };
}

function cropImgStyle(crop) {
  const visible = 100 - crop.top - crop.bottom;
  return {
    height: `${(100 / visible) * 100}%`,
    top: `${-(crop.top / visible) * 100}%`,
  };
}

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export default function AboutTeamPage() {
  const leadership = teamMembers.filter((t) => t.group === "leadership");
  const staff = teamMembers.filter((t) => t.group === "staff");

  return (
    <>
      <PageBanner
        label="About us"
        title="The people behind Aai"
        image="/images/shared/teacher1.jpg"
      />

      {/* Section A: Our leadership */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6vw] top-[15%] h-[16vw] w-[16vw] rounded-full bg-mist"
        />
        <SectionTitle
          title="Our leadership"
          text="Parents, teachers and therapists working together for every child."
        />

        <ul className="mt-[clamp(2.25rem,4.5vw,3.5rem)] grid gap-[clamp(2rem,3.5vw,3rem)] md:grid-cols-3">
          {leadership.map((person, i) => {
            const photo = teamPhotos[person.name];
            return (
              <li key={person.name} className="text-center">
                <Reveal from="up" delay={i * 0.08}>
                  <div className="relative mx-auto h-[clamp(11rem,16vw,14.5rem)] w-[clamp(11rem,16vw,14.5rem)]">
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-1 -left-1 h-14 w-14 rounded-full bg-sun"
                    />
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-4 border-white bg-mist shadow-lg">
                      {photo ? (
                        teamCrop[person.name] ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={photo}
                            alt={person.name}
                            loading="lazy"
                            style={cropImgStyle(teamCrop[person.name])}
                            className="absolute left-1/2 w-auto min-w-full max-w-none -translate-x-1/2 object-cover"
                          />
                        ) : (
                          <Image
                            src={photo}
                            alt={person.name}
                            fill
                            loading="lazy"
                            sizes="(min-width: 768px) 20vw, 60vw"
                            style={frameStyle(person.name)}
                            className="object-cover"
                          />
                        )
                      ) : (
                        <span className="font-display text-3xl font-bold text-violet">
                          {initials(person.name)}
                        </span>
                      )}
                    </div>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-violet-dark">
                    {person.name}
                  </h3>
                  <p className="mt-1 text-[14px] font-semibold text-blue">{person.role}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Section B: Teachers, therapists and staff (4x2, no white card bg, violet organic blob) */}
      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <p className="fs-14-4 font-bold uppercase tracking-widest text-violet-dark/70">
          We are Aai
        </p>
        <h2 className="heading mt-1 text-violet">Teachers, therapists and staff</h2>

        <ul className="mt-[clamp(2rem,4vw,3rem)] grid gap-x-[clamp(1.25rem,2.5vw,2.25rem)] gap-y-[clamp(2rem,3.5vw,3rem)] sm:grid-cols-2 lg:grid-cols-4">
          {staff.map((person, i) => {
            const photo = teamPhotos[person.name];
            return (
              <li key={person.name} className="text-center">
                <Reveal from="up" delay={i * 0.05}>
                  <div className="relative mx-auto h-36 w-36">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 scale-105 rounded-[45%_55%_60%_40%/55%_45%_55%_45%] bg-violet"
                    />
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-mist">
                      {photo ? (
                        teamCrop[person.name] ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={photo}
                            alt={person.name}
                            loading="lazy"
                            style={cropImgStyle(teamCrop[person.name])}
                            className="absolute left-1/2 w-auto min-w-full max-w-none -translate-x-1/2 object-cover"
                          />
                        ) : (
                          <Image
                            src={photo}
                            alt={person.name}
                            fill
                            loading="lazy"
                            sizes="144px"
                            style={frameStyle(person.name)}
                            className="object-cover"
                          />
                        )
                      ) : (
                        <span className="font-display text-2xl font-bold text-violet">
                          {initials(person.name)}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-4 text-[14px] font-medium text-ink/65">{person.role}</p>
                  <h3 className="mt-0.5 font-display text-base font-bold text-ink">
                    {person.name}
                  </h3>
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
