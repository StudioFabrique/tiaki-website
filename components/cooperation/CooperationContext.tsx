import { CheckCircle2, Handshake, Info } from "lucide-react"

import { Container } from "@/components/layout/Container"
import type { CooperationContextContent } from "@/lib/cooperation/types"

type CooperationContextProps = {
  content: CooperationContextContent
}

const countryStyles = {
  france: "bg-tiaki-green/10",
  spain: "bg-tiaki-orange/10",
} as const

const countryFlags = {
  france: "🇫🇷",
  spain: "🇪🇸",
} as const

export function CooperationContext({ content }: CooperationContextProps) {
  return (
    <section
      aria-labelledby="cooperation-context-title"
      className="py-10 sm:py-12"
    >
      <Container>
        {/* Section header */}
        <div className="mx-auto max-w-4xl text-center">
          <h2
            id="cooperation-context-title"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        {/* Countries */}
        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2">
          {(["france", "spain"] as const).map((country) => {
            const item = content.countries[country]

            return (
              <article
                key={country}
                className={`rounded-3xl p-6 sm:p-8 ${countryStyles[country]}`}
              >
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    data-a11y-decorative-media
                    className="text-3xl"
                  >
                    {countryFlags[country]}
                  </span>

                  <h3 className="font-heading text-2xl font-bold">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-5 leading-7 text-muted-foreground">
                  {item.description}
                </p>

                <ul className="mt-6 space-y-4">
                  {item.strengths.map((strength, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 size-5 shrink-0 text-foreground/70"
                      />
                      <span className="leading-6">{strength}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        {/* Convergence illustration */}
        <div
          aria-hidden="true"
          data-a11y-decorative-media
          className="mx-auto hidden h-24 max-w-6xl md:block"
        >
          <svg
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="h-full w-full text-tiaki-blue"
          >
            <path
              d="M250 0 V20 Q250 50 280 50 H470 Q500 50 500 80 V100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M750 0 V20 Q750 50 720 50 H530 Q500 50 500 80 V100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Complementarity */}
        <div className="mx-auto mt-6 max-w-6xl rounded-3xl bg-tiaki-blue/20 px-6 py-10 text-center sm:px-12 md:mt-0">
          <Handshake
            aria-hidden="true"
            data-a11y-decorative-media
            className="mx-auto mb-6 size-12"
            strokeWidth={1.5}
          />

          <h3 className="font-heading text-2xl font-bold sm:text-3xl">
            {content.complementarity.title}
          </h3>

          <p className="mx-auto mt-4 max-w-3xl leading-7 text-muted-foreground">
            {content.complementarity.description}
          </p>
        </div>

        {/* Editorial note */}
        <div className="mx-auto mt-6 flex max-w-6xl items-start gap-3 text-sm leading-6 text-muted-foreground">
          <Info
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
          />
          <p>{content.note}</p>
        </div>
      </Container>
    </section>
  )
}