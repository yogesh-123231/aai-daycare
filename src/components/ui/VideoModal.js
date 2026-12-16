/**
 * VideoModal: accessible dimmed overlay playing YouTube or local MP4 videos.
 * Used in: src/components/ui/PlayButton.js
 */
"use client";

import { useEffect, useRef } from "react";
import { FiX } from "react-icons/fi";
import { parseVideo } from "@/lib/video";

export default function VideoModal({ title, link, onClose }) {
  const video = parseVideo(link);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      dialog.close();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!video) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-label={title || "Video player"}
      onClick={onClose}
      className="fixed inset-0 m-auto h-full max-h-none w-full max-w-none bg-black/80 p-0 backdrop-blur-xs backdrop:bg-transparent open:flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative aspect-video max-h-[90svh] w-full max-w-[min(92vw,960px,160svh)] overflow-hidden rounded-2xl bg-black shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute right-2 top-2 z-10 flex size-11 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/85"
        >
          <FiX className="h-5 w-5" />
        </button>

        {video.type === "youtube" ? (
          <iframe
            title={title || "YouTube video"}
            src={video.embedUrl}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <video
            src={video.src}
            controls
            autoPlay
            playsInline
            className="absolute inset-0 h-full w-full"
          />
        )}
      </div>
    </dialog>
  );
}
