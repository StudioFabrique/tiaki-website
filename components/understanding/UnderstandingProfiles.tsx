import {
  HeartHandshake,
  Baby,
  UsersRound,
  GraduationCap,
  Info,
} from "lucide-react"

import { Container } from "@/components/layout/Container"
import type { UnderstandingProfilesContent } from "@/lib/understanding/types"

type UnderstandingProfilesProps = {
  content: UnderstandingProfilesContent
}

const profileVisuals = {
  partners: {
    icon: HeartHandshake,
    className: "bg-tiaki-green/10 text-tiaki-green",
  },
  parents: {
    icon: Baby,
    className: "bg-tiaki-blue/15 text-foreground",
  },
  adultChildren: {
    icon: UsersRound,
    className: "bg-tiaki-blue/15 text-foreground",
  },
  youngCaregivers: {
    icon: GraduationCap,
    className: "bg-tiaki-orange/15 text-foreground",
  },
} as const

export function UnderstandingProfiles({ content }: UnderstandingProfilesProps) {
  return (
    <section
      id="profiles"
      aria-labelledby="understanding-profiles-title"
      className="bg-background py-16 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="understanding-profiles-title"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {(
            Object.keys(profileVisuals) as Array<keyof typeof profileVisuals>
          ).map((key) => {
            const profile = content.items[key]
            const { icon: Icon, className } = profileVisuals[key]

            return (
              <article
                key={key}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div
                  data-a11y-decorative-media
                  className={`flex h-40 items-center justify-center sm:h-48 ${className}`}
                >
                  <Icon
                    className="size-20"
                    aria-hidden="true"
                    strokeWidth={1.5}
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="font-heading text-xl font-bold sm:text-2xl">
                    {profile.title}
                  </h3>

                  <p className="mt-4 leading-7 text-muted-foreground">
                    {profile.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-8 flex items-start gap-4 rounded-2xl bg-primary/10 p-6">
          <Info
            className="mt-1 size-6 shrink-0 text-primary"
            aria-hidden="true"
          />

          <p className="leading-7 text-foreground">
            {content.note}
          </p>
        </div>
      </Container>
    </section>
  )
}