/**
 * BodyText: readable inner-page paragraph with fluid size and max-width ~46em.
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
export default function BodyText({ children, className = "" }) {
  return (
    <p
      className={`max-w-[46em] fs-18 leading-[1.85] text-ink/85 ${className}`}
    >
      {children}
    </p>
  );
}
