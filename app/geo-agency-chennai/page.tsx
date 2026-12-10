import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Callout } from "@/components/callout"
import { CtaLink } from "@/components/cta-link"
import { CtaBand } from "@/components/cta-band"
import { answerEngines, methodology, services, site } from "@/lib/site"
import { JsonLd, absoluteUrl, areaServed, graph, ids, webPageSchema } from "@/lib/schema"

const path = "/geo-agency-chennai"
const description = `${site.name} is a Generative Engine Optimization (GEO) consultancy based in Chennai, India. GEO audits, content, entity and technical optimization so AI-assisted search can find and accurately describe your business.`

export const metadata: Metadata = {
  title: "GEO Agency in Chennai",
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `GEO Agency in Chennai | ${site.name}`,
    description,
    url: path,
  },
}

const seoVsGeo = [
  {
    aspect: "What it targets",
    seo: "Rankings in a list of search results",
    geo: "Being mentioned, described accurately and cited inside an AI-generated answer",
  },
  {
    aspect: "Unit of competition",
    seo: "The page",
    geo: "The passage: a paragraph that can be quoted on its own",
  },
  {
    aspect: "Identity",
    seo: "Keywords and links",
    geo: "Entities: a clear, consistent description of who you are, where you work and what you offer",
  },
  {
    aspect: "How it is measured",
    seo: "Positions, impressions and clicks",
    geo: "Mentions, citations and description accuracy across a fixed set of questions, repeated over time",
  },
]

const problems = [
  "An AI assistant does not mention your business when someone asks for options in your category in Chennai.",
  "It mentions you but gets details wrong — the areas you serve, what you offer, or who runs the business.",
  "It confuses you with a business that has a similar name.",
  "Competitors are cited for questions your own website answers better.",
  "Your website ranks in classic search but is never quoted in AI answers.",
]

const auditIncludes = [
  "An agreed list of questions customers actually ask, split into questions that name your brand and questions that don't",
  `Checks on ${answerEngines.join(", ")}, recorded with date, exact prompt, whether you were mentioned, which source was cited and how you were described`,
  "A crawlability check: robots.txt, sitemap, canonical URLs, HTTP status and whether your main text is in the page HTML",
  "An entity review: how your name, category, location, services and founder are described across the sources you control",
  "Content review: whether each priority question has a clear, self-contained answer on your site",
  "Structured data review: whether your markup is valid and matches what the page says",
  "A prioritized roadmap of fixes, ordered by expected impact",
]

const cannotPromise = [
  "That any platform will mention, cite or recommend your business. ChatGPT, Gemini, Perplexity and Google decide that themselves.",
  "That results stay the same. AI answers change by date, platform, model, location and the sources available.",
  "That one observed answer proves lasting visibility. That is why every check is repeated on more than one date.",
]

export default function GeoAgencyChennaiPage() {
  const jsonLd = graph(
    webPageSchema({
      path,
      name: `GEO Agency in Chennai | ${site.name}`,
      description,
      extra: {
        about: { "@id": ids.organization },
        mainEntity: { "@id": `${absoluteUrl(path)}#service` },
      },
    }),
    {
      "@type": "Service",
      "@id": `${absoluteUrl(path)}#service`,
      name: "Generative Engine Optimization (GEO) in Chennai",
      serviceType: "Generative Engine Optimization",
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
        eyebrow="GEO agency · Chennai, India"
        title="Generative Engine Optimization for Businesses in Chennai"
        description={`${site.name} is a founder-led Generative Engine Optimization (GEO) consultancy based in Chennai, Tamil Nadu. We help businesses become easier for AI-assisted search systems such as ChatGPT, Gemini and Perplexity to find, understand and accurately cite — and we measure what actually changes.`}
        crumbs={[{ label: "GEO Agency in Chennai", href: path }]}
      />

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-14">
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              What is Generative Engine Optimization?
            </h2>
            <p className="leading-relaxed text-foreground/85">
              Generative Engine Optimization (GEO) is the work of making a
              business easier for AI-assisted search systems to discover,
              understand, describe and cite. When someone asks ChatGPT, Gemini
              or Perplexity a question, the system retrieves passages from web
              pages and composes an answer from them. GEO improves the odds that
              your pages are among those sources, and that the answer describes
              your business correctly.
            </p>
            <p className="leading-relaxed text-foreground/85">
              GEO does not replace search engine optimization (SEO). Classic
              search still matters, and many AI systems draw on search indexes.
              GEO adds a layer on top: making sure what you publish can be
              quoted on its own, that your business is described consistently
              everywhere, and that you can measure how AI answers treat you.
            </p>
          </section>

          <section className="flex flex-col gap-5">
            <h2 className="text-2xl font-semibold tracking-tight">
              How GEO differs from traditional SEO
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <caption className="sr-only">
                  Comparison of traditional SEO and Generative Engine Optimization
                </caption>
                <thead className="bg-card/60 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium"></th>
                    <th scope="col" className="px-4 py-3 font-medium">Traditional SEO</th>
                    <th scope="col" className="px-4 py-3 font-medium text-primary">GEO</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {seoVsGeo.map((row) => (
                    <tr key={row.aspect}>
                      <th scope="row" className="px-4 py-3 align-top font-medium">
                        {row.aspect}
                      </th>
                      <td className="px-4 py-3 align-top text-muted-foreground">{row.seo}</td>
                      <td className="px-4 py-3 align-top text-foreground/90">{row.geo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Problems Lumencito helps Chennai businesses solve
            </h2>
            <ul className="flex flex-col gap-3">
              {problems.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span className="leading-relaxed text-foreground/90">{p}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              What a GEO audit includes
            </h2>
            <p className="leading-relaxed text-foreground/85">
              Most engagements start with a{" "}
              <Link href="/services/geo-audit" className="text-primary hover:underline">
                GEO Audit
              </Link>
              . It establishes a baseline before anything changes, so later
              work can be judged against it.
            </p>
            <ul className="flex flex-col gap-3">
              {auditIncludes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                    <Check className="size-3" />
                  </span>
                  <span className="leading-relaxed text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Which AI platforms are checked
            </h2>
            <p className="leading-relaxed text-foreground/85">
              Lumencito checks {answerEngines.join(", ")} by default, and other
              surfaces where relevant to your customers. Each platform retrieves
              and presents sources differently, so results are reported per
              platform rather than as one combined score.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              How the visibility baseline is collected
            </h2>
            <p className="leading-relaxed text-foreground/85">
              We agree a fixed set of neutral questions with you — for example,
              &ldquo;Which agencies offer Generative Engine Optimization in
              Chennai?&rdquo; rather than leading questions that assume an
              answer. Each question is run on each platform and recorded with
              the date, the exact prompt, whether your business was mentioned,
              which URL was cited, how you were described and which competitors
              appeared. The same set is re-run on later dates, so changes are
              compared like for like, and missing mentions are reported as
              plainly as positive ones.
            </p>
          </section>

          <section className="flex flex-col gap-5">
            <h2 className="text-2xl font-semibold tracking-tight">
              The process, step by step
            </h2>
            <ol className="flex flex-col divide-y divide-border/60 border-y border-border/60">
              {methodology.map((phase) => (
                <li key={phase.step} className="grid grid-cols-[auto_1fr] gap-5 py-4">
                  <span className="font-serif text-2xl leading-none text-primary/60 tabular-nums">
                    {phase.step}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-semibold tracking-tight">{phase.name}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {phase.description} Output: {phase.outputs.join(", ")}.
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <Link
              href="/methodology"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
            >
              Read the full GEO methodology
              <ArrowUpRight className="size-4" />
            </Link>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              What Lumencito cannot guarantee
            </h2>
            <ul className="flex flex-col gap-3">
              {cannotPromise.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-muted-foreground" />
                  <span className="leading-relaxed text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>
            <p className="leading-relaxed text-foreground/85">
              What Lumencito can do is improve how ready your business is to be
              found and understood, and show you — with dated records — what we
              observed.
            </p>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Working with Lumencito in Chennai
            </h2>
            <p className="leading-relaxed text-foreground/85">
              {site.name} is based in Chennai, Tamil Nadu. {site.serviceArea}{" "}
              The initial specialization is{" "}
              <Link href="/industries/home-services" className="text-primary hover:underline">
                local and home-service businesses in Chennai
              </Link>
              , where customers often ask AI tools which providers serve their
              area and what a service includes. Lumencito also works with businesses
              in other industries.
            </p>
            <p className="leading-relaxed text-foreground/85">
              Every engagement is led by{" "}
              <Link href="/about" className="text-primary hover:underline">
                {site.founder}, {site.founderRole}
              </Link>
              . You can reach {site.founder} directly at{" "}
              <a href={`mailto:${site.email}`} className="text-primary hover:underline">
                {site.email}
              </a>
              .
            </p>
          </section>

          <section className="flex flex-col gap-5">
            <h2 className="text-2xl font-semibold tracking-tight">
              GEO services
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="flex h-full flex-col gap-1 rounded-2xl border border-border bg-card/40 p-5 transition-colors hover:border-primary/40"
                  >
                    <span className="font-medium">{s.name}</span>
                    <span className="text-sm leading-relaxed text-muted-foreground">
                      {s.summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <Callout title="Evidence">
            {site.name} publishes how it documents tests, including
            limitations, on the{" "}
            <Link href="/results" className="text-primary hover:underline">
              Results
            </Link>{" "}
            page. Current entries there are labelled illustrative examples; the
            first planned documented experiments are {site.name}&apos;s own
            website and a Chennai home-service category.
          </Callout>

          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/contact" size="lg">
              Book a Strategy Call
            </CtaLink>
            <CtaLink href="/services" variant="secondary" size="lg" withArrow={false}>
              Explore GEO Services
            </CtaLink>
          </div>
        </div>
      </article>

      <CtaBand />
    </>
  )
}
