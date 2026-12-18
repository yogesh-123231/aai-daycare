/**
 * BlogFeatured: large featured card for the newest blog post.
 * Used in: src/components/blog/BlogListing.js
 */
import Image from "next/image";
import Link from "next/link";

export default function BlogFeatured({ post }) {
  return (
    <div className="grid items-center gap-[clamp(1.5rem,3.5vw,3rem)] overflow-hidden rounded-3xl border border-violet/10 bg-white p-[clamp(1.25rem,2.5vw,2.25rem)] shadow-md lg:grid-cols-[1.1fr_0.9fr]">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-mist">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          loading="eager"
          sizes="(min-width: 1024px) 48vw, 95vw"
          className="object-cover"
        />
      </div>

      <div>
        <span className="inline-block rounded-full bg-sun px-3.5 py-1 text-[14px] font-bold text-violet-dark">
          Latest story
        </span>
        <p className="mt-3 text-xs font-medium text-ink/60">
          {post.date} · {post.readMinutes} min read
        </p>
        <h2 className="heading mt-2">{post.title}</h2>
        <p className="mt-3 text-[clamp(0.95rem,1.05vw,1.08rem)] leading-relaxed text-ink/80">
          {post.excerpt}
        </p>
        <Link href={`/blog/${post.slug}`} className="btn-primary mt-6">
          Read the story
        </Link>
      </div>
    </div>
  );
}
