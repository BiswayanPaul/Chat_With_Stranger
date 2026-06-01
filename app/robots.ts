import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Keep the live chat page out of Google's index —
        // it has no meaningful static content and would waste crawl budget
        disallow: "/chat",
      },
    ],
    sitemap: "https://your-domain.com/sitemap.xml", // ← swap once deployed
  };
}
