/**
 * SpotlightCard: reusable server-component card with watermark number, yellow bottom bar,
 * and violet gradient hover/focus-within state (tabIndex={0} enables tap on touch devices).
 * Used in: About Us, Trustee Message, Our Goals, Our Journey, Admission, Volunteer.
 */
import Image from "next/image";

export default function SpotlightCard({
  icon: Icon,
  title,
  text,
  number,
  media,
}) {
  return (
    <article
      tabIndex={0}
      className="group relative h-full overflow-hidden rounded-[28px] border border-[#E8DCEF] bg-white p-[28px] shadow-[0_12px_34px_rgba(123,30,122,0.10)] outline-none transition-all duration-[450ms] ease-[cubic-bezier(.4,0,.2,1)] hover:border-transparent hover:bg-[linear-gradient(150deg,#5a1359,#7B1E7A)] hover:shadow-[0_26px_50px_rgba(123,30,122,0.35)] focus-within:border-transparent focus-within:bg-[linear-gradient(150deg,#5a1359,#7B1E7A)] focus-within:shadow-[0_26px_50px_rgba(123,30,122,0.35)] motion-reduce:transform-none motion-reduce:transition-none sm:px-[36px] sm:pb-[44px] sm:pt-[36px] sm:hover:-translate-y-[10px] sm:focus-within:-translate-y-[10px]"
    >
      {/* Watermark number */}
      {number !== undefined && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[26px] top-[10px] select-none font-display text-[84px] font-extrabold leading-none text-transparent [-webkit-text-stroke:2px_#E8DCEF] transition-colors duration-[450ms] group-hover:[-webkit-text-stroke:2px_rgba(255,255,255,0.28)] group-focus-within:[-webkit-text-stroke:2px_rgba(255,255,255,0.28)] sm:text-[118px]"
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
          <div className="relative z-10 mb-[24px] flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#4A2C9A,#1565C0)] text-white transition-transform duration-[450ms] group-hover:-rotate-8 group-hover:scale-106 group-hover:bg-[#F9EE00] group-hover:bg-none group-hover:text-[#3E0F40] group-focus-within:-rotate-8 group-focus-within:scale-106 group-focus-within:bg-[#F9EE00] group-focus-within:bg-none group-focus-within:text-[#3E0F40] motion-reduce:transform-none">
            <Icon className="h-[26px] w-[26px]" aria-hidden="true" />
          </div>
        )
      )}

      {/* Title */}
      {title && (
        <h3 className="relative z-10 mb-[10px] font-display text-[22px] font-semibold leading-snug text-[#3E0F40] transition-colors duration-300 group-hover:text-white group-focus-within:text-white">
          {title}
        </h3>
      )}

      {/* Text */}
      <p
        className={`relative z-10 text-[16.5px] leading-[1.65] text-[#4b3d52] transition-colors duration-300 group-hover:text-[#f1e3f2] group-focus-within:text-[#f1e3f2] ${
          !title ? "font-display font-semibold" : ""
        }`}
      >
        {text}
      </p>

      {/* Bottom yellow bar */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[36px] h-[6px] w-0 rounded-t-[6px] bg-[#F9EE00] transition-[width] duration-500 group-hover:w-[130px] group-focus-within:w-[130px] motion-reduce:transition-none"
      />
    </article>
  );
}
