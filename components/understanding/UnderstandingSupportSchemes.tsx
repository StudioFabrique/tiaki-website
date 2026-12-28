import Link from "next/link"
import {
  Wallet,
  CalendarClock,
  Coffee,
  GraduationCap,
  Network,
  ChevronDown,
  ArrowRight,
  Info,
} from "lucide-react"

import { Container } from "@/components/layout/Container"
import type { UnderstandingSupportSchemesContent } from "@/lib/understanding/types"

type UnderstandingSupportSchemesProps = {
  content: UnderstandingSupportSchemesContent
  resourcesHref: string
}

const categoryVisuals = {
  financialSupport: Wallet,
  workLifeBalance: CalendarClock,
  respite: Coffee,
  training: GraduationCap,
  information: Network,
} as const

const countryStyles = {
  france: "bg-tiaki-green/10",
  spain: "bg-tiaki-orange/10",
} as const

export function UnderstandingSupportSchemes({
  content,
  resourcesHref,
}: UnderstandingSupportSchemesProps) {
  const categoryKeys = Object.keys(categoryVisuals) as (
    keyof typeof categoryVisuals
  )[]

  return (
    <section
      id="support-schemes"
      aria-labelledby="support-schemes-title"
      className="bg-muted py-16 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="support-schemes-title"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-5xl space-y-4">
          {categoryKeys.map((key, index) => {
            const category = content.categories[key]
            const Icon = categoryVisuals[key]

            return (
              <details
                key={key}
                open={index === 0}
                className="group overflow-hidden rounded-2xl border border-border bg-background"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:p-6 [&::-webkit-details-marker]:hidden">
                  <div
                    data-a11y-decorative-media
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-tiaki-green/10"
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-6 text-tiaki-green"
                    />
                  </div>

                  <span className="flex-1 font-heading text-lg font-bold">
                    {category.title}
                  </span>

                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>

                <div className="grid gap-6 border-t border-border p-6 md:grid-cols-2 sm:p-8">
                  {(["france", "spain"] as const).map((country) => (
                    <div key={country}>
                      <h3
                        className={`rounded-xl px-5 py-3 font-heading text-xl font-bold ${countryStyles[country]}`}
                      >
                        {content.countryLabels[country]}
                      </h3>

                      <ul className="mt-4 divide-y divide-border">
                        {category[country].map((item, index) => (
                          <li
                            key={`${country}-${index}`}
                            className="py-5 first:pt-2 last:pb-0"
                          >
                            <h4 className="font-heading font-bold">
                              {item.title}
                            </h4>

                            <p className="mt-3 leading-7 text-muted-foreground">
                              {item.description}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            )
          })}

          {/* Methodological note */}
          <div className="flex items-start gap-3 pt-4">
            <Info
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-muted-foreground"
            />

            <p className="text-sm leading-6 text-muted-foreground">
              {content.note}
            </p>
          </div>

          {/* Resources CTA */}
          <div className="mt-10 rounded-2xl bg-tiaki-green/10 p-8 sm:p-10">
            <h3 className="font-heading text-2xl font-bold">
              {content.resources.title}
            </h3>

            <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
              {content.resources.description}
            </p>

            <Link
              href={resourcesHref}
              className="mt-6 inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 motion-reduce:transition-none"
            >
              {content.resourcesLinkLabel}

              <ArrowRight
                aria-hidden="true"
                className="size-5"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}