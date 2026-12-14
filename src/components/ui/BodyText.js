/**
 * BodyText: readable inner-page paragraph with fluid size and max-width ~46em.
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
export default function BodyText({ children, className = "" }) {
  return (
    <p
      className={`max-w-[46em] text-[clamp(0.98rem,1.05vw,1.125rem)] leading-[1.85] text-ink/85 ${className}`}
    >
      {children}
    </p>
  );
}
