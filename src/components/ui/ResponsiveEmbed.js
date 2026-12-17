/**
 * ResponsiveEmbed: a box that keeps a fixed aspect ratio and makes its single child
 * (iframe, video or button) fill the whole box on every screen size.
 * Used in: YouTubePlayer.js, VideoModal.js, VideoGrid.js
 *
 * The height comes from padding-top (not the CSS aspect-ratio property) so old
 * phone browsers and in-app web views size it correctly too. A player that is not
 * given an explicit full-size box is what made videos sit in the top-left corner.
 */
import { Children, cloneElement } from "react";

// "16 / 9" -> 56.25 (percent of the width)
function ratioToPercent(aspectRatio) {
  const [w, h] = String(aspectRatio)
    .split("/")
    .map((n) => parseFloat(n));
  return w > 0 && h > 0 ? (h / w) * 100 : 56.25;
}

export default function ResponsiveEmbed({
  children,
  aspectRatio = "16 / 9",
  className = "",
}) {
  const child = Children.only(children);

  return (
    <div
      style={{ paddingTop: `${ratioToPercent(aspectRatio)}%` }}
      className={`relative block w-full max-w-full overflow-hidden rounded-2xl bg-black ${className}`}
    >
      {cloneElement(child, {
        className: `absolute inset-0 block h-full w-full max-w-none border-0 ${child.props.className || ""}`,
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          ...child.props.style,
        },
      })}
    </div>
  );
}
