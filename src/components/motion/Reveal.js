/**
 * Fades content up once when it scrolls into view.
 * Used in: Footer and most home sections.
 */
"use client";

import { motion } from "motion/react";

// Content rises gently into view once, as you scroll to it.
export default function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
