/**
 * Press page (URL: /gallery/press).
 * Photo lists: src/data/media.js
 */
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import PhotoGrid from "@/components/gallery/PhotoGrid";
import JoinBand from "@/components/ui/JoinBand";
import { pressPhotos } from "@/data/media";

export const metadata = { title: "Press" };

export default function GalleryPressPage() {
  return (
    <>
      <PageBanner
        label="Gallery"
        title="Press"
        image="/media/2020/09/annual1.jpg"
      />

      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <SectionTitle
          title="In the news"
          text="Newspaper articles, features and recognition of Aai Day Care Sanstha."
        />
        <div className="mt-8">
          <PhotoGrid photos={pressPhotos} label="Press" fit="contain" />
        </div>
      </Section>

      <JoinBand
        heading="Be part of the next moment"
        text="Your support pays for teachers, therapy, meals and learning materials."
      />
    </>
  );
}
