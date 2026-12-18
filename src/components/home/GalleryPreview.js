/**
 * GalleryPreview: section 7 of the Home page.
 * Used in: src/app/page.js
 * Content: src/data/home.js
 */
import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { gallery } from "@/data/home";

export default function GalleryPreview() {
  return (
    <section className="wrap pb-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="heading">Days at Aai</h2>
        <Link href="/gallery" className="font-semibold text-blue underline max-lg:inline-flex max-lg:min-h-11 max-lg:items-center">See all photos and videos</Link>
      </div>
      <Reveal className="mt-8 grid auto-rows-[10rem] grid-cols-2 gap-3 md:auto-rows-[14rem] md:grid-cols-4">
        {gallery.map((g, i) => (
          <ScrollCard key={g.image} className={`relative overflow-hidden rounded-2xl bg-mist ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
            <Image src={g.image} alt={g.alt} fill sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="object-cover transition duration-500 card-child:scale-105" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out card-child:translate-x-[200%]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[10%] top-[10%] text-lg text-white opacity-0 transition duration-300 card-child:scale-125 card-child:opacity-100"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[12%] top-[18%] text-sm text-white opacity-0 transition delay-75 duration-300 card-child:scale-125 card-child:opacity-90"
            >
              ✦
            </span>
          </ScrollCard>
        ))}
      </Reveal>
    </section>
  );
}
