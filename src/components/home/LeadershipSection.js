/**
 * LeadershipSection: "Join us in making a difference" CTA + "Meet our leadership" + contact bar.
 * Placed before the footer in: src/app/page.js
 */
import Image from "next/image";
import Link from "next/link";
import { LuPhone } from "@/lib/icons";
import { images } from "@/data/home";
import { site } from "@/data/site";
import { telLink } from "@/lib/links";

const leaders = [
  {
    name: "Premlata Rupesh Patil",
    role: "President and Principal",
    image: "/media/2021/05/Premlata-Rupesh-Patil.-principle.jpg",
    featured: false,
  },
  {
    name: "Swati Mahendra Mohite",
    role: "Founder and Working Chairman",
    image: "/media/2026/01/swati-e1769056610346.webp",
    featured: true,
  },
  {
    name: "Vidya Deepak Kharade",
    role: "Vocational In-charge",
    image: "/media/2026/01/vidya-e1769057022538.webp",
    featured: false,
  },
];

export default function LeadershipSection() {
  return (
    <div>
      {/* Top purple CTA banner */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            "linear-gradient(135deg, var(--color-violet-dark) 0%, var(--color-violet) 70%, #962594 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[6vw] -left-[4vw] h-[18vw] w-[18vw] rounded-full bg-white/10"
        />

        <div className="mx-auto grid w-full items-center gap-[clamp(2rem,4vw,4rem)] px-[clamp(1.25rem,5vw,4.5rem)] pt-[clamp(3rem,6vw,5rem)] pb-[clamp(4.5rem,8vw,7rem)] md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-[clamp(0.85rem,1.3vw,1.2rem)] py-[clamp(0.3rem,0.5vw,0.45rem)] text-[clamp(0.72rem,0.85vw,0.88rem)] font-medium text-white/95">
              Together we can build brighter futures
            </span>
            <h2 className="mt-[clamp(0.9rem,1.8vw,1.4rem)] font-display text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.1] text-white">
              Join us in making{" "}
              <span className="text-sun">a difference</span>
            </h2>
            <p className="mt-[clamp(0.75rem,1.5vw,1.15rem)] max-w-md text-[clamp(0.95rem,1vw,1.05rem)] leading-relaxed text-white/85">
              Your support pays for teachers, therapy, meals and training for
              children with intellectual disabilities.
            </p>
            <div className="mt-[clamp(1.25rem,2.5vw,2rem)] flex flex-wrap gap-[clamp(0.65rem,1vw,0.9rem)]">
              <Link
                href="/support/donate"
                className="btn bg-sun text-violet-dark hover:brightness-95"
              >
                Donate now
              </Link>
              <Link
                href="/support"
                className="btn border border-white/60 text-white hover:bg-white/10"
              >
                Volunteer
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-t-full rounded-b-[clamp(1.25rem,2vw,1.75rem)] border-[clamp(0.3rem,0.45vw,0.5rem)] border-white bg-white/20 shadow-2xl">
            <Image
              src={images.hero}
              alt="Group photo: children and teachers"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
            <span className="absolute bottom-[clamp(0.5rem,1vw,0.85rem)] left-[clamp(0.75rem,1.4vw,1.15rem)] rounded-full bg-white/90 px-[clamp(0.65rem,1vw,0.9rem)] py-[0.2vw] text-[clamp(0.7rem,0.8vw,0.8rem)] font-semibold text-violet-dark">
              Group photo: children and teachers
            </span>
          </div>
        </div>

        {/* Wavy bottom edge into bg-mist */}
        <div className="pointer-events-none absolute -bottom-px left-0 right-0 leading-none">
          <svg
            viewBox="0 0 1440 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-[clamp(2rem,4.5vw,4rem)] w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0 36C300 0 600 0 900 36C1140 64 1320 64 1440 36V80H0V36Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* Meet our leadership */}
      <section className="relative overflow-hidden bg-white section">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[6vw] top-[18%] h-[18vw] w-[18vw] rounded-full bg-sun/25"
        />

        <div className="wrap relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[clamp(0.72rem,0.85vw,0.85rem)] font-bold uppercase tracking-widest text-violet">
              The people behind Aai
            </p>
            <h2 className="heading mt-[clamp(0.4rem,0.8vw,0.65rem)] text-[clamp(1.85rem,3vw,2.75rem)]">
              Meet our leadership
            </h2>
            <p className="mt-[clamp(0.6rem,1.1vw,0.9rem)] text-[clamp(0.95rem,1vw,1.05rem)] leading-relaxed text-ink/80">
              The founder, principal and teachers who give every child a place to
              learn and grow.
            </p>
          </div>

          <div className="mt-[clamp(2.25rem,4.5vw,3.75rem)] grid items-center gap-[clamp(2rem,3.5vw,3rem)] md:grid-cols-3">
            {leaders.map((leader) => (
              <div key={leader.name} className="text-center">
                <div
                  className={`relative mx-auto overflow-hidden rounded-full border-[clamp(0.3rem,0.45vw,0.5rem)] border-sun bg-violet/15 shadow-lg ${
                    leader.featured
                      ? "h-[clamp(12rem,18vw,16.5rem)] w-[clamp(12rem,18vw,16.5rem)]"
                      : "h-[clamp(10rem,14.5vw,13.5rem)] w-[clamp(10rem,14.5vw,13.5rem)]"
                  }`}
                >
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    sizes="(min-width: 768px) 22vw, 60vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-[clamp(0.9rem,1.5vw,1.25rem)] font-display text-[clamp(1.05rem,1.3vw,1.28rem)] font-bold text-violet-dark">
                  {leader.name}
                </h3>
                <span className="mt-[clamp(0.3rem,0.5vw,0.45rem)] inline-block rounded-full bg-white px-[clamp(0.85rem,1.2vw,1.1rem)] py-[clamp(0.2rem,0.35vw,0.3rem)] text-[clamp(0.75rem,0.85vw,0.85rem)] font-medium text-ink/75 shadow-xs">
                  {leader.role}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom contact & volunteer bar */}
          <div className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-col gap-[clamp(1rem,2vw,1.5rem)] rounded-[clamp(1.25rem,2vw,2rem)] bg-violet-dark px-[clamp(1.5rem,3vw,2.75rem)] py-[clamp(1.25rem,2vw,1.75rem)] text-white shadow-xl lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-display text-[clamp(1.05rem,1.3vw,1.25rem)] font-bold">
                Have any question?
              </p>
              <p className="text-[clamp(0.8rem,0.9vw,0.9rem)] text-white/75">
                Call us, we are happy to help
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-[clamp(1rem,2vw,1.75rem)] text-[clamp(0.9rem,1vw,1rem)] font-bold">
              {site.phones.map((phone) => (
                <a
                  key={phone}
                  href={telLink(phone)}
                  className="inline-flex items-center gap-[0.4vw] text-white transition hover:text-sun"
                >
                  <LuPhone className="h-4 w-4 text-sun" aria-hidden="true" />
                  <span>{phone}</span>
                </a>
              ))}
            </div>

            <Link
              href="/support"
              className="btn shrink-0 bg-sun text-violet-dark hover:brightness-95"
            >
              ♥ Become a volunteer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
