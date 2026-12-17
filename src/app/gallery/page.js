/**
 * Gallery page (URL: /gallery). Pure white background with filterable photos & videos.
 * Content: src/data/media.js
 */
import { Suspense } from "react";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import GalleryClient from "@/components/gallery/GalleryClient";
import JoinBand from "@/components/ui/JoinBand";

export const metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <div className="bg-white">
      <PageBanner
        label="Gallery"
        title="Gallery"
        image="/images/shared/annual11-scaled.jpg"
      />

      <Section tone="white" className="relative overflow-hidden">
        <SectionTitle
          title="Moments from Aai"
          text="Celebrations, awards and everyday days in class. Tap a photo to see it larger."
        />
        <div className="mt-8">
          <Suspense fallback={null}>
            <GalleryClient />
          </Suspense>
        </div>
      </Section>

      <JoinBand
        heading="Be part of the next moment"
        text="Your support pays for teachers, therapy, meals and learning materials."
      />
    </div>
  );
}
