import type { MetadataRoute } from "next"
import { contentDates, services, results, insights, site } from "@/lib/site"

// Only canonical, indexable, public pages. lastModified is the date a page's
// content last materially changed (see contentDates in lib/site.ts), never the
// build time, so crawlers can trust it.
export default function sitemap(): MetadataRoute.Sitemap {
  const { launch, geoRevision } = contentDates

  const staticRoutes: {
    path: string
    priority: number
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
    updated: string
  }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly", updated: geoRevision },
    { path: "/geo-agency-chennai", priority: 0.9, changeFrequency: "monthly", updated: geoRevision },
    { path: "/industries/home-services", priority: 0.9, changeFrequency: "monthly", updated: geoRevision },
    { path: "/services", priority: 0.8, changeFrequency: "monthly", updated: geoRevision },
    { path: "/methodology", priority: 0.8, changeFrequency: "monthly", updated: launch },
    { path: "/about", priority: 0.8, changeFrequency: "monthly", updated: geoRevision },
    { path: "/results", priority: 0.7, changeFrequency: "monthly", updated: geoRevision },
    { path: "/insights", priority: 0.7, changeFrequency: "weekly", updated: geoRevision },
    { path: "/glossary", priority: 0.6, changeFrequency: "monthly", updated: geoRevision },
    { path: "/contact", priority: 0.6, changeFrequency: "yearly", updated: launch },
    { path: "/audit", priority: 0.5, changeFrequency: "monthly", updated: launch },
    { path: "/trust", priority: 0.4, changeFrequency: "yearly", updated: launch },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly", updated: launch },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly", updated: launch },
    { path: "/cookies", priority: 0.2, changeFrequency: "yearly", updated: launch },
    { path: "/accessibility", priority: 0.2, changeFrequency: "yearly", updated: launch },
  ]

  const url = (path: string) => (path === "/" ? `${site.domain}/` : `${site.domain}${path}`)

  return [
    ...staticRoutes.map((route) => ({
      url: url(route.path),
      lastModified: new Date(route.updated),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...services.map((service) => ({
      url: url(`/services/${service.slug}`),
      lastModified: new Date(geoRevision),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...results.map((study) => ({
      url: url(`/results/${study.slug}`),
      lastModified: new Date(geoRevision),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...insights.map((insight) => ({
      url: url(`/insights/${insight.slug}`),
      lastModified: new Date(insight.updated),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
