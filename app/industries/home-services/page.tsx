import type { Metadata } from "next"
import Link from "next/link"
import { Check } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Callout } from "@/components/callout"
import { CtaLink } from "@/components/cta-link"
import { CtaBand } from "@/components/cta-band"
import { site } from "@/lib/site"
import { JsonLd, absoluteUrl, areaServed, graph, ids, webPageSchema } from "@/lib/schema"

const path = "/industries/home-services"
const description =
  "How home-service businesses — cleaning, pest control, water tank cleaning, repairs and similar — can be discovered and accurately described in AI-assisted search. GEO audits and fixes by Lumencito, Chennai."

export const metadata: Metadata = {
  title: "GEO for Home-Service Businesses",
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `GEO for Home-Service Businesses | ${site.name}`,
    description,
    url: path,
  },
}

// Illustrative questions — the kinds of thing customers ask. Not survey data.
const customerQuestions = [
  {
    q: "Which providers serve my area?",
    need: "A service-area list on your site that names the localities you actually cover, kept consistent with your listings elsewhere.",
  },
  {
    q: "What does the service include?",
    need: "A plain description of each service: the steps, the time it takes, what the customer needs to do, and what is not included.",
  },
  {
    q: "What affects the price?",
    need: "The factors that change the price (size, condition, frequency, materials), and a starting price or range if you are willing to publish one.",
  },
  {
    q: "How do I compare providers?",
    need: "Clear, checkable differences: equipment, methods, guarantees, response times — stated as facts, not slogans.",
  },
  {
    q: "What should I verify before hiring?",
    need: "Licences, safety practices, insurance or training where they apply, and genuine reviews the customer can check on a third-party site.",
  },
  {
    q: "When can you come?",
    need: "Operating hours, booking lead times and whether you offer emergency visits — the same on your site, your Google Business Profile and directories.",
  },
]

const improvements = [
  {
    name: "Service and location clarity",
    body: "Each service has its own page that says what it is, where it is offered and who it is for — in words an AI system can quote without the rest of the page.",
  },
  {
    name: "Entity consistency",
    body: "Your business name, phone, service areas, hours and description match across your website, Google Business Profile, directories and social profiles.",
  },
  {
    name: "Question coverage",
    body: "The questions customers ask before calling are answered on your site, close to a heading that states the question.",
  },
  {
    name: "First-party evidence",
    body: "Photos of real work, before-and-after records, process explanations and trust information you can stand behind — never invented reviews or claims.",
  },
  {
    name: "Relevant third-party references",
    body: "Accurate listings and genuine mentions on sites customers and AI systems already trust. We document what exists; we do not buy or fake mentions.",
  },
  {
    name: "Crawlability and structured data",
    body: "Pages AI crawlers can reach and read, a correct sitemap, and structured data that matches the visible page.",
  },
  {
    name: "Repeatable measurement",
    body: "A fixed set of neutral questions — for example, “What should I check before hiring a water tank cleaning service in Chennai?” — re-run on a schedule so you can see what changed.",
  },
]

export default function HomeServicesPage() {
  const jsonLd = graph(
    webPageSchema({
      path,
      name: `GEO for Home-Service Businesses | ${site.name}`,
      description,
      extra: { mainEntity: { "@id": `${absoluteUrl(path)}#service` } },
    }),
    {
      "@type": "Service",
      "@id": `${absoluteUrl(path)}#service`,
      name: "Generative Engine Optimization for home-service businesses",
      serviceType: "Generative Engine Optimization",
      audience: { "@type": "BusinessAudience", name: "Home-service businesses" },
      description,
      url: absoluteUrl(path),
      provider: { "@id": ids.organization },
      areaServed,
    },
  )

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHeader
        eyebrow="Industries · Home services"
        title="Help Customers Discover Your Home-Service Business in AI Search"
        description={`More customers now ask AI assistants which local providers to call. ${site.name}, a Generative Engine Optimization consultancy in Chennai, helps home-service businesses make sure those assistants can find them, describe them correctly and point to their website.`}
        crumbs={[{ label: "Home-service businesses", href: path }]}
      />

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-14">
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Who this is for
            </h2>
            <p className="leading-relaxed text-foreground/85">
              Businesses that do work at a customer&apos;s home or property —
              for example water tank cleaning, pest control, deep cleaning,
              plumbing, electrical repairs and appliance servicing. {site.name}{" "}
              does not provide these services itself; it helps the businesses
              that do become visible and accurately described in AI-assisted
              search. The initial focus is home-service businesses in Chennai.
            </p>
          </section>

          <section className="flex flex-col gap-5">
            <h2 className="text-2xl font-semibold tracking-tight">
              The questions customers ask before they call
            </h2>
            <p className="leading-relaxed text-foreground/85">
              These are illustrative examples of the decisions a customer is
              making, not survey results. For each one, an AI assistant can only
              give a useful answer about your business if your information is
              published somewhere it can read.
            </p>
            <dl className="flex flex-col divide-y divide-border/60 border-y border-border/60">
              {customerQuestions.map((item) => (
                <div key={item.q} className="flex flex-col gap-1.5 py-5">
                  <dt className="font-semibold tracking-tight">{item.q}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">
                    <span className="text-foreground/80">What to publish: </span>
                    {item.need}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="flex flex-col gap-5">
            <h2 className="text-2xl font-semibold tracking-tight">
              What Lumencito audits and improves
            </h2>
            <ul className="flex flex-col gap-4">
              {improvements.map((item) => (
                <li key={item.name} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                    <Check className="size-3" />
                  </span>
                  <span className="leading-relaxed text-foreground/90">
                    <strong className="font-semibold">{item.name}.</strong>{" "}
                    {item.body}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              How an engagement works
            </h2>
            <p className="leading-relaxed text-foreground/85">
              It starts with a{" "}
              <Link href="/services/geo-audit" className="text-primary hover:underline">
                GEO Audit
              </Link>
              : we agree the questions your customers ask, check how AI
              assistants answer them today, and review your website and
              listings. You get a baseline and a prioritized list of fixes.
              Fixes are then carried out through{" "}
              <Link href="/services/answer-content-optimization" className="text-primary hover:underline">
                content
              </Link>
              ,{" "}
              <Link href="/services/entity-optimization" className="text-primary hover:underline">
                entity
              </Link>{" "}
              and{" "}
              <Link href="/services/technical-geo" className="text-primary hover:underline">
                technical
              </Link>{" "}
              work, and{" "}
              <Link href="/services/ai-visibility-monitoring" className="text-primary hover:underline">
                monitoring
              </Link>{" "}
              re-runs the same questions over time. The full process is
              described in the{" "}
              <Link href="/methodology" className="text-primary hover:underline">
                methodology
              </Link>
              .
            </p>
          </section>

          <Callout title="What we cannot promise">
            No one controls what ChatGPT, Gemini, Perplexity or Google
            recommend. Answers change by date, location, platform and the
            sources available. {site.name} improves how ready your business is
            to be found and understood, and reports what we observe — including
            when a change did not help.
          </Callout>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              A documented pilot
            </h2>
            <p className="leading-relaxed text-foreground/85">
              {site.name} plans a documented visibility test for one Chennai
              home-service category, run only with a participating business
              owner&apos;s permission. When it is complete it will be published
              on the{" "}
              <Link href="/results" className="text-primary hover:underline">
                Results
              </Link>{" "}
              page with the exact questions, dates, platforms and limitations.
            </p>
          </section>

          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/contact" size="lg">
              Book a Strategy Call
            </CtaLink>
            <CtaLink href="/geo-agency-chennai" variant="secondary" size="lg" withArrow={false}>
              GEO in Chennai
            </CtaLink>
          </div>
        </div>
      </article>

      <CtaBand />
    </>
  )
}
