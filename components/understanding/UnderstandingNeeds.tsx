import Image from "next/image"
import {
  BookOpen,
  ShieldCheck,
  HeartHandshake,
  GraduationCap,
  Network,
  Coffee,
} from "lucide-react"

import { Container } from "@/components/layout/Container"
import type { UnderstandingNeedsContent } from "@/lib/understanding/types"

type UnderstandingNeedsProps = {
  content: UnderstandingNeedsContent
}

const needVisuals = {
  information: {
    icon: BookOpen,
    style: "bg-tiaki-green/10 text-tiaki-green",
  },
  rights: {
    icon: ShieldCheck,
    style: "bg-tiaki-blue/15 text-foreground",
  },
  emotionalSupport: {
    icon: HeartHandshake,
    style: "bg-tiaki-orange/15 text-foreground",
  },
  training: {
    icon: GraduationCap,
    style: "bg-tiaki-green/10 text-tiaki-green",
  },
  coordination: {
    icon: Network,
    style: "bg-tiaki-blue/15 text-foreground",
  },
  respite: {
    icon: Coffee,
    style: "bg-tiaki-orange/15 text-foreground",
  },
} as const

export function UnderstandingNeeds({ content }: UnderstandingNeedsProps) {
  const needKeys = Object.keys(needVisuals) as (
    keyof typeof needVisuals
  )[]

  return (
    <section
      id="needs"
      aria-labelledby="needs-title"
      className="bg-muted py-16 sm:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Introduction */}
          <div>
            <h2
              id="needs-title"
              className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {content.title}
            </h2>

            <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {content.description}
            </p>

            <div
              data-a11y-decorative-media
              className="relative mx-auto my-10 h-64 w-full max-w-sm sm:h-80"
            >
              <Image
                src="/images/pictos/picto-1.png"
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 384px"
                className="object-contain"
              />
            </div>

            <div className="mt-8 rounded-2xl bg-tiaki-green/10 p-6 sm:p-8">
              <h3 className="font-heading text-xl font-bold">
                {content.projectApproach.title}
              </h3>

              <p className="mt-4 leading-7 text-muted-foreground">
                {content.projectApproach.description}
              </p>
            </div>
          </div>

          {/* Needs list */}
          <ul className="divide-y divide-border">
            {needKeys.map((key) => {
              const item = content.items[key]
              const visual = needVisuals[key]
              const Icon = visual.icon

              return (
                <li
                  key={key}
                  className="flex items-start gap-5 py-6 first:pt-0 last:pb-0"
                >
                  <div
                    data-a11y-decorative-media
                    className={`flex size-14 shrink-0 items-center justify-center rounded-xl ${visual.style}`}
                  >
                    <Icon
                      className="size-7"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-heading text-lg font-bold sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </Container>
    </section>
  )
}