/**
 * Title banner at the top of an inner page.
 * Used in: inner page.js files
 */

export default function PageHeader({ title, sub }) {
  return (
    <header className="bg-mist py-[clamp(2.5rem,8svh,6rem)] text-center">
      <div className="wrap">
        <h1 className="heading">{title}</h1>
        {sub && <p className="mx-auto mt-4 max-w-[40em] text-lg">{sub}</p>}
      </div>
    </header>
  );
}
