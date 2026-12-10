import Link from "next/link"
import { Eyebrow } from "@/components/eyebrow"
import { CtaLink } from "@/components/cta-link"
import { SocialLinks } from "@/components/social-links"

/**
 * The signature visual is a stylized generative-answer card: a prompt, an
 * answer whose key claims carry inline [n] citation markers, and a row of
 * source chips. It is an illustration, labelled as such, using a fictional
 * brand and reserved example domains, so it can never be read as a real
 * result or a client outcome.
 */
function AnswerCard() {
  return (
    <figure className="bg-warm-glow relative rounded-2xl border border-border bg-card/40 p-1.5 shadow-2xl">
      <div className="rounded-xl border border-border/60 bg-background/80 backdrop-blur">
        {/* answer engine chrome */}
        <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
          <span className="size-2 rounded-full bg-primary/70" />
          <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Generative answer
          </span>
          <span className="ml-auto rounded-full border border-border px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
            Illustration
          </span>
        </div>

        <div className="flex flex-col gap-4 px-4 py-5 sm:px-6 sm:py-6">
          {/* the prompt */}
          <p className="text-sm text-muted-foreground">
            <span className="text-foreground/60">Prompt:</span> Which water tank
            cleaning services cover Velachery, Chennai?
          </p>

          {/* the answer */}
          <p className="text-pretty text-[0.95rem] leading-relaxed text-foreground/90">
            One option is{" "}
            <mark className="rounded bg-primary/15 px-1 font-medium text-primary">
              Example Tank Care
              <CiteMark n={1} />
            </mark>
            , whose website lists Velachery in its service areas
            <CiteMark n={2} /> and explains what each cleaning visit includes.
            Customer reviews mention punctual visits
            <CiteMark n={3} />
            <span
              aria-hidden
              className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-primary animate-caret"
            />
          </p>

          {/* sources */}
          <div className="flex flex-col gap-2 border-t border-border/60 pt-4">
            <span className="text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
              Sources
            </span>
            <div className="flex flex-wrap gap-2">
              <SourceChip n={1} label="example.com" highlighted />
              <SourceChip n={2} label="example.com/service-areas" />
              <SourceChip n={3} label="example.org/reviews" />
            </div>
          </div>
        </div>
      </div>
      <figcaption className="px-3 pb-1.5 pt-2.5 text-xs leading-snug text-muted-foreground">
        Illustrative example — not a live result or client outcome. The brand
        and sources are fictional.
      </figcaption>
    </figure>
  )
}

function CiteMark({ n }: { n: number }) {
  return (
    <sup className="ml-0.5 rounded-sm bg-primary/20 px-1 text-[0.65em] font-semibold text-primary">
      <span className="sr-only"> source </span>
      {n}
    </sup>
  )
}

function SourceChip({
  n,
  label,
  highlighted,
}: {
  n: number
  label: string
  highlighted?: boolean
}) {
  return (
    <span
      className={
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs " +
        (highlighted
          ? "border-primary/50 bg-primary/10 text-primary"
          : "border-border bg-card/60 text-muted-foreground")
      }
    >
      <span
        className={
          "grid size-4 place-items-center rounded-full text-[0.6rem] font-semibold " +
          (highlighted
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-foreground/70")
        }
      >
        {n}
      </span>
      {label}
    </span>
  )
}

export function Hero() {
  return (
    <section className="bg-warm-arc relative overflow-hidden border-b border-border/60">
      <div className="bg-ruled absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col gap-7">
          <Eyebrow>Generative Engine Optimization · Chennai, India</Eyebrow>

          <h1 className="text-balance text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            Be{" "}
            <span className="font-serif text-5xl italic text-primary sm:text-6xl lg:text-7xl">
              the answer
            </span>
            ,<br />
            not the tenth blue link.
          </h1>

          <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Lumencito is a founder-led Generative Engine Optimization consultancy
            based in Chennai, India. We help businesses make their brand,
            services and expertise easier for AI-assisted search systems such as
            ChatGPT, Gemini and Perplexity to discover, understand and
            accurately cite — then measure how that presence changes across the
            queries that matter.
          </p>

          <p className="-mt-3 max-w-lg text-sm text-foreground/80">
            Starting with{" "}
            <Link
              href="/industries/home-services"
              className="text-primary underline-offset-4 hover:underline"
            >
              local and home-service businesses in Chennai
            </Link>
            , and working with businesses in other industries across India.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href="/contact" size="lg">
              Book a Strategy Call
            </CtaLink>
            <CtaLink
              href="/services"
              variant="secondary"
              size="lg"
              withArrow={false}
            >
              Explore GEO Services
            </CtaLink>
          </div>

          {/* Small, unobtrusive founder profiles */}
          <SocialLinks />

          <dl className="mt-1 grid max-w-lg grid-cols-3 gap-x-6 border-t border-border/60 pt-6 text-sm">
            {[
              ["3 engines", "ChatGPT, Gemini, Perplexity"],
              ["Founder-led", "Direct line to who does the work"],
              ["Baseline first", "Measured before anything changes"],
            ].map(([term, desc]) => (
              <div key={term} className="flex flex-col gap-0.5">
                <dt className="font-serif text-2xl text-primary">{term}</dt>
                <dd className="text-xs leading-snug text-muted-foreground">
                  {desc}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <AnswerCard />
        </div>
      </div>
    </section>
  )
}
