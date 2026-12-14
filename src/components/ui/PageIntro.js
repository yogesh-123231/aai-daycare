/**
 * Paragraphs and point cards at the top of an inner page.
 * Used in: inner page.js files
 * Text lives in: src/data/pages.js
 */

export default function PageIntro({ paras = [], items = [] }) {
  if (!paras.length && !items.length) return null;
  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      {paras.map((p) => (
        <p key={p} className="mx-auto mb-4 max-w-[46em] text-lg leading-relaxed">{p}</p>
      ))}
      {items.length > 0 && (
        <ul className="mt-8 grid gap-[clamp(0.75rem,1.6vw,1.5rem)] sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([title, text]) => (
            <li key={title} className="rounded-2xl border border-violet/15 bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-violet">{title}</h2>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
