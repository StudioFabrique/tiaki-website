import { Microscope, HeartHandshake, Laptop, GraduationCap } from "lucide-react"

import { Container } from "@/components/layout/Container"
import { CollaborationGraph } from "@/components/partners/CollaborationGraph"

import type { PartnersCollaborationContent } from "@/lib/partners/types"

type PartnersCollaborationProps = {
  content: PartnersCollaborationContent
}

const expertiseAreas = [
  {
    id: "research",
    icon: Microscope,
    className: "bg-tiaki-blue/20 text-foreground",
  },
  {
    id: "care",
    icon: HeartHandshake,
    className: "bg-tiaki-green/10 text-foreground",
  },
  {
    id: "technology",
    icon: Laptop,
    className: "bg-tiaki-blue/20 text-foreground",
  },
  {
    id: "training",
    icon: GraduationCap,
    className: "bg-tiaki-orange/10 text-foreground",
  },
] as const

export function PartnersCollaboration({ content }: PartnersCollaborationProps) {
  return (
    <section
      aria-labelledby="partners-collaboration-title"
      className="py-8 sm:py-10 lg:py-12"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="partners-collaboration-title"
            className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        <div
          data-a11y-layout="split"
          className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-2 lg:gap-16"
        >
          {/* Collaboration graph */}
          <CollaborationGraph
            items={content.items}
            animationLabels={content.animationLabels}
          />

          {/* Expertise areas */}
          <ul className="divide-y divide-border">
            {expertiseAreas.map((area) => {
              const Icon = area.icon
              const item = content.items[area.id]

              return (
                <li
                  key={area.id}
                  className="flex items-start gap-4 py-6 first:pt-0 last:pb-0 sm:gap-5"
                >
                  <div
                    className={`flex size-12 shrink-0 items-center justify-center rounded-xl sm:size-14 ${area.className}`}
                  >
                    <Icon aria-hidden="true" className="size-6 sm:size-7" />
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-semibold text-foreground sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-base leading-7 text-muted-foreground">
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
