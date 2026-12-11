/**
 * Applies the visitor's reduce-motion setting to all animations.
 * Used in: src/app/layout.js
 */
"use client";

import { MotionConfig } from "motion/react";

export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
