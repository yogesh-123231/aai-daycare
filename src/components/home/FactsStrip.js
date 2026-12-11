/**
 * FactsStrip: impact metrics timeline below the Hero.
 * Used in: src/app/page.js
 */
import Reveal from "@/components/motion/Reveal";

const stats = [
  { value: "150+", label: "Children Supported" },
  { value: "100+", label: "Sessions Conducted" },
  { value: "98%", label: "Parent Satisfaction Rate" },
  { value: "121+", label: "Events and Activities Hosted" },
];

export default function FactsStrip() {
  return (
    <section className="relative overflow-hidden bg-violet text-white">
      {/* Zig-zag top border */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[0.65rem] w-full bg-violet-dark"
        style={{
          maskImage:
            "linear-gradient(135deg, transparent 50%, black 50%), linear-gradient(225deg, transparent 50%, black 50%)",
          WebkitMaskImage:
            "linear-gradient(135deg, transparent 50%, black 50%), linear-gradient(225deg, transparent 50%, black 50%)",
          maskSize: "1.1rem 0.65rem",
          WebkitMaskSize: "1.1rem 0.65rem",
          maskRepeat: "repeat-x",
          WebkitMaskRepeat: "repeat-x",
        }}
      />
      <div className="wrap pt-[clamp(3rem,6vw,5rem)] pb-[clamp(5rem,9vw,7.5rem)] text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.5rem)] font-extrabold leading-tight text-white">
            Measuring Smiles, Growth, and Success Together
          </h2>
          <p className="mt-[clamp(0.4rem,0.8vw,0.65rem)] text-[clamp(0.7rem,0.82vw,0.85rem)] font-bold uppercase tracking-widest text-white/85">
            Small steps, big achievements every day.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-[clamp(2rem,4.5vw,3.5rem)] max-w-4xl">
          {/* Connecting horizontal line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-[clamp(2.4rem,3.6vw,3.1rem)] hidden h-px bg-white/35 md:block"
          />

          <ul className="grid grid-cols-2 gap-[clamp(1.5rem,3vw,2.5rem)] md:grid-cols-4">
            {stats.map((s, i) => (
              <li key={s.label}>
                <Reveal delay={i * 0.08} className="flex flex-col items-center">
                  <p className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-extrabold leading-none text-white">
                    {s.value}
                  </p>
                  <span
                    aria-hidden="true"
                    className="relative z-10 my-[clamp(0.65rem,1.2vw,1rem)] flex h-[clamp(0.9rem,1.2vw,1.1rem)] w-[clamp(0.9rem,1.2vw,1.1rem)] items-center justify-center rounded-full bg-white shadow-sm"
                  >
                    <span className="h-[45%] w-[45%] rounded-full bg-violet" />
                  </span>
                  <p className="text-[clamp(0.82rem,0.92vw,0.95rem)] text-white/90">
                    {s.label}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Wavy bottom edge into bg-mist */}
      <div className="pointer-events-none absolute -bottom-px left-0 right-0 leading-none">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[clamp(2.5rem,5.5vw,5rem)] w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 45C240 0 480 0 720 45C960 90 1200 90 1440 45V90H0V45Z"
            fill="var(--color-mist)"
          />
        </svg>
      </div>
    </section>
  );
}
