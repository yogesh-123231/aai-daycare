/**
 * Data for the Certificates and awards page (/about/awards).
 * Uses the two scanned government registration certificates (c2.jpg, cf1.jpg)
 * and removes them from the awards gallery so they are not shown twice.
 * Used in: src/app/about/awards/page.js
 */
import { awardsPhotos } from "@/data/media";

export const awardsData = {
  banner: {
    label: "About us",
    title: "Certificates and awards",
  },
  certificates: [
    { src: awardsPhotos[0], alt: "Charity Commissioner Registration Certificate" },
    { src: awardsPhotos[1], alt: "Public Trust Registration Certificate (Reg. No. F-8933)" },
  ],
  awards: awardsPhotos.slice(2),
};
