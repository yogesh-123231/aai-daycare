/**
 * PhotoPlaceholder: renders a Next.js Image when `src` is provided,
 * or a violet-to-blue gradient block with a light icon when `src` is null.
 * Used in: Journey, Goals, Facilities, and Admission pages.
 */
import Image from "next/image";

export default function PhotoPlaceholder({
  src,
  alt,
  icon: Icon,
  sizes = "(min-width: 768px) 45vw, 95vw",
  className = "object-cover transition duration-500 group-hover:scale-105",
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        loading="lazy"
        sizes={sizes}
        className={className}
      />
    );
  }

  return (
    <div
      aria-label={alt}
      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet to-blue text-white/35"
    >
      {Icon && <Icon className="h-16 w-16" aria-hidden="true" />}
    </div>
  );
}
