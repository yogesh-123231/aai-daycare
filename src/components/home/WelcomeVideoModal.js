/**
 * WelcomeVideoModal: opens and starts playing every time the Home page loads or is refreshed.
 * Used in: src/app/page.js
 * Content: src/data/videos.js
 */
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { FiX, FiVolume2 } from "react-icons/fi";
import { welcomeVideo } from "@/data/videos";

// Module memory is reset by a refresh, so the video shows on every page load,
// but not again when the visitor only moves between pages inside the site.
let shownThisLoad = false;

export default function WelcomeVideoModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (shownThisLoad) return;
    const timer = setTimeout(() => {
      shownThisLoad = true;
      setOpen(true);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {open && <WelcomePlayer onClose={() => setOpen(false)} />}
    </AnimatePresence>
  );
}

// Keep the focus trap and scroll lock until the exit animation finishes.
function WelcomePlayer({ onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const [needsSound, setNeedsSound] = useState(false);
  const videoRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      document.body.style.overflow = prevOverflow;
      dialog.close();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let active = true;

    async function playWithSound(video) {
      try {
        await video.play();
      } catch (error) {
        if (!active || error?.name === "AbortError") return;
        if (error?.name !== "NotAllowedError") {
          console.error("Welcome video playback failed.", error);
          return;
        }

        video.muted = true;
        setNeedsSound(true);
        try {
          await video.play();
        } catch (fallbackError) {
          if (active && fallbackError?.name !== "AbortError") {
            console.error("Muted autoplay failed.", fallbackError);
          }
        }
      }
    }

    void Promise.resolve().then(() => {
      if (!active) return;
      video.muted = false;
      return playWithSound(video);
    });

    return () => {
      active = false;
      video.pause();
    };
  }, []);

  useEffect(() => {
    if (!needsSound) return;
    const controller = new AbortController();
    const enableSound = (event) => {
      if (event.key === "Escape") return;
      if (event.target.closest?.("button") && (!event.key || ["Enter", " "].includes(event.key))) return;
      const video = videoRef.current;
      if (!video || video.paused) return;
      video.muted = false;
    };

    for (const type of ["pointerup", "touchend", "keydown"]) {
      window.addEventListener(type, enableSound, { signal: controller.signal });
    }
    return () => controller.abort();
  }, [needsSound]);

  const handleClose = (event) => {
    event.preventDefault();
    videoRef.current?.pause();
    onClose();
  };

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = false;
    try {
      await video.play();
    } catch (error) {
      if (error?.name !== "AbortError") {
        console.error("Welcome video playback failed.", error);
      }
    }
  };

  return (
    <motion.dialog
      ref={dialogRef}
      onCancel={handleClose}
      aria-labelledby="welcome-video-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
      onClick={handleClose}
      className="fixed inset-0 m-auto h-full max-h-none w-full max-w-none items-center justify-center bg-black/70 p-0 backdrop-blur-xs backdrop:bg-transparent open:flex"
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90svh] w-full max-w-[min(92vw,960px,calc((90svh-4rem)*16/9))] overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Yellow corner accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 -right-6 h-16 w-16 rounded-full bg-sun/80"
        />

        {/* Violet title bar */}
        <div className="flex h-16 items-center justify-between bg-violet px-5 text-white">
          <h2
            id="welcome-video-title"
            className="font-display text-lg font-bold"
          >
            {welcomeVideo.title}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close video"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {/* 16:9 video */}
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          <video
            ref={videoRef}
            src={welcomeVideo.src}
            poster={welcomeVideo.poster || undefined}
            controls
            playsInline
            preload="metadata"
            onPlaying={(event) => {
              if (!event.currentTarget.muted) setNeedsSound(false);
            }}
            onVolumeChange={(event) => {
              if (!event.currentTarget.muted && !event.currentTarget.paused) {
                setNeedsSound(false);
              }
            }}
            onError={handleClose}
            className="absolute inset-0 h-full w-full object-contain bg-black"
          />

          {needsSound && (
            <button
              type="button"
              onClick={handlePlay}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap inline-flex min-h-11 items-center gap-2 rounded-full bg-sun px-4 py-2 text-xs font-bold text-violet-dark shadow-lg transition hover:brightness-95"
            >
              <FiVolume2 className="h-4 w-4" aria-hidden="true" />
              <span>Play with sound</span>
            </button>
          )}
        </div>
      </motion.div>
    </motion.dialog>
  );
}
