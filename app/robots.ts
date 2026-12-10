import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

// Private paths stay out of every crawler's reach. A crawler that matches a
// named group ignores the "*" group, so each group repeats the disallows.
const privatePaths = ["/admin", "/api"]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },
      // AI search crawlers, named explicitly so the intent is unambiguous.
      // OAI-SearchBot decides inclusion in ChatGPT search results. These are
      // search/retrieval crawlers only: model-training crawlers such as GPTBot
      // fall under "*" above and are unchanged.
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "Claude-SearchBot",
          "Claude-User",
        ],
        allow: "/",
        disallow: privatePaths,
      },
    ],
    sitemap: `${site.domain}/sitemap.xml`,
  }
}
