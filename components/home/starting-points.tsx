import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SectionHeading } from "@/components/section-heading"
import { services, startingPoints } from "@/lib/site"

// "Find yourself" section: each card names a symptom the buyer recognises and
// routes to the service that fixes it.
export function StartingPoints() {
  return (
    <ScrollReveal as="section" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Where to start"
        title={
          <>
            Start from the problem you{" "}
            <span className="font-serif italic text-primary">already see</span>
          </>
        }
        description="Most teams arrive with one of these. Each maps to the engagement built to fix it."
      />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {startingPoints.map((point, i) => {
          const service = services.find((s) => s.slug === point.serviceSlug)
          if (!service) return null
          return (
            <li key={point.symptom}>
              <ScrollReveal delay={i * 70} className="h-full">
                <Link
                  href={`/services/${service.slug}`}
                  className="glow-interactive group flex h-full flex-col gap-3 rounded-2xl border border-border bg-card/40 p-6 transition-colors hover:border-primary/40 hover:bg-card"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold tracking-tight">
                      &ldquo;{point.symptom}&rdquo;
                    </h3>
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {point.detail}
                  </p>
                  <p className="mt-auto pt-2 text-xs uppercase tracking-[0.12em] text-primary/80">
                    Start with: {service.name}
                  </p>
                </Link>
              </ScrollReveal>
            </li>
          )
        })}
      </ul>
    </ScrollReveal>
  )
}
