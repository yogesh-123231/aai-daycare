/**
 * Section: consistent inner-page section wrapper with tone and fluid vertical padding.
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
const tones = {
  white: "bg-white text-ink",
  mist: "bg-mist text-ink",
  violet: "bg-violet text-white",
};

export default function Section({ tone = "white", children, className = "" }) {
  return (
    <section className={`${tones[tone] || tones.white} py-[clamp(3rem,6.5vw,5.5rem)] ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}
