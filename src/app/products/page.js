/**
 * Products page (URL: /products).
 * Content: src/data/home.js (products)
 */
import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import JoinBand from "@/components/ui/JoinBand";
import Reveal from "@/components/motion/Reveal";
import { products } from "@/data/home";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/links";

export const metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <div className="overflow-x-clip bg-white">
      <PageBanner
        label="Our products"
        title="Made by our children"
        image="/images/shared/diya1.jpg"
      />

      <Section tone="white" className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6vw] top-4 h-[16vw] w-[16vw] rounded-full bg-sun/25"
        />
        <SectionTitle
          title="Handmade with care and pride"
          text="Every order builds their skill and confidence, and their earnings go straight into their own bank accounts."
        />

        <ul className="mt-[clamp(2rem,4vw,3.25rem)] grid gap-[clamp(1rem,1.8vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <li key={p.name}>
              <Reveal from="up" delay={i * 0.06}>
                <ScrollCard
                  as="a"
                  href={whatsappLink(
                    site.whatsapp,
                    `Hello, I would like to enquire about ${p.name}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block aspect-[3/3.6] overflow-hidden rounded-[clamp(1rem,1.6vw,1.5rem)] shadow-lg transition duration-300 card-hover:-translate-y-1.5 card-hover:shadow-2xl"
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
                    className="object-cover transition duration-500 card-child:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-violet-dark/95 via-violet-dark/35 to-transparent"
                  />

                  {/* White sparkling shimmer sweep on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out card-child:translate-x-[200%]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[12%] top-[12%] text-lg text-white opacity-0 transition duration-300 card-child:scale-125 card-child:opacity-100"
                  >
                    ✦
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[14%] top-[22%] text-sm text-white opacity-0 transition delay-75 duration-300 card-child:scale-125 card-child:opacity-90"
                  >
                    ✦
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-[clamp(1.15rem,1.8vw,1.6rem)]">
                    <h3 className="font-display text-[clamp(1.15rem,1.4vw,1.4rem)] font-bold leading-snug text-white">
                      {p.name}
                    </h3>
                    <span className="mt-[clamp(0.65rem,1vw,0.85rem)] inline-block rounded-full bg-sun px-[clamp(0.95rem,1.4vw,1.25rem)] py-[clamp(0.4rem,0.65vw,0.55rem)] text-[clamp(0.78rem,0.88vw,0.88rem)] font-bold text-violet-dark transition card-child:brightness-95">
                      Enquire on WhatsApp
                    </span>
                  </div>
                </ScrollCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <JoinBand />
    </div>
  );
}
