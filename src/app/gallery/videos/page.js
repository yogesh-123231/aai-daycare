/**
 * Videos gallery page (URL: /gallery/videos).
 * Video IDs: src/data/media.js
 */
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import JoinBand from "@/components/ui/JoinBand";
import { youtubeIds } from "@/data/media";

export const metadata = { title: "Videos" };

export default function GalleryVideosPage() {
  return (
    <>
      <PageBanner
        label="Gallery"
        title="Videos"
        image="/media/2020/09/annual5-scaled.jpg"
      />

      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <SectionTitle
          title="Watch stories from Aai Day Care"
          text="Performances, celebrations and everyday moments from our centre."
        />

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {youtubeIds.map((id, i) => (
            <li
              key={id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-violet/10"
            >
              <div className="relative aspect-video w-full">
                <iframe
                  title={`Aai Day Care video ${i + 1}`}
                  src={`https://www.youtube.com/embed/${id}`}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <JoinBand
        heading="Be part of the next moment"
        text="Your support pays for teachers, therapy, meals and learning materials."
      />
    </>
  );
}
