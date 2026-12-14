/**
 * Gallery page (URL: /gallery). Only arranges components.
 * Photo lists: src/data/media.js
 */
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PhotoGrid from "@/components/gallery/PhotoGrid";
import JoinBand from "@/components/ui/JoinBand";
import { activitiesPhotos, eventsPhotos } from "@/data/media";

export const metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        label="Gallery"
        title="Gallery"
        image="/images/shared/annual11-scaled.jpg"
      />

      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <SectionTitle
          title="Moments from Aai"
          text="Celebrations, awards and everyday days in class. Tap a photo to see it larger."
        />
        <div className="mt-8">
          <PhotoGrid
            photos={[...new Set([...eventsPhotos, ...activitiesPhotos])]}
            label="Gallery"
          />
        </div>
      </Section>

      <JoinBand
        heading="Be part of the next moment"
        text="Your support pays for teachers, therapy, meals and learning materials."
      />
    </>
  );
}
