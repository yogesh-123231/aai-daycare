/**
 * Parses YouTube links/IDs or local .mp4 paths for VideoModal.
 * Used in: src/components/ui/VideoModal.js, src/components/ui/PlayButton.js
 */
const YT_ID_RE = /^[A-Za-z0-9_-]{11}$/;

export function parseVideo(raw = "") {
  const link = raw.trim();
  if (!link) return null;

  if (/\.mp4(\?.*)?$/i.test(link)) {
    return { type: "mp4", src: link };
  }

  if (YT_ID_RE.test(link)) {
    return {
      type: "youtube",
      id: link,
      embedUrl: `https://www.youtube-nocookie.com/embed/${link}?autoplay=1&rel=0`,
    };
  }

  try {
    const url = new URL(link);
    let id = "";
    if (url.hostname.includes("youtu.be")) {
      id = url.pathname.replace(/^\//, "").split("/")[0];
    } else if (url.pathname.startsWith("/shorts/")) {
      id = url.pathname.split("/")[2] || "";
    } else if (url.pathname.startsWith("/embed/")) {
      id = url.pathname.split("/")[2] || "";
    } else {
      id = url.searchParams.get("v") || "";
    }
    if (YT_ID_RE.test(id)) {
      return {
        type: "youtube",
        id,
        embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
      };
    }
  } catch {
    return null;
  }

  return null;
}
