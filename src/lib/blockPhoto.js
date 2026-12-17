/**
 * Looks up a card's photo from src/data/blocks.js by route and title
 * (ignoring case, spaces, and optional "Class N:" prefix).
 */
import { blocks } from "@/data/blocks";

function normalize(str = "") {
  return str
    .toLowerCase()
    .replace(/^class\s*\d+\s*:\s*/i, "")
    .replace(/[^a-z0-9]/g, "");
}

export function findBlockPhoto(route, title) {
  const list = blocks[route] || [];
  const target = normalize(title);
  if (!target) return null;
  const match = list.find((b) => normalize(b.title) === target);
  return match?.img || null;
}
