/**
 * BlogCard: individual story card in the blog grid.
 * Used in: src/components/blog/BlogListing.js
 */
import Image from "next/image";
import Link from "next/link";

export default function BlogCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          loading="lazy"
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-sun px-3 py-1 text-[14px] font-bold text-violet-dark">
          {post.category}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-ink/60">
          {post.date} · {post.readMinutes} min read
        </p>
        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-violet-dark group-hover:text-violet">
          {post.title}
        </h3>
        <p className="mt-2 pr-12 text-sm leading-relaxed text-ink/75">
          {post.excerpt}
        </p>

        <span
          aria-hidden="true"
          className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-sun font-bold text-violet-dark transition group-hover:translate-x-1"
        >
          →
        </span>
      </div>
    </Link>
  );
}
