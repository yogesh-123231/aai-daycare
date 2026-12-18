"use client";

import ScrollCard from "@/components/motion/ScrollCard";
import { useRef, useState } from "react";
import Image from "next/image";
import Masonry from "@/components/gallery/Masonry";

/* Photos in a flowing masonry layout with the React Bits animation (normal colour).
   Logos and certificates (fit="contain") keep a simple grid so nothing is cropped. */
export default function PhotoGrid({ photos, label, fit = "cover" }) {
  if (!photos?.length) return <p className="wrap py-16 text-center">Photos will be added soon.</p>;

  if (fit !== "contain") {
    const items = photos.map((src, i) => ({ id: `${i}-${src}`, img: src, alt: `${label} photo ${i + 1}` }));
    return (
      <section className="wrap py-[clamp(2rem,6svh,5rem)]">
        <Masonry
          items={items}
          columnWidth={230}
          gap={14}
          radius={16}
          animateFrom="bottom"
          hoverEffect="zoom"
          captions="none"
          lightbox
          draggable={false}
        />
      </section>
    );
  }
  return <ContainGrid photos={photos} label={label} />;
}

function ContainGrid({ photos, label, fit = "cover" }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);

  const show = (i) => {
    setIndex((i + photos.length) % photos.length);
    if (!dialog.current.open) dialog.current.showModal();
  };
  const button = "rounded-full bg-white px-3 py-2 font-semibold text-violet max-lg:min-h-11 sm:px-5";
  const current = photos[index] ?? photos[0];

  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      <ul className="grid grid-cols-2 gap-[clamp(0.5rem,1.4vw,1.25rem)] md:grid-cols-3 lg:grid-cols-4">
        {photos.map((src, i) => (
          <li key={src}>
            <ScrollCard
              as="button"
              type="button"
              onClick={() => show(i)}
              className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-mist"
            >
              <Image
                src={src}
                alt={`${label} photo ${i + 1}`}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className={`transition duration-500 card-child:scale-105 ${fit === "contain" ? "object-contain p-3" : "object-cover"}`}
              />
            </ScrollCard>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`${label} photo viewer`}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") show(index - 1);
          if (e.key === "ArrowRight") show(index + 1);
        }}
        className="m-auto w-[92vw] max-w-none bg-transparent backdrop:bg-black/85"
      >
        <div className="relative h-[78svh]">
          <Image src={current} alt={`${label} photo ${index + 1}`} fill sizes="92vw" className="object-contain" />
        </div>
        <div className="mt-3 flex justify-center gap-3">
          <button type="button" onClick={() => show(index - 1)} className={button}>Previous</button>
          <button type="button" onClick={() => dialog.current.close()} className={button}>Close</button>
          <button type="button" onClick={() => show(index + 1)} className={button}>Next</button>
        </div>
      </dialog>
    </section>
  );
}
