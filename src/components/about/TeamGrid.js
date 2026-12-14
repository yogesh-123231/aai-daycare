/**
 * Leadership cards (photo or initials, name, role).
 * Used in: src/app/about/team/page.js
 */

import Image from "next/image";

export default function TeamGrid({ people }) {
  return (
    <section className="wrap py-[clamp(2rem,6svh,5rem)]">
      <ul className="grid gap-[clamp(1rem,2vw,2rem)] sm:grid-cols-2 lg:grid-cols-3">
        {people.map(({ name, role, photo }) => (
          <li key={name} className="rounded-2xl border border-violet/15 bg-white p-6 text-center shadow-sm">
            <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full bg-mist">
              {photo ? (
                <Image src={photo} alt={name} fill sizes="160px" className="object-cover object-top" />
              ) : (
                <span className="flex h-full items-center justify-center font-heading text-5xl font-bold text-violet">
                  {name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </span>
              )}
            </div>
            <h2 className="mt-4 font-heading text-xl font-bold text-violet">{name}</h2>
            <p className="mt-1">{role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
