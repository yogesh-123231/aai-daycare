/**
 * Uploaded videos and YouTube videos.
 * Used in: GalleryClient.js
 * Video lists: src/data/media.js
 */
"use client";

import { useState } from "react";
import ResponsiveEmbed from "@/components/ui/ResponsiveEmbed";
import YouTubePlayer from "@/components/ui/YouTubePlayer";

export default function VideoGrid({ files = [], youtube }) {
  const [playingId, setPlayingId] = useState(null);

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {youtube.map((id, i) => {
        const title = `Aai Day Care video ${i + 1}`;
        return (
          <li key={id} className="min-w-0">
            <YouTubePlayer
              link={id}
              title={title}
              playing={playingId === id}
              onPlay={() => setPlayingId(id)}
            />
            <p className="mt-3 font-display font-semibold text-violet-dark">
              {title}
            </p>
          </li>
        );
      })}
      {files.map((src, i) => (
        <li key={src} className="min-w-0">
          <ResponsiveEmbed>
            <video
              src={src}
              controls
              playsInline
              preload="metadata"
              className="object-contain bg-black"
            />
          </ResponsiveEmbed>
          <p className="mt-3 font-display font-semibold text-violet-dark">
            Aai Day Care video {youtube.length + i + 1}
          </p>
        </li>
      ))}
    </ul>
  );
}
