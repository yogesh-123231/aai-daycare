/**
 * Certificates and awards page (URL: /about/awards).
 * Content: src/data/awards.js
 */
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PhotoGrid from "@/components/gallery/PhotoGrid";
import LightboxGrid from "@/components/ui/LightboxGrid";
import JoinBand from "@/components/ui/JoinBand";
import { awardsData } from "@/data/awards";

export const metadata = { title: "Certificates and awards" };

export default function AboutAwardsPage() {
  return (
    <>
      <PageBanner
        label={awardsData.banner.label}
        title={awardsData.banner.title}
      />

      {/* Section A: Our certificates */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[6vw] top-[15%] h-[18vw] w-[18vw] rounded-full bg-mist"
        />
        <SectionTitle
          title="Our certificates"
          text="Registered with the Charity Commissioner in 2010 and licensed by the government."
        />
        <div className="mx-auto mt-[clamp(2rem,4vw,3rem)] max-w-3xl">
          <LightboxGrid
            photos={awardsData.certificates}
            columns="grid-cols-1 sm:grid-cols-2"
            aspect="aspect-[3/4]"
            framed
          />
        </div>
      </Section>

      {/* Section B: Awards for our work */}
      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[6%] top-8 h-10 w-10 rounded-full bg-sun"
        />
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-sun px-3.5 py-1 text-[14px] font-bold text-violet-dark">
            Recognition
          </span>
        </div>
        <div className="mt-3">
          <SectionTitle
            title="Awards for our work"
            text="Honours for the founder, the teachers and the children of Aai."
          />
        </div>
        <div className="mt-[clamp(2rem,4vw,3rem)]">
          <PhotoGrid photos={awardsData.awards} label="Awards" fit="contain" />
        </div>
      </Section>

      <JoinBand
        heading="Your support can light the path to independence for a special child"
        text="Every gift pays for teachers, therapy, meals and learning materials."
      />
    </>
  );
}
