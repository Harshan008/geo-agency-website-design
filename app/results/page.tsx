import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ResultCard } from "@/components/result-card"
import { CtaBand } from "@/components/cta-band"
import { Callout } from "@/components/callout"
import { results, site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Results",
  description:
    "How Lumencito documents GEO experiments and teardowns: problem, diagnosis, intervention, evidence, observed result and limitations. Current entries are labelled illustrative examples.",
  alternates: { canonical: "/results" },
  openGraph: {
    title: `Results — ${site.name}`,
    description:
      "How Lumencito documents GEO experiments and teardowns, including their limitations.",
    url: "/results",
  },
}

export default function ResultsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Results"
        title={
          <>
            Experiments and teardowns, documented in{" "}
            <span className="font-serif italic text-primary">full</span>
          </>
        }
        description="Every study below follows the same structure: what the problem was, what diagnosis we reached, what we changed, what evidence we captured, what we observed, and what the result does not prove."
        crumbs={[{ label: "Results", href: "/results" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <Callout title="What is on this page today">
          {site.name} publishes only work it can document and evidence. There
          are no client case studies here yet: a client study is published only
          with the client&apos;s permission. The two entries below are{" "}
          <strong>illustrative examples</strong> — they show how a teardown and
          an experiment are designed and reported, and they are not tests{" "}
          {site.name} ran or results it observed. Planned documented
          experiments, starting with {site.name}&apos;s own website and a
          Chennai home-service category, will be published here with dates,
          prompts, platforms and limitations.
        </Callout>

        <h2 className="mt-14 text-xl font-semibold tracking-tight sm:text-2xl">
          Example studies
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {results.map((study) => (
            <ResultCard key={study.slug} study={study} />
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/20">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            How each study is structured
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            The same fields appear in every study so results can be
            compared against each other rather than read as isolated stories.
          </p>
          <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Industry", "The market the subject operates in."],
              ["Problem", "The visibility failure that prompted the study."],
              ["Diagnosis", "The underlying cause we identified."],
              ["Intervention", "The specific change that was made."],
              ["Evidence", "How the before and after state was captured."],
              ["Observed result", "What changed, stated without extrapolation."],
              ["Limitations", "What the result does not prove."],
              ["Lessons", "What generalizes beyond this case."],
              ["Type", "Client case study, experiment, public teardown or illustrative example."],
              ["Test record", "Dates, platforms, exact prompts and captures for real tests."],
            ].map(([term, description]) => (
              <div key={term} className="flex flex-col gap-1">
                <dt className="text-sm font-medium text-primary">{term}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand
        title="Run the same analysis on your own domain."
        description="The audit applies the diagnostic half of these studies to your business and returns the findings in the same structure."
      />
    </>
  )
}
