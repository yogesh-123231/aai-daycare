/**
 * TrainingCardGrid: class cards with curved photo that shrinks on hover/focus
 * to reveal the class description (no "Learn more" or arrow, not clickable).
 * On touch devices and small screens, description is always visible.
 * Used in: src/app/programmes/training/page.js
 */
import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";

export default function TrainingCardGrid({ items = [] }) {
  return (
    <ul className="grid gap-[clamp(1.25rem,2vw,1.75rem)] sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.number}>
          <ScrollCard
            as="article"
            tabIndex={0}
            className="training-card flex h-full min-h-[440px] flex-col overflow-hidden rounded-[30px] bg-white shadow-[0_16px_44px_rgba(123,30,122,0.15)] transition duration-300 card-hover:-translate-y-1 card-hover:shadow-[0_22px_50px_rgba(123,30,122,0.25)]"
          >
            {/* Photo filling top */}
            <div className="training-media relative h-[230px] shrink-0 overflow-hidden rounded-br-[88px] bg-gradient-to-br from-violet to-blue">
              {item.photo && (
                <Image
                  src={item.photo}
                  alt={item.title}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
                  className="object-cover transition duration-500 card-child:scale-105"
                />
              )}
              <span className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue to-violet font-display text-[14px] font-bold text-white shadow-md">
                {item.number}
              </span>
            </div>

            {/* Bottom white panel */}
            <div className="flex min-h-[124px] flex-col items-start bg-white px-6 pt-[14px] pb-5">
              <span className="info-pill bg-sun font-bold text-violet-dark">
                {item.tag}
              </span>
              <h3 className="mt-2 font-display text-[22px] font-bold leading-tight text-[#3E0F40] transition-colors card-child:text-violet">
                {item.title}
              </h3>
              <div className="training-description">
                <p className="min-h-0 overflow-hidden text-[16.5px] leading-relaxed text-ink/80">
                  <span className="block pt-2">
                    Our {item.title} programme builds confidence, daily independence and
                    practical skills at each child&rsquo;s own pace.
                  </span>
                </p>
              </div>
            </div>
          </ScrollCard>
        </li>
      ))}
    </ul>
  );
}
