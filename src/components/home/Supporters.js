/**
 * Supporters: section 8 of the Home page.
 * Used in: src/app/page.js
 * Content: src/data/home.js
 */
import Image from "next/image";
import { supporters } from "@/data/home";

export default function Supporters() {
  return (
    <section className="border-y border-violet/10 py-12">
      <div className="wrap">
        <h2 className="text-center text-2xl font-bold text-violet-dark">Our supporters</h2>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-10">
          {supporters.map((s) => (
            <li key={s.name}>
              <Image src={s.image} alt={s.name} width={140} height={70} className="h-16 w-32 object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
