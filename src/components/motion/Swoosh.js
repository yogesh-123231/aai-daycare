/**
 * Animated stroke, like the underline in the logo.
 * Used in: Hero (under the headline).
 */
"use client";

import { motion } from "motion/react";

// The sweeping stroke under the logo, drawn under the headline.
export default function Swoosh() {
  return (
    <svg viewBox="0 0 300 24" className="mt-1 h-5 w-64 text-violet" aria-hidden="true">
      <motion.path
        d="M4 17 C 70 4, 190 2, 296 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, delay: 0.6, ease: "easeInOut" }}
      />
    </svg>
  );
}
