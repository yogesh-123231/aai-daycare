/**
 * List of testimonial quotes.
 * Used in: src/app/about/testimonials/page.js
 */

export default function QuoteList({ quotes }) {
  if (!quotes.length) return <p className="wrap py-16 text-center">Testimonials will be added soon.</p>;
  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      <ul className="grid gap-[clamp(1rem,2vw,2rem)] md:grid-cols-2">
        {quotes.map((q) => (
          <li key={q} className="rounded-2xl border border-violet/15 bg-mist p-6">
            <blockquote className="text-lg leading-relaxed">{q}</blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}
