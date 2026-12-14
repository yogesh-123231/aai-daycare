/**
 * Events gallery page (URL: /gallery/events).
 * Photo lists: src/data/media.js
 */
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PhotoGrid from "@/components/gallery/PhotoGrid";
import JoinBand from "@/components/ui/JoinBand";
import { eventsPhotos } from "@/data/media";

export const metadata = { title: "Events" };

export default function GalleryEventsPage() {
  return (
    <>
      <PageBanner
        label="Gallery"
        title="Events"
        image="/images/shared/annual1.jpg"
      />

      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <SectionTitle
          title="Celebrations and annual functions"
          text="Festivals, stage performances and community gatherings at Aai Day Care."
        />
        <div className="mt-8">
          <PhotoGrid photos={eventsPhotos} label="Events" />
        </div>
      </Section>

      <JoinBand
        heading="Be part of the next moment"
        text="Your support pays for teachers, therapy, meals and learning materials."
      />
    </>
  );
}
