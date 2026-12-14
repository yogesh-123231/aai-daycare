/**
 * Uploaded videos and YouTube videos.
 * Used in: src/app/gallery/videos/page.js
 * Video lists: src/data/media.js
 */

export default function VideoGrid({ files, youtube }) {
  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      <ul className="grid gap-[clamp(1rem,2vw,2rem)] sm:grid-cols-2 lg:grid-cols-3">
        {youtube.map((id) => (
          <li key={id} className="aspect-video overflow-hidden rounded-2xl bg-mist">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}`}
              title="Aai Day Care video"
              loading="lazy"
              allow="encrypted-media; picture-in-picture; fullscreen"
              className="h-full w-full"
            />
          </li>
        ))}
        {files.map((src) => (
          <li key={src} className="aspect-video overflow-hidden rounded-2xl bg-black">
            <video src={src} controls preload="metadata" className="h-full w-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}
