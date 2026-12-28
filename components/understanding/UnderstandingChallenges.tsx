import {
  BatteryLow,
  Brain,
  UsersRound,
  CalendarClock,
  Files,
  HandHeart,
  Clock,
  Info,
} from "lucide-react"

import { Container } from "@/components/layout/Container"
import type { UnderstandingChallengesContent } from "@/lib/understanding/types"

type UnderstandingChallengesProps = {
  content: UnderstandingChallengesContent
}

const challengeVisuals = {
  physicalFatigue: {
    icon: BatteryLow,
    style: "bg-tiaki-green/10 text-tiaki-green",
  },
  mentalLoad: {
    icon: Brain,
    style: "bg-tiaki-blue/15 text-foreground",
  },
  socialIsolation: {
    icon: UsersRound,
    style: "bg-tiaki-orange/15 text-foreground",
  },
  workLifeBalance: {
    icon: CalendarClock,
    style: "bg-tiaki-green/10 text-tiaki-green",
  },
  administrativeComplexity: {
    icon: Files,
    style: "bg-tiaki-blue/15 text-foreground",
  },
  lackOfSupport: {
    icon: HandHeart,
    style: "bg-tiaki-orange/15 text-foreground",
  },
} as const

export function UnderstandingChallenges({
  content,
}: UnderstandingChallengesProps) {
  const challengeKeys = Object.keys(challengeVisuals) as (
    keyof typeof challengeVisuals
  )[]

  return (
    <section
      id="challenges"
      aria-labelledby="challenges-title"
      className="bg-background py-16 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="challenges-title"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {challengeKeys.map((key) => {
            const item = content.items[key]
            const visual = challengeVisuals[key]
            const Icon = visual.icon

            return (
              <article
                key={key}
                className="rounded-2xl border border-border p-6 sm:p-8"
              >
                <div
                  data-a11y-decorative-media
                  className={`mb-6 flex size-14 items-center justify-center rounded-xl ${visual.style}`}
                >
                  <Icon
                    className="size-7"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-heading text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>

        <div className="mt-8 flex flex-col gap-6 rounded-2xl bg-tiaki-blue/15 p-8 sm:flex-row sm:items-start sm:p-10">
          <div
            data-a11y-decorative-media
            className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-tiaki-blue/25"
          >
            <Clock
              className="size-8"
              aria-hidden="true"
            />
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold sm:text-2xl">
              {content.respite.title}
            </h3>

            <p className="mt-4 leading-7 text-muted-foreground">
              {content.respite.description}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-3">
          <Info
            className="mt-0.5 size-5 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />

          <p className="text-sm leading-6 text-muted-foreground">
            {content.note}
          </p>
        </div>
      </Container>
    </section>
  )
}