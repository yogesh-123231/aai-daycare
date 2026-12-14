/**
 * Story: section 3 of the Home page.
 * Used in: src/app/page.js
 * Content: src/data/home.js
 */
import Image from "next/image";
import Link from "next/link";
import PlayButton from "@/components/ui/PlayButton";
import Reveal from "@/components/motion/Reveal";
import { images } from "@/data/home";

export default function Story() {
  return (
    <section className="bg-mist section">
      <div className="wrap grid items-center gap-[clamp(2rem,5vw,4.5rem)] md:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[clamp(18rem,32vw,28rem)]">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-bl-[clamp(1.25rem,2vw,2rem)] rounded-br-[clamp(1.25rem,2vw,2rem)] rounded-tl-[clamp(1.25rem,2vw,2rem)] rounded-tr-[clamp(5rem,12vw,10rem)] bg-violet/15 shadow-md">
              <Image
                src={images.founder}
                alt="Swati Mahendra Mohite, founder"
                fill
                sizes="(min-width: 768px) 35vw, 90vw"
                className="object-cover"
              />
              <span className="absolute bottom-[clamp(0.75rem,1.5vw,1.25rem)] left-[clamp(0.75rem,1.5vw,1.25rem)] rounded-full bg-white/90 px-[clamp(0.75rem,1.2vw,1rem)] py-[clamp(0.25rem,0.4vw,0.35rem)] text-[clamp(0.75rem,0.85vw,0.85rem)] font-semibold text-violet-dark shadow-sm backdrop-blur-xs">
                Swati Mohite with award
              </span>
            </div>

            <PlayButton
              videoKey="home-story"
              ariaLabel="Watch our story"
              className="absolute -bottom-[clamp(0.75rem,1.5vw,1.25rem)] -right-[clamp(0.5rem,1.2vw,1rem)] flex h-[clamp(3.25rem,4.5vw,4.25rem)] w-[clamp(3.25rem,4.5vw,4.25rem)] items-center justify-center rounded-full bg-sun text-violet-dark shadow-lg transition hover:scale-105"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="ml-0.5 h-[clamp(1.25rem,1.8vw,1.6rem)] w-[clamp(1.25rem,1.8vw,1.6rem)]"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </PlayButton>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-[clamp(0.75rem,0.9vw,0.9rem)] font-bold uppercase tracking-widest text-violet">
            Our story
          </p>
          <h2 className="heading mt-[clamp(0.5rem,1vw,0.75rem)] text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15]">
            It began with one mother and her daughter
          </h2>
          <p className="mt-[clamp(1rem,2vw,1.5rem)] max-w-xl text-[clamp(0.95rem,1vw,1.0625rem)] leading-relaxed text-ink/85">
            When Swati Mohite&rsquo;s daughter Chaitali was diagnosed with cerebral palsy in
            1993, she studied special education and began caring for other children too.
          </p>
          <p className="mt-[clamp(0.75rem,1.4vw,1rem)] max-w-xl text-[clamp(0.95rem,1vw,1.0625rem)] leading-relaxed text-ink/85">
            In 2010 the trust was formed. Today it offers schooling, therapy, a hostel
            and work training.
          </p>
          <Link
            href="/about"
            className="btn-primary mt-[clamp(1.5rem,2.5vw,2rem)]"
          >
            Read our story
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
