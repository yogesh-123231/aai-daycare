/**
 * VideoModal: accessible dimmed overlay playing YouTube or local MP4 videos.
 * Used in: src/components/ui/PlayButton.js
 */
"use client";

import { useEffect } from "react";
import { FiX } from "react-icons/fi";
import { parseVideo } from "@/lib/video";

export default function VideoModal({ title, link, onClose }) {
  const video = parseVideo(link);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title || "Video player"}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/85"
        >
          <FiX className="h-5 w-5" />
        </button>

        <div className="relative aspect-video w-full">
          {video.type === "youtube" ? (
            <iframe
              title={title || "YouTube video"}
              src={video.embedUrl}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <video
              src={video.src}
              controls
              autoPlay
              playsInline
              className="h-full w-full"
            />
          )}
        </div>
      </div>
    </div>
  );
}
