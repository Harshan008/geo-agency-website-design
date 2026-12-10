import Link from "next/link"
import type { Metadata } from "next"
import {
  Brain,
  Database,
  Compass,
  Sparkles,
  ArrowUpRight,
  Quote,
} from "lucide-react"
import { Hero } from "@/components/home/hero"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SectionHeading } from "@/components/section-heading"
import { ServiceCard } from "@/components/service-card"
import { InsightCard } from "@/components/insight-card"
import { ResultCard } from "@/components/result-card"
import { CtaLink } from "@/components/cta-link"
import { CtaBand } from "@/components/cta-band"
import { ClientProof } from "@/components/client-proof"
import { StartingPoints } from "@/components/home/starting-points"
import { Measurement } from "@/components/home/measurement"
import { Faq } from "@/components/home/faq"
import {
  services,
  insights,
  results,
  methodology,
  site,
} from "@/lib/site"
import { JsonLd, graph, ids, webPageSchema } from "@/lib/schema"

export const metadata: Metadata = {
  title: {
    absolute: `${site.name} | Generative Engine Optimization (GEO) Agency in Chennai`,
  },
  description:
    "Lumencito helps businesses improve how their brand and services are discovered and understood in AI-assisted search. GEO audits, content, entity and technical optimization, based in Chennai, India.",
  alternates: { canonical: "/" },
}

const pillars = [
  {
    icon: Brain,
    title: "AI Citation Engine",
    body: "Check how ChatGPT, Gemini and Perplexity mention, describe and cite your brand across an agreed set of the questions your customers actually ask.",
  },
  {
    icon: Database,
    title: "Entity Graph Mapping",
    body: "Map how your business is described across the web — gaps, conflicting details and missing relationships that make you harder to identify.",
  },
  {
    icon: Compass,
    title: "Retrieval Visibility",
    body: "See which of your pages are cited, which passages are quoted, and which competitors are mentioned for the same questions.",
  },
  {
    icon: Sparkles,
    title: "Action Playbooks",
    body: "Every engagement ends with a prioritized roadmap — content rewrites, structured-data fixes and trust signals, ordered by expected impact.",
  },
]

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: "/",
            name: `${site.name} | Generative Engine Optimization (GEO) Agency in Chennai`,
            description: site.description,
            extra: { about: { "@id": ids.organization } },
          }),
        )}
      />
      <Hero />

      {/* The shift — presented as a numbered citation ledger */}
      <ScrollReveal as="section" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="The shift"
            title={
              <>
                Search now has an answer layer. The{" "}
                <span className="font-serif italic text-primary">citation</span>{" "}
                is part of the front page.
              </>
            }
            description="More people now ask ChatGPT, Gemini and Perplexity to explain and compare options, alongside classic search. If those systems can't read, understand and cite you, you can be missing from that part of the decision — however well you rank."
          />
        </div>

        <ol className="mt-14 flex flex-col divide-y divide-border/60 border-y border-border/60">
          {pillars.map((p, i) => (
            <li
              key={p.title}
              className="group grid items-start gap-4 py-6 sm:grid-cols-[auto_1fr_auto] sm:gap-8"
            >
              <span className="font-serif text-3xl leading-none text-primary/60 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {p.title}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </div>
              <span className="hidden self-center rounded-full border border-primary/30 bg-primary/10 p-2.5 text-primary sm:inline-flex">
                <p.icon className="size-5" />
              </span>
            </li>
          ))}
        </ol>
      </ScrollReveal>

      {/* Symptom → service routing */}
      <StartingPoints />

      {/* Strategy call pitch */}
      <section className="border-y border-border/60 bg-card/20">
        <ScrollReveal className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Your traction"
              title="Book a call to turn citation problems into a measured plan"
              description="We start with your problem, not a template. One conversation tells us which queries matter, what to measure first, and whether an audit is the right next step."
            />
            <CtaLink href="/contact" size="lg" className="w-fit mx-auto mt-8">
              Book a Strategy Call
            </CtaLink>
          </div>
        </ScrollReveal>
      </section>

      {/* Methodology */}
      <ScrollReveal as="section" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeading
          eyebrow="Methodology"
          title="A repeatable system, not a one-off checklist"
          description="Six phases that take you from an unknown starting point to AI visibility you can measure against a baseline."
        />
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {methodology.map((phase) => (
            <li
              key={phase.step}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-card/40 p-6"
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl text-primary/70">
                  {phase.step}
                </span>
                <h3 className="text-lg font-semibold tracking-tight">
                  {phase.name}
                </h3>
              </div>
              <p className="text-sm font-medium text-foreground/90">
                {phase.question}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {phase.description}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <CtaLink href="/methodology" variant="secondary" withArrow>
            Explore the full methodology
          </CtaLink>
        </div>
      </ScrollReveal>

      {/* What counts as a result */}
      <Measurement />

      {/* Services */}
      <section className="border-t border-border/60 bg-card/20">
        <ScrollReveal className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Services"
              title="Scoped engagements for each part of GEO"
              description="Start with an audit, then take on the specific work your baseline shows is needed."
            />
            <CtaLink href="/services" variant="secondary" withArrow>
              View all services
            </CtaLink>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Evidence / results */}
      <ScrollReveal as="section" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Evidence"
            title="Experiments and teardowns, not vanity metrics"
            description="How we document GEO work: what was tested, what changed, what was observed and what it does not prove. The two studies below are labelled illustrative examples of the method; documented Lumencito experiments will be published here as they complete."
          />
          <CtaLink href="/results" variant="secondary" withArrow>
            See all results
          </CtaLink>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {results.map((study) => (
            <ResultCard key={study.slug} study={study} />
          ))}
        </div>
      </ScrollReveal>

      {/* Client outcomes — renders only once real testimonials exist */}
      <ClientProof />

      {/* Founder credibility */}
      <section className="border-y border-border/60 bg-card/20">
        <ScrollReveal className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <Quote
            aria-hidden
            className="mx-auto mb-6 size-8 text-primary/60"
          />
          <p className="text-balance text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
            &ldquo;GEO is not a rebrand of SEO. It is a different retrieval and
            citation layer — and it rewards businesses that make themselves
            unambiguous to machines.&rdquo;
          </p>
          <div className="mt-6 flex flex-col items-center gap-1">
            <span className="font-medium">{site.founder}</span>
            <span className="text-sm text-muted-foreground">
              {site.founderRole}
            </span>
          </div>
          <div className="mt-8">
            <Link
              href="/about"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
            >
              Why founder-led
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Insights */}
      <ScrollReveal as="section" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Insights"
            title="Research on how generative engines cite"
            description="Practical, evidence-led writing on GEO — designed to be quotable itself."
          />
          <CtaLink href="/insights" variant="secondary" withArrow>
            Read all insights
          </CtaLink>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {insights.map((insight) => (
            <InsightCard key={insight.slug} insight={insight} />
          ))}
        </div>
      </ScrollReveal>

      {/* Objection handling — also FAQPage structured data */}
      <Faq />

      <CtaBand />
    </>
  )
}
