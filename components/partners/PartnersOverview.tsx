import { Globe, MapPin, UsersRound } from "lucide-react"

import { Container } from "@/components/layout/Container"
import type {
  Partners,
  PartnersOverviewContent,
} from "@/lib/partners/types"

type PartnersOverviewProps = {
  content: PartnersOverviewContent
  partners: Partners
}

export function PartnersOverview({
  content,
  partners,
}: PartnersOverviewProps) {
  const statistics = [
    {
      id: "partners",
      value: partners.length,
      label: content.labels.partners,
      icon: UsersRound,
      className: "bg-tiaki-green/10",
    },
    {
      id: "countries",
      value: new Set(partners.map((partner) => partner.country)).size,
      label: content.labels.countries,
      icon: Globe,
      className: "bg-tiaki-blue/20",
    },
    {
      id: "regions",
      value: new Set(partners.map((partner) => partner.regionId)).size,
      label: content.labels.regions,
      icon: MapPin,
      className: "bg-tiaki-orange/10",
    },
  ]

  return (
    <section
      aria-labelledby="partners-overview-title"
      className="py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="partners-overview-title"
            className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-14">
          {statistics.map((statistic) => {
            const Icon = statistic.icon

            return (
              <div
                key={statistic.id}
                className={`flex flex-col items-center rounded-[2rem] p-8 text-center sm:p-10 lg:p-12 ${statistic.className}`}
              >
                <Icon
                  aria-hidden="true"
                  className="size-8 text-foreground sm:size-10"
                />

                <dt className="mt-4 font-heading text-lg font-semibold text-foreground sm:text-xl">
                  {statistic.label}
                </dt>

                <dd className="order-first mb-5 font-heading text-6xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl">
                  {statistic.value}
                </dd>
              </div>
            )
          })}
        </dl>
      </Container>
    </section>
  )
}