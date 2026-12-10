import { Plus } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SectionHeading } from "@/components/section-heading"
import { CtaLink } from "@/components/cta-link"
import { faqs, primaryCta } from "@/lib/site"
import { JsonLd } from "@/lib/schema"

// Native <details> accordion: no client JS, and every answer stays in the
// HTML so crawlers and answer engines can read it. Also emitted as FAQPage
// structured data.
export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }

  return (
    <ScrollReveal as="section" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <JsonLd data={jsonLd} />

      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions buyers ask before the call"
            description="Straight answers on scope, measurement and what we can and can't promise."
          />
          <CtaLink href={primaryCta.href} className="w-fit">
            {primaryCta.label}
          </CtaLink>
        </div>

        <div className="flex flex-col divide-y divide-border/60 border-y border-border/60">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-md text-left font-medium tracking-tight transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 text-primary/70 transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="mt-3 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </ScrollReveal>
  )
}
