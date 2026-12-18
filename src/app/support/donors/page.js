/**
 * Our donors page (URL: /support/donors).
 * Content: src/data/programmesAndSupport.js
 */
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PhotoGrid from "@/components/gallery/PhotoGrid";
import JoinBand from "@/components/ui/JoinBand";
import { donorsData } from "@/data/programmesAndSupport";
import { donorsPhotos } from "@/data/media";

export const metadata = { title: "Our donors" };

export default function SupportDonorsPage() {
  return (
    <>
      <PageBanner
        label={donorsData.banner.label}
        title={donorsData.banner.title}
        image={donorsData.banner.image}
      />

      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6vw] top-[15%] h-[16vw] w-[16vw] rounded-full bg-mist"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[22%] h-8 w-8 rounded-full bg-sun"
        />
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-sun px-3.5 py-1 text-[14px] font-bold text-violet-dark">
            {donorsData.tag}
          </span>
        </div>
        <div className="mt-3">
          <SectionTitle title={donorsData.title} text={donorsData.text} />
        </div>
      </Section>

      <Section tone="mist" className="relative overflow-hidden">
        <PhotoGrid photos={donorsPhotos} label="Our donors" fit="contain" />
      </Section>

      <JoinBand />
    </>
  );
}
