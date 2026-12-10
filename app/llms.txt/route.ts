import { faqs, insights, services, site } from "@/lib/site"

// Optional plain-text summary for AI tools that look for /llms.txt. It is an
// experiment, not a ranking lever: crawlability, accurate content and
// structured data matter far more. Generated from lib/site.ts so it cannot
// drift from the pages it describes.
export const dynamic = "force-static"

export function GET() {
  const url = (path: string) => `${site.domain}${path}`
  const pick = (q: string) => faqs.find((f) => f.question === q)?.answer

  const body = `# ${site.name}

> ${site.description}

- Founder: ${site.founder}, ${site.founderRole}
- Based in: ${site.location.city}, ${site.location.region}, ${site.location.country}
- Service area: ${site.serviceArea}
- Initial focus: ${site.initialFocus}
- Contact: ${site.email}

${pick("Can you guarantee we will be cited?") ?? ""}

## Key pages

- [GEO agency in Chennai](${url("/geo-agency-chennai")}): what GEO is, what an audit includes, how visibility is measured
- [GEO for home-service businesses](${url("/industries/home-services")}): the initial vertical focus
- [About ${site.name}](${url("/about")}): the company and its founder
- [Methodology](${url("/methodology")}): the six-phase process
- [Results](${url("/results")}): how tests are documented (current entries are illustrative examples)
- [Contact](${url("/contact")}): book a strategy call

## Services

${services.map((s) => `- [${s.name}](${url(`/services/${s.slug}`)}): ${s.summary}`).join("\n")}

## Insights

${insights.map((i) => `- [${i.title}](${url(`/insights/${i.slug}`)}): ${i.thesis}`).join("\n")}
`

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
