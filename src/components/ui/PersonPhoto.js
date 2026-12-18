/**
 * PersonPhoto: rounded-[2rem] portrait with lavender offset shape and overlapping violet name tag.
 * Used in: inner pages (e.g. src/app/about/trustee-message/page.js)
 */
import ScrollCard from "@/components/motion/ScrollCard";
import Image from "next/image";

export default function PersonPhoto({ photo, name, role }) {
  return (
    <div className="relative mx-auto w-full max-w-[clamp(16rem,28vw,24rem)] pb-[clamp(1.25rem,2vw,1.75rem)]">
      {/* Lavender offset shape behind */}
      <div
        aria-hidden="true"
        className="absolute -right-[clamp(0.6rem,1.2vw,1rem)] top-[clamp(0.6rem,1.2vw,1rem)] h-[calc(100%-clamp(1.25rem,2vw,1.75rem))] w-full rounded-[2rem] bg-mist ring-1 ring-violet/10"
      />

      {/* Portrait */}
      <ScrollCard className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[2rem] bg-mist shadow-lg">
        <Image
          src={photo}
          alt={name}
          fill
          sizes="(min-width: 768px) 28vw, 85vw"
          className="object-cover transition duration-500 card-child:scale-105"
        />
      </ScrollCard>

      {/* Overlapping violet name tag */}
      <div className="relative z-10 mx-[clamp(0.75rem,1.5vw,1.25rem)] -mt-[clamp(1.75rem,3vw,2.5rem)] rounded-2xl bg-violet px-[clamp(1rem,1.8vw,1.5rem)] py-[clamp(0.75rem,1.2vw,1rem)] text-white shadow-lg">
        <p className="font-display text-[14px] font-bold leading-snug">
          {name}
        </p>
        {role && (
          <p className="mt-[0.15vw] text-[14px] text-white/85">
            {role}
          </p>
        )}
      </div>
    </div>
  );
}
