/**
 * TrainingCardGrid: 440px class cards with curved photo that shrinks on hover/focus
 * to reveal the class description (no "Learn more" or arrow, not clickable).
 * On mobile (<640px), description is always visible.
 * Used in: src/app/programmes/training/page.js
 */
import Image from "next/image";

export default function TrainingCardGrid({ items = [] }) {
  return (
    <ul className="grid gap-[clamp(1.25rem,2vw,1.75rem)] sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.number}>
          <article
            tabIndex={0}
            className="group relative h-[440px] overflow-hidden rounded-[30px] bg-white shadow-[0_16px_44px_rgba(123,30,122,0.15)] outline-none transition duration-300 sm:hover:-translate-y-1 sm:hover:shadow-[0_22px_50px_rgba(123,30,122,0.25)]"
          >
            {/* Photo filling top */}
            <div className="absolute inset-x-0 bottom-[210px] top-0 overflow-hidden rounded-br-[88px] bg-gradient-to-br from-violet to-blue transition-[bottom] duration-500 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none sm:bottom-[118px] sm:group-hover:bottom-[210px] sm:group-focus-within:bottom-[210px]">
              {item.photo && (
                <Image
                  src={item.photo}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              )}
              <span className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue to-violet font-display text-[14px] font-bold text-white shadow-md">
                {item.number}
              </span>
            </div>

            {/* Bottom white panel */}
            <div className="absolute inset-x-0 bottom-0 flex h-[210px] flex-col justify-center bg-white px-6 py-5 transition-[height] duration-500 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none sm:h-[118px] sm:group-hover:h-[210px] sm:group-focus-within:h-[210px]">
              <span className="w-fit rounded-full bg-sun px-3 py-0.5 text-[14px] font-bold text-violet-dark">
                {item.tag}
              </span>
              <h3 className="mt-2 font-display text-[25px] font-bold leading-tight text-[#3E0F40] transition-colors group-hover:text-violet">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80 transition-opacity duration-400 delay-100 motion-reduce:transition-none sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                Our {item.title} programme builds confidence, daily independence and
                practical skills at each child&rsquo;s own pace.
              </p>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
