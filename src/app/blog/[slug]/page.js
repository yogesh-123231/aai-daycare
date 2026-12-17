/**
 * Single blog post page (URL: /blog/[slug]).
 * Wraps async params access in <Suspense> for Next.js 16 Cache Components.
 * Content: src/lib/blog.js
 */
import { Suspense } from "react";
import { notFound } from "next/navigation";
import BlogPost from "@/components/blog/BlogPost";
import JoinBand from "@/components/ui/JoinBand";
import { getPost, getAdjacentPosts } from "@/lib/blog";
import { site } from "@/data/site";

const blogRobots = {
  index: site.showBlogInMenu,
  follow: site.showBlogInMenu,
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Story not found", robots: blogRobots };
  return {
    title: post.title,
    description: post.excerpt,
    robots: blogRobots,
  };
}

function BlogPostSkeleton() {
  return (
    <div className="bg-white">
      <div className="h-48 bg-violet-dark" />
      <div className="wrap -mt-8 max-w-[860px] space-y-4 pb-16">
        <div className="aspect-[16/9] w-full rounded-3xl bg-mist" />
        <div className="h-6 w-40 rounded-full bg-mist" />
        <div className="h-4 w-full rounded bg-mist" />
        <div className="h-4 w-5/6 rounded bg-mist" />
      </div>
    </div>
  );
}

async function BlogPostLoader({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { previous, next } = await getAdjacentPosts(slug);

  return (
    <>
      <BlogPost post={post} previous={previous} next={next} />
      <JoinBand />
    </>
  );
}

export default function BlogPostPage({ params }) {
  return (
    <Suspense fallback={<BlogPostSkeleton />}>
      <BlogPostLoader params={params} />
    </Suspense>
  );
}
