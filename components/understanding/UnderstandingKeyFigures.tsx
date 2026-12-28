import { ArrowUpRight, Info } from "lucide-react"
import { Container } from "@/components/layout/Container"
import type { UnderstandingKeyFiguresContent } from "@/lib/understanding/types"
import type { SiteLocale } from "@/lib/i18n/config"

type UnderstandingKeyFiguresProps = {
  locale: SiteLocale
  content: UnderstandingKeyFiguresContent
}

const countryStyles = {
  france: {
    background: "bg-tiaki-green/10",
    figure: "text-tiaki-green",
  },
  spain: {
    background: "bg-tiaki-orange/10",
    figure: "text-tiaki-orange",
  },
} as const

export function UnderstandingKeyFigures({
  locale,
  content,
}: UnderstandingKeyFiguresProps) {
  const formatter = new Intl.NumberFormat(locale, {
    notation: "compact",
    compactDisplay: "long",
    maximumFractionDigits: 1,
  })

  return (
    <section
      id="key-figures"
      aria-labelledby="key-figures-title"
      className="bg-muted py-16 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="key-figures-title"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {(["france", "spain"] as const).map((country) => {
            const figure = content.countries[country]
            const styles = countryStyles[country]

            return (
              <article
                key={country}
                className={`flex flex-col rounded-2xl p-8 sm:p-10 ${styles.background}`}
              >
                <h3 className="font-heading text-2xl font-bold">
                  {figure.title}
                </h3>

                <p
                  className={`mt-8 font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl ${styles.figure}`}
                >
                  {formatter.format(figure.value)}
                </p>

                <p className="mt-3 text-xl font-medium">
                  {figure.label}
                </p>

                <p className="mt-5 flex-1 leading-7 text-muted-foreground">
                  {figure.description}
                </p>

                <div className="mt-8 border-t border-border pt-5">
                  <a
                    href={figure.sourceUrl}
                    data-a11y-text-link
                    className="inline-flex items-center gap-2 text-sm text-foreground hover:underline"
                  >
                    {figure.sourceName}
                    <ArrowUpRight
                      className="size-4"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-8 flex items-start gap-3">
          <Info
            className="mt-0.5 size-5 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="text-sm leading-6 text-muted-foreground">
            {content.methodologyNote}
          </p>
        </div>
      </Container>
    </section>
  )
}