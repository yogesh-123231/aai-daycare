"use client";

import Link from "next/link";

const cards = new Set();
let touch;
let observer;

function refresh() {
  observer?.disconnect();
  if (!touch.matches) {
    cards.forEach((card) => card.removeAttribute("data-scroll-active"));
    return;
  }

  // Vertical root margin percentages use viewport width, so use pixels here.
  const inset = Math.round(window.innerHeight * 0.38);
  observer = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      if (!cards.has(target)) continue;
      // Separate entry and exit thresholds prevent the lift from retriggering itself.
      if (intersectionRatio >= 0.08) target.toggleAttribute("data-scroll-active", true);
      else if (intersectionRatio <= 0.01) target.removeAttribute("data-scroll-active");
    }
  }, { rootMargin: "-" + inset + "px 0px", threshold: [0.01, 0.08] });
  cards.forEach((card) => observer.observe(card));
}

// Register only after hydration. React runs the returned cleanup on ref detachment.
export function observeCard(card) {
  if (!card || !window.IntersectionObserver) return;
  cards.add(card);
  if (cards.size === 1) {
    touch = window.matchMedia("(hover: none) and (pointer: coarse)");
    touch.addEventListener("change", refresh);
    window.addEventListener("resize", refresh);
    refresh();
  } else if (touch.matches) {
    observer.observe(card);
  }

  return () => {
    observer?.unobserve(card);
    cards.delete(card);
    card.removeAttribute("data-scroll-active");
    if (!cards.size) {
      observer?.disconnect();
      touch.removeEventListener("change", refresh);
      window.removeEventListener("resize", refresh);
    }
  };
}

export default function ScrollCard({ as = "div", className = "", ...props }) {
  const Component = as === "Link" ? Link : as;
  return <Component {...props} className={`scroll-card ${className}`} ref={observeCard} />;
}
