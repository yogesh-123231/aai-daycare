/**
 * Contact us page (URL: /contact).
 */
import ScrollCard from "@/components/motion/ScrollCard";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa";
import PageBanner from "@/components/ui/PageBanner";
import Section from "@/components/ui/Section";
import JoinBand from "@/components/ui/JoinBand";
import ResponsiveEmbed from "@/components/ui/ResponsiveEmbed";
import ContactForm from "@/components/contact/ContactForm";
import { site } from "@/data/site";
import { telLink } from "@/lib/links";

export const metadata = { title: "Contact us" };

const campusPhotos = [
  { src: "/images/shared/annual1.jpg", alt: "Aai Day Care campus and students" },
  { src: "/images/shared/annual2.jpg", alt: "Classroom and celebration at Aai" },
  { src: "/images/shared/other1.jpg", alt: "Activities at Aai Day Care" },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner
        label="We would love to hear from you"
        title="Contact us"
        image="/images/about/journey/image1.jpg"
      />

      {/* Split contact details + message form */}
      <Section tone="white" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[6vw] top-[40%] h-[16vw] w-[16vw] rounded-full bg-mist"
        />
        <div className="relative z-10 grid items-start gap-[clamp(2rem,5vw,4.5rem)] lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <p className="text-[clamp(0.95rem,1.05vw,1.08rem)] leading-relaxed text-ink/80">
              Whether you want to support our cause, volunteer, or learn more about our
              work, reach out any time. Parents are welcome to visit the centre or call us
              for a first talk.
            </p>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-violet">
                Visit us
              </p>
              <a
                href="https://maps.google.com/?q=Aai+Day+Care+Sanstha+Pen+Raigad"
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-start gap-2 font-display text-lg font-bold text-violet-dark hover:text-violet"
              >
                <span>{site.address}</span>
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sun text-xs text-violet-dark">
                  →
                </span>
              </a>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-violet">
                Call us
              </p>
              <a
                href={telLink(site.phones[0])}
                className="mt-1 inline-flex items-center gap-2 font-display text-lg font-bold text-violet-dark hover:text-violet"
              >
                <span>+91 {site.phones[0]}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sun text-xs text-violet-dark">
                  →
                </span>
              </a>
              <p className="mt-1 text-sm font-semibold text-ink/75">
                +91 {site.phones[1]} / +91 {site.phones[2]}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-violet">
                Write to us
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 inline-flex items-center gap-2 font-display text-lg font-bold text-violet-dark hover:text-violet"
              >
                <span>{site.email}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sun text-xs text-violet-dark">
                  →
                </span>
              </a>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-violet">
                Follow us
              </p>
              <div className="mt-2 flex items-center gap-2.5 max-lg:[&>a]:size-11">
                <Link
                  href={site.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-mist text-violet-dark transition hover:bg-violet hover:text-white"
                >
                  <FaFacebookF className="h-4 w-4" />
                </Link>
                <Link
                  href={site.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-mist text-violet-dark transition hover:bg-violet hover:text-white"
                >
                  <FaYoutube className="h-4 w-4" />
                </Link>
                <Link
                  href={site.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-mist text-violet-dark transition hover:bg-violet hover:text-white"
                >
                  <FaInstagram className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
      </Section>

      {/* How to find us */}
      <Section tone="mist" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 right-[6%] h-20 w-20 rounded-full bg-sun"
        />
        <h2 className="heading">How to find us</h2>

        <div className="mt-6">
          <ResponsiveEmbed
            aspectRatio="4 / 3"
            className="md:aspect-auto md:h-[420px]"
          >
            <iframe
              title="Aai Day Care location map"
              src="https://www.google.com/maps?q=Aai+Day+Care+Sanstha+Pen+Raigad&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </ResponsiveEmbed>
          <a
            href="https://maps.google.com/?q=Aai+Day+Care+Sanstha+Pen+Raigad"
            target="_blank"
            rel="noreferrer"
            className="btn mt-4 bg-sun text-sm font-bold text-violet-dark shadow-md hover:brightness-95"
          >
            Open in Google Maps
          </a>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {campusPhotos.map((p) => (
            <ScrollCard
              key={p.src}
              className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                loading="lazy"
                sizes="(min-width: 640px) 32vw, 95vw"
                className="object-cover transition duration-500 card-child:scale-105"
              />
            </ScrollCard>
          ))}
        </div>
      </Section>

      <JoinBand />
    </>
  );
}
