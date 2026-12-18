/**
 * Fades content into view once when it scrolls into view.
 * Used in: Footer, home sections, and inner page kit.
 */
"use client";

import { motion, useReducedMotion } from "motion/react";

const offsets = {
  up: (d) => ({ x: 0, y: d }),
  down: (d) => ({ x: 0, y: -d }),
  left: (d) => ({ x: typeof d === "number" ? -d : d, y: 0 }),
  right: (d) => ({ x: d, y: 0 }),
  none: () => ({ x: 0, y: 0 }),
};

// Content rises (or slides) gently into view once, as you scroll to it.
export default function Reveal({
  children,
  from = "up",
  distance = 28,
  duration = 0.55,
  delay = 0,
  className = "",
}) {
  const prefersReducedMotion = useReducedMotion();
  const offset = prefersReducedMotion ? { x: 0, y: 0 } : (offsets[from] || offsets.up)(distance);

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration, delay, ease: "easeOut" }
      }
    >
      {children}
    </motion.div>
  );
}
