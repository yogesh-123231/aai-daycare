/**
 * GalleryClient: filterable Gallery view (All, Events, Activities, Videos, Press)
 * synced with ?filter=... without page reload or scroll jump.
 * Used in: src/app/gallery/page.js
 */
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import PhotoGrid from "@/components/gallery/PhotoGrid";
import {
  eventsPhotos,
  activitiesPhotos,
  pressPhotos,
  youtubeIds,
} from "@/data/media";

const filters = [
  { key: "all", label: "All" },
  { key: "events", label: "Events" },
  { key: "activities", label: "Activities" },
  { key: "videos", label: "Videos" },
  { key: "press", label: "Press" },
];

const allPhotos = [
  ...eventsPhotos.map((src) => ({ src, category: "events" })),
  ...activitiesPhotos.map((src) => ({ src, category: "activities" })),
  ...pressPhotos.map((src) => ({ src, category: "press" })),
];

export default function GalleryClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawFilter = searchParams.get("filter") || "all";
  const active = filters.some((f) => f.key === rawFilter) ? rawFilter : "all";

  const selectFilter = (key) => {
    const target = key === "all" ? "/gallery" : `/gallery?filter=${key}`;
    router.replace(target, { scroll: false });
  };

  const photos =
    active === "all"
      ? [...new Set(allPhotos.map((i) => i.src))]
      : active === "events"
      ? eventsPhotos
      : active === "activities"
      ? activitiesPhotos
      : active === "press"
      ? pressPhotos
      : [];

  const showPhotos = active !== "videos";
  const showVideos = active === "all" || active === "videos";

  return (
    <div>
      {/* Filter pill bar */}
      <div className="-mx-2 flex items-center gap-2.5 overflow-x-auto px-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center">
        {filters.map((f) => {
          const isActive = active === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => selectFilter(f.key)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold transition ${
                isActive
                  ? "border-violet bg-violet text-white shadow-sm"
                  : "border-violet/25 bg-white text-violet-dark hover:border-violet hover:bg-mist"
              }`}
            >
              {isActive && (
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-sun" />
              )}
              <span>{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* Photos (Masonry) */}
      {showPhotos && (
        <div className="mt-8">
          <PhotoGrid
            photos={photos}
            label={`Gallery ${active}`}
            fit={active === "press" ? "contain" : "cover"}
          />
        </div>
      )}

      {/* Videos */}
      {showVideos && (
        <div className={showPhotos ? "mt-16" : "mt-8"}>
          {active === "all" && (
            <h3 className="heading mb-6 text-center">Videos</h3>
          )}
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {youtubeIds.map((id, i) => (
              <li
                key={id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-violet/10"
              >
                <div className="relative aspect-video w-full">
                  <iframe
                    title={`Aai Day Care video ${i + 1}`}
                    src={`https://www.youtube-nocookie.com/embed/${id}`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
