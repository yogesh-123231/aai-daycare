import { Children, cloneElement } from "react";

export default function ResponsiveEmbed({
  children,
  aspectRatio = "16 / 9",
  className = "",
}) {
  const child = Children.only(children);

  return (
    <div
      style={{ "--embed-aspect-ratio": aspectRatio }}
      className={`relative aspect-[var(--embed-aspect-ratio)] w-full overflow-hidden rounded-2xl bg-black ${className}`}
    >
      {cloneElement(child, {
        className: `absolute inset-0 h-full w-full border-0 ${child.props.className || ""}`,
      })}
    </div>
  );
}
