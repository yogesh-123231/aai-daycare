/**
 * BlogPost: single blog article view with cover image, content blocks, share row, and PostNav.
 * Used in: src/app/blog/[slug]/page.js
 */
"use client";

import { useState } from "react";
import Image from "next/image";
import { FaWhatsapp, FaFacebookF, FaLink } from "react-icons/fa6";
import PageBanner from "@/components/ui/PageBanner";
import PostNav from "@/components/blog/PostNav";

export default function BlogPost({ post, previous, next }) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined" ? window.location.href : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  // Group consecutive image blocks so two consecutive images sit side-by-side on desktop
  const grouped = [];
  for (let i = 0; i < post.content.length; i++) {
    const cur = post.content[i];
    const nxt = post.content[i + 1];
    if (cur.type === "image" && nxt?.type === "image") {
      grouped.push({ type: "image-pair", items: [cur, nxt] });
      i++;
    } else {
      grouped.push(cur);
    }
  }

  return (
    <article className="bg-white">
      <PageBanner
        label={`Blog · ${post.category}`}
        title={post.title}
        image={post.cover}
      />

      <div className="wrap relative z-10 -mt-[clamp(2rem,4vw,3.5rem)] max-w-[860px] pb-[clamp(3rem,6vw,5rem)]">
        {/* Cover image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border-4 border-white bg-mist shadow-xl">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            loading="eager"
            sizes="(min-width: 900px) 860px, 95vw"
            className="object-cover"
          />
        </div>

        {/* Meta row */}
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-ink/70">
          <span className="rounded-full bg-sun px-3.5 py-1 text-[14px] font-bold text-violet-dark">
            {post.category}
          </span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readMinutes} min read</span>
        </div>

        {/* Content blocks */}
        <div className="mt-8 space-y-6">
          {grouped.map((block, idx) => {
            if (block.type === "p") {
              return (
                <p key={idx} className="text-lg leading-[1.85] text-ink/85">
                  {block.text}
                </p>
              );
            }
            if (block.type === "h2") {
              return (
                <h2 key={idx} className="heading pt-4">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "quote") {
              return (
                <blockquote
                  key={idx}
                  className="border-l-4 border-sun pl-5 font-display text-2xl font-bold leading-snug text-violet-dark"
                >
                  {block.text}
                </blockquote>
              );
            }
            if (block.type === "image") {
              return (
                <div
                  key={idx}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-mist"
                >
                  <Image
                    src={block.src}
                    alt={block.alt || post.title}
                    fill
                    loading="lazy"
                    sizes="(min-width: 900px) 860px, 95vw"
                    className="object-cover"
                  />
                </div>
              );
            }
            if (block.type === "image-pair") {
              return (
                <div key={idx} className="grid gap-4 md:grid-cols-2">
                  {block.items.map((img, j) => (
                    <div
                      key={j}
                      className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-mist"
                    >
                      <Image
                        src={img.src}
                        alt={img.alt || post.title}
                        fill
                        loading="lazy"
                        sizes="(min-width: 768px) 420px, 95vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              );
            }
            return null;
          })}
        </div>

        {/* Share row */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-violet/10 pt-6">
          <p className="font-display text-base font-bold text-violet-dark">
            Share this story
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2 text-sm font-semibold text-violet-dark transition hover:bg-violet hover:text-white"
            >
              <FaWhatsapp aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2 text-sm font-semibold text-violet-dark transition hover:bg-violet hover:text-white"
            >
              <FaFacebookF aria-hidden="true" />
              <span>Facebook</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2 text-sm font-semibold text-violet-dark transition hover:bg-violet hover:text-white"
            >
              <FaLink aria-hidden="true" />
              <span>{copied ? "Copied" : "Copy link"}</span>
            </button>
          </div>
        </div>
      </div>

      <PostNav previous={previous} next={next} />
    </article>
  );
}
