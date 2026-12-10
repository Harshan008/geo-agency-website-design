import { founder, site } from "@/lib/site"

// One set of stable @ids, reused by every page's JSON-LD so search and answer
// systems see a single Organization, a single WebSite and a single founder
// rather than several unconnected copies. Only verified facts belong here: no
// street address, phone, legal name, founding date, logo of another brand,
// ratings or reviews.

export const ids = {
  organization: `${site.domain}/#organization`,
  website: `${site.domain}/#website`,
  founder: `${site.domain}/about#founder`,
}

export const absoluteUrl = (path: string) =>
  path === "/" || path === "" ? `${site.domain}/` : `${site.domain}${path}`

export const areaServed = [
  {
    "@type": "City",
    name: site.location.city,
    containedInPlace: {
      "@type": "State",
      name: site.location.region,
    },
  },
  { "@type": "Country", name: site.location.country },
]

export const organizationSchema = {
  "@type": "ProfessionalService",
  "@id": ids.organization,
  name: site.name,
  url: absoluteUrl("/"),
  description: site.description,
  email: site.email,
  logo: `${site.domain}/brand/icon-512.png`,
  image: `${site.domain}/brand/icon-512.png`,
  founder: { "@id": ids.founder },
  areaServed,
  knowsAbout: [
    "Generative Engine Optimization",
    "AI search visibility",
    "Entity optimization",
    "Structured data",
    "Technical SEO",
  ],
}

export const founderSchema = {
  "@type": "Person",
  "@id": ids.founder,
  name: site.founder,
  jobTitle: site.founderRole,
  worksFor: { "@id": ids.organization },
  url: absoluteUrl("/about"),
  sameAs: founder.profiles.map((p) => p.url),
  knowsAbout: founder.expertise,
}

export const websiteSchema = {
  "@type": "WebSite",
  "@id": ids.website,
  name: site.name,
  url: absoluteUrl("/"),
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": ids.organization },
}

/** A WebPage (or subtype) node that ties the page to the site and organization. */
export function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
  extra = {},
}: {
  path: string
  name: string
  description: string
  type?: string
  extra?: Record<string, unknown>
}) {
  return {
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": ids.website },
    publisher: { "@id": ids.organization },
    ...extra,
  }
}

export function graph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes }
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so a string in the data can never close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
