/**
 * Activities gallery page (URL: /gallery/activities).
 * Photo lists: src/data/media.js
 */
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PhotoGrid from "@/components/gallery/PhotoGrid";
import JoinBand from "@/components/ui/JoinBand";
import { activitiesPhotos } from "@/data/media";

export const metadata = { title: "Activities" };

export default function GalleryActivitiesPage() {
  return (
    <>
      <PageBanner
        label="Gallery"
        title="Activities"
        image="/images/about/journey/image1.jpg"
      />

      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <SectionTitle
          title="Everyday learning and craft"
          text="Classrooms, therapy sessions and vocational training at Aai Day Care."
        />
        <div className="mt-8">
          <PhotoGrid photos={activitiesPhotos} label="Activities" />
        </div>
      </Section>

      <JoinBand
        heading="Be part of the next moment"
        text="Your support pays for teachers, therapy, meals and learning materials."
      />
    </>
  );
}
