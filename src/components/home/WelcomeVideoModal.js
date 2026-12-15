/**
 * WelcomeVideoModal: first-visit welcome video popup on the Home page only.
 * Used in: src/app/page.js
 * Content: src/data/videos.js
 */
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { FiX, FiVolume2 } from "react-icons/fi";
import { welcomeVideo } from "@/data/videos";

const STORAGE_KEY = "aai_welcome_seen";

function hasSeenWelcome() {
  try {
    if (window.localStorage.getItem(STORAGE_KEY) === "1") return true;
  } catch {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return true;
    } catch {
      return false;
    }
  }
  return false;
}

function markWelcomeSeen() {
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage blocked; shows once per page load
    }
  }
}

export default function WelcomeVideoModal() {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prevFocusRef = useRef(null);

  useEffect(() => {
    if (hasSeenWelcome()) return;
    const timer = setTimeout(() => {
      markWelcomeSeen();
      prevFocusRef.current = document.activeElement;
      setOpen(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      prevFocusRef.current?.focus?.();
    };
  }, [open]);

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setOpen(false);
  };

  const handleUnmute = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
    }
    setMuted(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-video-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[900px] overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            {/* Yellow corner accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -right-6 h-16 w-16 rounded-full bg-sun/80"
            />

            {/* Violet title bar */}
            <div className="flex items-center justify-between bg-violet px-5 py-3.5 text-white">
              <h2
                id="welcome-video-title"
                className="font-display text-lg font-bold"
              >
                {welcomeVideo.title}
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Close video"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* 16:9 video */}
            <div className="relative aspect-video w-full bg-black">
              <video
                ref={videoRef}
                src={welcomeVideo.src}
                poster={welcomeVideo.poster || undefined}
                controls
                playsInline
                autoPlay
                muted
                preload="metadata"
                onError={handleClose}
                className="h-full w-full"
              />

              {muted && (
                <button
                  type="button"
                  onClick={handleUnmute}
                  className="absolute bottom-14 left-4 inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-xs font-bold text-violet-dark shadow-lg transition hover:brightness-95"
                >
                  <FiVolume2 className="h-4 w-4" aria-hidden="true" />
                  <span>Tap to unmute</span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
