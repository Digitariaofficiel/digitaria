import type { MetadataRoute } from "next";
import { services, site } from "@/content/site";
import { posts } from "@/content/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${site.url}/blog/`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...posts.map((p) => ({
      url: `${site.url}/blog/${p.slug}/`,
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    { url: `${site.url}/mentions-legales/`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
    { url: `${site.url}/politique-de-confidentialite/`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
  ];
}
