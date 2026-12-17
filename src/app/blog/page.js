/**
 * Blog listing page (URL: /blog).
 * Content: src/lib/blog.js
 */
import PageBanner from "@/components/ui/PageBanner";
import BlogListing from "@/components/blog/BlogListing";
import JoinBand from "@/components/ui/JoinBand";
import { getPosts, getCategories } from "@/lib/blog";
import { site } from "@/data/site";

export const metadata = {
  title: "Blog",
  robots: {
    index: site.showBlogInMenu,
    follow: site.showBlogInMenu,
  },
};

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);

  return (
    <div className="bg-white">
      <PageBanner
        label="Our blog"
        title="Stories from Aai"
        image="/images/shared/annual11-scaled.jpg"
      />
      <BlogListing posts={posts} categories={categories} />
      <JoinBand />
    </div>
  );
}
