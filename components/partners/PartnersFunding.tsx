import Image from "next/image"
import {
  ArrowUpRight,
  Wallet,
  ChartPie,
  CalendarDays,
} from "lucide-react"

import { Container } from "@/components/layout/Container"

import type { SiteLocale } from "@/lib/i18n/config"
import type { PartnersFundingContent } from "@/lib/partners/types"

type PartnersFundingProps = {
  content: PartnersFundingContent
  locale: SiteLocale
}

export function PartnersFunding({
  content,
  locale,
}: PartnersFundingProps) {
  const numberLocale = locale === "fr" ? "fr-FR" : "es-ES"

  const budget = new Intl.NumberFormat(numberLocale, {
    style: "currency",
    currency: content.budget.currency,
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(content.budget.total)

  const fundingRate = new Intl.NumberFormat(numberLocale, {
    style: "percent",
    maximumFractionDigits: 2,
  }).format(content.budget.coFundingRate / 100)

  const period = `${content.period.startDate.slice(0, 4)}–${content.period.endDate.slice(0, 4)}`

  const statistics = [
    {
      id: "budget",
      value: budget,
      label: content.labels.totalBudget,
      icon: Wallet,
    },
    {
      id: "funding",
      value: fundingRate,
      label: content.labels.europeanFunding,
      icon: ChartPie,
    },
    {
      id: "period",
      value: period,
      label: content.labels.duration,
      icon: CalendarDays,
    },
  ]

  return (
    <section
      aria-labelledby="partners-funding-title"
      className="py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="partners-funding-title"
            className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        {/* Funding indicators */}
        <dl className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-14">
          {statistics.map((statistic) => {
            const Icon = statistic.icon

            return (
              <div
                key={statistic.id}
                className="flex flex-col items-center rounded-[2rem] border bg-muted/40 p-8 text-center lg:p-10"
              >
                <Icon
                  aria-hidden="true"
                  className="size-8 text-primary"
                />

                <dt className="mt-5 font-heading text-base font-medium text-muted-foreground">
                  {statistic.label}
                </dt>

                <dd className="mt-3 font-heading text-4xl font-bold tracking-tight text-primary lg:text-5xl">
                  {statistic.value}
                </dd>
              </div>
            )
          })}
        </dl>

        {/* European programme */}
        <article className="mt-6 overflow-hidden rounded-[2rem] border bg-background lg:mt-8">
          <div className="grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:p-14">

            {/* POCTEFA logo */}
            <div className="flex items-center justify-center rounded-[1.5rem] bg-white p-8">
              <div className="relative h-32 w-full max-w-[360px] sm:h-40">
                <Image
                  src="/images/logos/poctefa.png"
                  alt={content.programme.name}
                  fill
                  sizes="360px"
                  className="object-contain"
                  data-a11y-grayscale-image
                />
              </div>
            </div>

            {/* Programme description */}
            <div>
              <h3 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {content.programme.name}
              </h3>

              <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
                {content.programme.description}
              </p>

              <a
                href={content.programme.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-a11y-text-link
                className="mt-6 inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
              >
                {content.programme.websiteLinkLabel}

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4"
                />
              </a>
            </div>
          </div>

          {/* Mandatory funding statement */}
          <div className="border-t bg-muted/30 px-7 py-6 sm:px-10 lg:px-14">
            <p className="text-sm leading-6 text-muted-foreground">
              {content.fundingStatement}
            </p>
          </div>
        </article>
      </Container>
    </section>
  )
}