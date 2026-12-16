/**
 * Uploaded videos and YouTube videos.
 * Used in: GalleryClient.js
 * Video lists: src/data/media.js
 */

export default function VideoGrid({ files = [], youtube }) {
  const card = "relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-sm ring-1 ring-violet/10";
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {youtube.map((id, i) => (
        <li key={id} className={card}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}`}
            title={`Aai Day Care video ${i + 1}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </li>
      ))}
      {files.map((src) => (
        <li key={src} className={card}>
          <video src={src} controls preload="metadata" className="absolute inset-0 h-full w-full" />
        </li>
      ))}
    </ul>
  );
}
