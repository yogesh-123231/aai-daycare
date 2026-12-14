/**
 * SectionTitle: inner-page section heading with optional intro text.
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
export default function SectionTitle({ title, text, align = "center" }) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "mx-auto max-w-4xl text-center" : "max-w-4xl text-left"}>
      <h2 className="heading">{title}</h2>
      {text && (
        <p className="mt-[clamp(0.6rem,1.1vw,0.9rem)] text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-ink/80">
          {text}
        </p>
      )}
    </div>
  );
}
