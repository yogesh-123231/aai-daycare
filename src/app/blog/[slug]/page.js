/**
 * Single blog post page (URL: /blog/[slug]).
 * Content: src/lib/blog.js
 */
import { notFound } from "next/navigation";
import BlogPost from "@/components/blog/BlogPost";
import JoinBand from "@/components/ui/JoinBand";
import { getPost, getAdjacentPosts } from "@/lib/blog";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Story not found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }) {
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
