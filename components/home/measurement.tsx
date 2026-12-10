import { X } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SectionHeading } from "@/components/section-heading"
import { answerEngines, measuredSignals, notMeasured } from "@/lib/site"

// States the success metric up front: what we report, what we refuse to
// count as a result, and which engines it is measured across.
export function Measurement() {
  return (
    <ScrollReveal as="section" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="What we measure"
            title={
              <>
                We count{" "}
                <span className="font-serif italic text-primary">citations</span>
                , not clicks
              </>
            }
            description="Every engagement is reported against a baseline taken before anything changes. These are the numbers that decide whether the work worked."
          />

          <ol className="mt-10 flex flex-col divide-y divide-border/60 border-y border-border/60">
            {measuredSignals.map((signal, i) => (
              <li key={signal.name} className="grid grid-cols-[auto_1fr] gap-5 py-5">
                <span className="font-serif text-2xl leading-none text-primary/60 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-semibold tracking-tight">{signal.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {signal.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-6 lg:pt-24">
          <div className="rounded-2xl border border-border bg-card/40 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Measured across
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {answerEngines.map((engine) => (
                <li
                  key={engine}
                  className="rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-sm text-primary"
                >
                  {engine}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card/40 p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Not reported as results
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {notMeasured.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <X aria-hidden className="size-4 shrink-0 text-muted-foreground/60" />
                  <span className="line-through decoration-muted-foreground/40">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ScrollReveal>
  )
}
