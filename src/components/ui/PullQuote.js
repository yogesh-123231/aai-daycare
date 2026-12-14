/**
 * PullQuote: large quote with a yellow left bar in Baloo 2.
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
export default function PullQuote({ children, className = "" }) {
  return (
    <blockquote
      className={`border-l-4 border-sun pl-[clamp(1rem,2vw,1.75rem)] font-display text-[clamp(1.25rem,2vw,1.75rem)] font-bold leading-snug text-violet-dark ${className}`}
    >
      {children}
    </blockquote>
  );
}
