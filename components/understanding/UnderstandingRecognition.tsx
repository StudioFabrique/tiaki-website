import { ArrowUpRight, Info, Scale } from "lucide-react"

import { Container } from "@/components/layout/Container"
import type { UnderstandingRecognitionContent } from "@/lib/understanding/types"

type UnderstandingRecognitionProps = {
  content: UnderstandingRecognitionContent
}

const countryVisuals = {
  france: {
    flag: "🇫🇷",
    background: "bg-tiaki-green/10",
  },
  spain: {
    flag: "🇪🇸",
    background: "bg-tiaki-orange/10",
  },
} as const

export function UnderstandingRecognition({
  content,
}: UnderstandingRecognitionProps) {
  return (
    <section
      id="recognition"
      aria-labelledby="recognition-title"
      className="bg-background py-16 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="recognition-title"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {(["france", "spain"] as const).map((country) => {
            const item = content.countries[country]
            const visual = countryVisuals[country]

            return (
              <article
                key={country}
                className="flex flex-col overflow-hidden rounded-2xl border border-border"
              >
                <div
                  className={`flex items-center gap-4 p-6 sm:p-8 ${visual.background}`}
                >
                  <span
                    aria-hidden="true"
                    data-a11y-decorative-media
                    className="text-4xl"
                  >
                    {visual.flag}
                  </span>

                  <h3 className="font-heading text-2xl font-bold">
                    {item.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col divide-y divide-border px-6 sm:px-8">
                  {/* Terminology */}
                  <div className="py-6">
                    <h4 className="font-heading text-lg font-bold">
                      {item.terminology.title}
                    </h4>

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.terminology.terms.map((term) => (
                        <li
                          key={term}
                          lang={country === "france" ? "fr" : "es"}
                          className="rounded-full bg-muted px-4 py-2 text-sm"
                        >
                          {term}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Definition and recognition */}
                  {[item.definition, item.recognition].map(
                    (block, index) => (
                      <div key={index} className="py-6">
                        <h4 className="font-heading text-lg font-bold">
                          {block.title}
                        </h4>

                        <p className="mt-3 leading-7 text-muted-foreground">
                          {block.description}
                        </p>
                      </div>
                    )
                  )}

                  {/* Legal references */}
                  <div className="mt-auto py-6">
                    <div className="flex items-center gap-3">
                      <Scale
                        aria-hidden="true"
                        className="size-5"
                      />

                      <h4 className="font-heading text-lg font-bold">
                        {item.legalFramework.title}
                      </h4>
                    </div>

                    <ul className="mt-4 space-y-3">
                      {item.legalFramework.references.map(
                        (reference) => (
                          <li
                            key={reference.url}
                            className="rounded-xl bg-muted p-4"
                          >
                            <p
                              lang={country === "france" ? "fr" : "es"}
                              className="font-medium"
                            >
                              {reference.title}
                            </p>

                            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                              {reference.description}
                            </p>

                            <a
                              href={reference.url}
                              aria-label={`${content.sourceLinkLabel} — ${reference.title}`}
                              data-a11y-text-link
                              className="mt-3 inline-flex items-center gap-2 text-sm text-primary hover:underline"
                            >
                              {content.sourceLinkLabel}

                              <ArrowUpRight
                                aria-hidden="true"
                                className="size-4"
                              />
                            </a>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-8 flex items-start gap-3">
          <Info
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0 text-muted-foreground"
          />

          <p className="text-sm leading-6 text-muted-foreground">
            {content.note}
          </p>
        </div>
      </Container>
    </section>
  )
}