/**
 * ContactCard: dark-violet card with title, name/role, address, and white pill tel: buttons.
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
import { LuPhone } from "@/lib/icons";
import { telLink } from "@/lib/links";

export default function ContactCard({
  title = "Get in touch",
  name,
  role,
  address,
  phones = [],
}) {
  return (
    <div className="rounded-3xl bg-violet-dark p-[clamp(1.5rem,3vw,2.75rem)] text-white shadow-xl">
      <h3 className="font-display text-[clamp(1.35rem,2vw,1.85rem)] font-bold text-white">
        {title}
      </h3>
      {name && (
        <p className="mt-[clamp(0.5rem,1vw,0.75rem)] text-[clamp(1rem,1.1vw,1.15rem)] font-semibold text-sun">
          {name}
          {role ? <span className="font-normal text-white/80"> — {role}</span> : null}
        </p>
      )}
      {address && (
        <p className="mt-[clamp(0.4rem,0.8vw,0.65rem)] max-w-xl text-[clamp(0.9rem,1vw,1rem)] leading-relaxed text-white/85">
          {address}
        </p>
      )}
      {phones.length > 0 && (
        <div className="mt-[clamp(1.25rem,2.2vw,1.75rem)] flex flex-wrap gap-[clamp(0.6rem,1vw,0.85rem)]">
          {phones.map((phone) => (
            <a
              key={phone}
              href={telLink(phone)}
              className="btn inline-flex items-center gap-2 bg-white text-violet-dark hover:bg-mist"
            >
              <LuPhone className="h-4 w-4" aria-hidden="true" />
              <span>{phone}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
