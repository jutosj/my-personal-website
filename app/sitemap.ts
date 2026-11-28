import type { MetadataRoute } from "next";
import { publishedPosts } from "./blog/posts";
import { abs } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = publishedPosts();
  const latest = posts.map((p) => p.dateModified).sort().at(-1);
  return [
    { url: abs("/"), changeFrequency: "monthly", priority: 1 },
    { url: abs("/about"), changeFrequency: "yearly", priority: 0.8 },
    { url: abs("/blog"), lastModified: latest, changeFrequency: "weekly", priority: 0.9 },
    ...posts.map((p) => ({ url: abs(`/blog/${p.slug}`), lastModified: p.dateModified, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
