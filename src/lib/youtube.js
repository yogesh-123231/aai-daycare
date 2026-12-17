const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
  "youtu.be",
  "www.youtu.be",
]);

export function extractYouTubeId(value = "") {
  const input = value.trim();
  if (YOUTUBE_ID_RE.test(input)) return input;

  try {
    const url = new URL(input);
    if (!YOUTUBE_HOSTS.has(url.hostname.toLowerCase())) return null;

    let id = "";
    if (url.hostname.toLowerCase().endsWith("youtu.be")) {
      id = url.pathname.split("/").filter(Boolean)[0] || "";
    } else if (url.pathname === "/watch") {
      id = url.searchParams.get("v") || "";
    } else if (/^\/(?:embed|shorts)\/[^/]+/.test(url.pathname)) {
      id = url.pathname.split("/")[2] || "";
    }

    return YOUTUBE_ID_RE.test(id) ? id : null;
  } catch {
    return null;
  }
}
