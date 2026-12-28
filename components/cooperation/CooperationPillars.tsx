import {
  BookOpen,
  ArrowLeftRight,
  UsersRound,
  BrainCircuit,
} from "lucide-react"

import { Container } from "@/components/layout/Container"
import type { CooperationPillarsContent } from "@/lib/cooperation/types"

type CooperationPillarsProps = {
  content: CooperationPillarsContent
}

const pillarConfig = {
  knowledgeSharing: {
    icon: BookOpen,
    className: "bg-tiaki-green/10 lg:col-span-3",
  },
  bestPractices: {
    icon: ArrowLeftRight,
    className: "bg-tiaki-blue/20 lg:col-span-2",
  },
  coCreation: {
    icon: UsersRound,
    className: "bg-tiaki-orange/10 lg:col-span-2",
  },
  digitalInnovation: {
    icon: BrainCircuit,
    className: "bg-muted lg:col-span-3",
  },
} as const

const pillarKeys = [
    "knowledgeSharing",
    "bestPractices",
    "coCreation",
    "digitalInnovation",
] as const

export function CooperationPillars({
  content,
}: CooperationPillarsProps) {
  return (
    <section
      aria-labelledby="cooperation-pillars-title"
      className="py-10 sm:py-12"
    >
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2
            id="cooperation-pillars-title"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-5">
          {pillarKeys.map((key) => {
            const item = content.items[key]
            const config = pillarConfig[key]
            const Icon = config.icon

            return (
              <article
                key={key}
                className={`flex min-h-[260px] flex-col justify-between rounded-3xl p-7 sm:p-10 ${config.className}`}
              >
                <div
                  data-a11y-decorative-media
                  aria-hidden="true"
                  className="mb-8 flex size-16 items-center justify-center rounded-2xl bg-background/70"
                >
                  <Icon
                    className="size-8"
                    strokeWidth={1.5}
                  />
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}