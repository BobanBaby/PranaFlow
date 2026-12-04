import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pranaflow.in";

export default function robots(): MetadataRoute.Robots {
  const disallowed = ["/checkout", "/confirmation", "/login", "/watch", "/api/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/llms.txt"],
        disallow: disallowed,
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
          "Google-Extended",
          "OAI-SearchBot",
        ],
        allow: ["/", "/llms.txt"],
        disallow: disallowed,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
