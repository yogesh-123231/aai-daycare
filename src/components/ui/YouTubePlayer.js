/**
 * YouTubePlayer: thumbnail with a play button that swaps to the YouTube player.
 * The player always fills its whole card (see ResponsiveEmbed.js).
 * Used in: VideoModal.js, VideoGrid.js
 */
"use client";

import { useState } from "react";
import { FiPlay } from "react-icons/fi";
import ResponsiveEmbed from "@/components/ui/ResponsiveEmbed";
import { extractYouTubeId } from "@/lib/youtube";

export default function YouTubePlayer({
  link,
  title,
  aspectRatio = "16 / 9",
  autoPlay = false,
  playing,
  onPlay,
}) {
  const [started, setStarted] = useState(autoPlay);
  const id = extractYouTubeId(link);
  const isPlaying = typeof playing === "boolean" ? playing : started;

  if (!id) return null;

  return (
    <ResponsiveEmbed aspectRatio={aspectRatio}>
      {isPlaying ? (
        <iframe
          title={title || "YouTube video"}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          width="100%"
          height="100%"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            onPlay?.();
            setStarted(true);
          }}
          aria-label={`Play video: ${title || "YouTube video"}`}
          className="flex items-center justify-center text-white"
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full max-w-none object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"
          />
          <span
            aria-hidden="true"
            className="relative z-10 flex size-16 items-center justify-center rounded-full bg-sun text-violet-dark shadow-xl transition hover:scale-105"
          >
            <FiPlay className="ml-1 size-7 fill-current" />
          </span>
        </button>
      )}
    </ResponsiveEmbed>
  );
}
