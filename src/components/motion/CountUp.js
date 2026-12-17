/**
 * CountUp: animates a number from 0 to its target value once when scrolled into view.
 * Used in: StatStrip (src/components/ui/StatStrip.js)
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

export default function CountUp({ value, suffix = "", duration = 1400 }) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !inView) return;

    let rafId;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, duration, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {prefersReducedMotion && inView ? value : display}
      {suffix}
    </span>
  );
}
