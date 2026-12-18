/**
 * PlayButton: wraps any existing play button/card UI and opens VideoModal
 * using the matching key in src/data/videos.js.
 * Used in: Story.js, TestimonialsVideo.js, about/page.js
 */
"use client";

import { observeCard } from "@/components/motion/ScrollCard";
import { useState, useRef, useEffect } from "react";
import { videos } from "@/data/videos";
import { parseVideo } from "@/lib/video";
import VideoModal from "@/components/ui/VideoModal";

export default function PlayButton({
  videoKey,
  video,
  className = "",
  ariaLabel,
  children,
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  useEffect(() => {
    if (triggerRef.current.classList.contains("scroll-card")) return observeCard(triggerRef.current);
  }, []);
  const entry = video ?? videos[videoKey];
  const parsed = parseVideo(entry?.link || "");
  const isDisabled = !parsed;

  const handleClose = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        disabled={isDisabled}
        title={isDisabled ? "Video coming soon" : entry?.title}
        aria-label={ariaLabel || entry?.title || "Play video"}
        onClick={() => {
          if (!isDisabled) setOpen(true);
        }}
        className={`${className} ${isDisabled ? "cursor-not-allowed opacity-80" : "cursor-pointer"}`}
      >
        {children}
      </button>

      {open && parsed && (
        <VideoModal
          title={entry?.title}
          link={entry?.link}
          onClose={handleClose}
        />
      )}
    </>
  );
}
