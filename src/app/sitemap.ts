import { DATA } from "@/data/resume";
import { sortPostsByDate } from "@/lib/posts";
import { allPosts } from "content-collections";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const sortedPosts = sortPostsByDate(allPosts);
  const newestPost = sortedPosts[0];

  return [
    { url: DATA.url },
    {
      url: `${DATA.url}/blog`,
      lastModified: newestPost ? new Date(newestPost.publishedAt) : undefined,
    },
    { url: `${DATA.url}/ai-stack` },
    ...sortedPosts.map((post) => ({
      url: `${DATA.url}/blog/${post._meta.path.replace(/\.mdx$/, "")}`,
      lastModified: new Date(post.publishedAt),
    })),
  ];
}
