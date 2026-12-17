/**
 * Parses YouTube links/IDs or local .mp4 paths for VideoModal.
 * Used in: src/components/ui/VideoModal.js, src/components/ui/PlayButton.js
 */
import { extractYouTubeId } from "@/lib/youtube";

export function parseVideo(raw = "") {
  const link = raw.trim();
  if (!link) return null;

  if (/\.mp4(\?.*)?$/i.test(link)) {
    return { type: "mp4", src: link };
  }

  const id = extractYouTubeId(link);
  if (id) {
    return { type: "youtube", id };
  }

  return null;
}
