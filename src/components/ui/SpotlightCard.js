/**
 * SpotlightCard: reusable server-component card with watermark number, yellow bottom bar,
 * and violet gradient hover/focus-visible state (tabIndex={0} enables keyboard focus).
 * Used in: About Us, Trustee Message, Our Goals, Our Journey, Admission, Volunteer.
 */
import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";

export default function SpotlightCard({
  icon: Icon,
  title,
  text,
  number,
  media,
}) {
  return (
    <ScrollCard
      as="article"
      tabIndex={0}
      className="group relative h-full overflow-hidden rounded-[28px] border border-[#E8DCEF] bg-white p-[28px] shadow-[0_12px_34px_rgba(123,30,122,0.10)] outline-none transition-all duration-[450ms] ease-[cubic-bezier(.4,0,.2,1)] card-hover:border-transparent card-hover:bg-[linear-gradient(150deg,#5a1359,#7B1E7A)] card-hover:shadow-[0_26px_50px_rgba(123,30,122,0.35)] focus-visible:border-transparent focus-visible:bg-[linear-gradient(150deg,#5a1359,#7B1E7A)] focus-visible:shadow-[0_26px_50px_rgba(123,30,122,0.35)] motion-reduce:transform-none motion-reduce:transition-none sm:px-[36px] sm:pb-[44px] sm:pt-[36px] card-hover:-translate-y-[10px] sm:focus-visible:-translate-y-[10px]"
    >
      {/* Watermark number */}
      {number !== undefined && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[26px] top-[10px] select-none font-display text-[84px] font-extrabold leading-none text-transparent [-webkit-text-stroke:2px_#E8DCEF] transition-colors duration-[450ms] card-child:[-webkit-text-stroke:2px_rgba(255,255,255,0.28)] group-focus-visible:[-webkit-text-stroke:2px_rgba(255,255,255,0.28)] sm:text-[118px]"
        >
          {number}
        </span>
      )}

      {/* Icon chip or media */}
      {media ? (
        <div className="relative z-10 mb-[24px] h-[58px] w-[58px] overflow-hidden rounded-full border-2 border-white shadow-sm">
          <Image src={media} alt={title || ""} fill sizes="58px" className="object-cover" />
        </div>
      ) : (
        Icon && (
          <div className="relative z-10 mb-[24px] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#4A2C9A,#1565C0)] text-white transition-transform duration-[450ms] card-child:-rotate-8 card-child:scale-106 card-child:bg-[#F9EE00] card-child:bg-none card-child:text-[#3E0F40] group-focus-visible:-rotate-8 group-focus-visible:scale-106 group-focus-visible:bg-[#F9EE00] group-focus-visible:bg-none group-focus-visible:text-[#3E0F40] motion-reduce:transform-none">
            <Icon className="h-[26px] w-[26px]" aria-hidden="true" />
          </div>
        )
      )}

      {/* Title */}
      {title && (
        <h3 className="relative z-10 mb-[10px] font-display text-[22px] font-semibold leading-snug text-[#3E0F40] transition-colors duration-300 card-child:text-white group-focus-visible:text-white">
          {title}
        </h3>
      )}

      {/* Text */}
      <p
        className={`relative z-10 text-[16.5px] leading-[1.65] text-[#4b3d52] transition-colors duration-300 card-child:text-[#f1e3f2] group-focus-visible:text-[#f1e3f2] ${
          !title ? "font-display font-semibold" : ""
        }`}
      >
        {text}
      </p>

      {/* Bottom yellow bar */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[36px] h-[6px] w-0 rounded-t-[6px] bg-[#F9EE00] transition-[width] duration-500 card-child:w-[130px] group-focus-visible:w-[130px] motion-reduce:transition-none"
      />
    </ScrollCard>
  );
}
