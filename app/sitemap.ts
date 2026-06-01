import type { MetadataRoute } from "next";

const BASE_URL = "https://your-domain.com"; // ← swap once deployed

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0, // homepage is the most important page
    },
    // Don't include /chat — it's disallowed in robots.ts and has no indexable content
  ];
}
