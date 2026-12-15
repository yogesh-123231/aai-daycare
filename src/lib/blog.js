/**
 * Blog data loader & validator. Only file that reads src/data/blog.json.
 * Used in: src/app/blog/page.js, src/app/blog/[slug]/page.js
 */
import fs from "node:fs";
import path from "node:path";
import rawPosts from "@/data/blog.json";

const ALLOWED_CATEGORIES = new Set([
  "Events",
  "Activities",
  "Programmes",
  "Stories",
  "News",
]);
const ALLOWED_TYPES = new Set(["p", "h2", "quote", "image"]);
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function assertImageExists(imgPath, slug) {
  if (!imgPath || typeof imgPath !== "string" || !imgPath.startsWith("/")) {
    throw new Error(`Blog post "${slug}": invalid image path "${imgPath}".`);
  }
  const full = path.join(process.cwd(), "public", imgPath.replace(/^\//, ""));
  if (!fs.existsSync(full)) {
    throw new Error(
      `Blog post "${slug}": image file not found at public${imgPath}.`
    );
  }
}

function computeReadMinutes(content) {
  const words = content
    .map((b) => b.text || "")
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

function validateAndNormalize(list) {
  if (!Array.isArray(list)) {
    throw new Error("src/data/blog.json must contain a JSON array.");
  }
  const seenSlugs = new Set();
  const today = new Date().toISOString().slice(0, 10);
  const valid = [];

  for (const post of list) {
    const slug = post?.slug || "(missing slug)";
    if (!post.slug || !SLUG_RE.test(post.slug)) {
      throw new Error(
        `Blog post "${slug}": slug must be lowercase letters, digits, and hyphens.`
      );
    }
    if (seenSlugs.has(post.slug)) {
      throw new Error(`Blog post "${post.slug}": duplicate slug.`);
    }
    seenSlugs.add(post.slug);

    for (const field of ["title", "category", "date", "excerpt", "cover", "content"]) {
      if (!post[field]) {
        throw new Error(`Blog post "${post.slug}": missing required field "${field}".`);
      }
    }

    if (!ALLOWED_CATEGORIES.has(post.category)) {
      throw new Error(
        `Blog post "${post.slug}": invalid category "${post.category}".`
      );
    }

    const parsedDate = Date.parse(post.date);
    if (Number.isNaN(parsedDate)) {
      throw new Error(`Blog post "${post.slug}": invalid date "${post.date}".`);
    }

    if (!Array.isArray(post.content)) {
      throw new Error(`Blog post "${post.slug}": content must be an array.`);
    }

    assertImageExists(post.cover, post.slug);
    for (const block of post.content) {
      if (!ALLOWED_TYPES.has(block.type)) {
        throw new Error(
          `Blog post "${post.slug}": invalid content block type "${block.type}".`
        );
      }
      if (block.type === "image") {
        assertImageExists(block.src, post.slug);
      }
    }

    if (post.published === false) continue;
    if (post.date > today) continue;

    valid.push({
      ...post,
      readMinutes: post.readMinutes || computeReadMinutes(post.content),
    });
  }

  return valid.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export async function getPosts() {
  return validateAndNormalize(rawPosts);
}

export async function getPost(slug) {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug) || null;
}

export async function getAdjacentPosts(slug) {
  const posts = await getPosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  if (idx === -1) return { previous: null, next: null };
  return {
    previous: posts[idx + 1] || null, // older
    next: posts[idx - 1] || null, // newer
  };
}

export async function getCategories() {
  const posts = await getPosts();
  const present = new Set(posts.map((p) => p.category));
  return [...ALLOWED_CATEGORIES].filter((c) => present.has(c));
}
