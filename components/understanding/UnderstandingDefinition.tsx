import Link from "next/link"
import type { SiteLocale } from "@/lib/i18n/config"

import {
  HandHeart,
  Stethoscope,
  HeartHandshake,
  CalendarDays,
  ClipboardList,
  House,
  Users,
  Network,
  ArrowRight,
  BookOpen,
} from "lucide-react"

import { Container } from "@/components/layout/Container"
import type { UnderstandingDefinitionContent } from "@/lib/understanding/types"
import { UnderstandingGlossaryLinks } from "@/components/understanding/UnderstandingGlossaryLinks"

type UnderstandingDefinitionProps = {
  locale: SiteLocale
  content: UnderstandingDefinitionContent
  glossaryHref: string
}

const activityIcons = {
  emotionalSupport: HeartHandshake,
  organization: CalendarDays,
  administrativeSupport: ClipboardList,
  dailySupport: House,
  accompaniment: Users,
  coordination: Network,
} as const

export function UnderstandingDefinition({
  locale,
  content,
  glossaryHref,
}: UnderstandingDefinitionProps) {
  const roles = [
    { ...content.caregiver, icon: HandHeart },
    { ...content.professional, icon: Stethoscope },
  ]

  return (
    <section
      id="definition"
      aria-labelledby="understanding-definition-title"
      className="bg-muted py-16 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="understanding-definition-title"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        {/* Les deux rôles */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {roles.map(({ title, description, icon: Icon }, index) => (
            <article
              key={index}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8"
            >
              <div className="mb-5 inline-flex rounded-xl bg-primary/10 p-3">
                <Icon className="size-7 text-primary" aria-hidden="true" />
              </div>

              <h3 className="font-heading text-xl font-bold">{title}</h3>

              <p className="mt-3 leading-7 text-muted-foreground">
                {description}
              </p>
            </article>
          ))}
        </div>

        {/* Les formes d'accompagnement */}
        <h3 className="mt-16 text-center font-heading text-2xl font-bold sm:text-3xl">
          {content.activitiesTitle}
        </h3>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(
            Object.keys(activityIcons) as Array<keyof typeof activityIcons>
          ).map((key) => {
            const Icon = activityIcons[key]
            const activity = content.activities[key]

            return (
              <article
                key={key}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <Icon className="size-8 text-primary" aria-hidden="true" />

                <h4 className="mt-4 font-heading text-lg font-bold">
                  {activity.title}
                </h4>

                <p className="mt-3 leading-7 text-muted-foreground">
                  {activity.description}
                </p>
              </article>
            )
          })}
        </div>

        {/* Lien vers le Glossaire */}
        <UnderstandingGlossaryLinks
          locale={locale}
          title={content.glossary.title}
          description={content.glossary.description}
          glossaryHref={glossaryHref}
        />
        <div className="mt-10 flex justify-center">
          <Link
            href={glossaryHref}
            data-a11y-text-link
            className="inline-flex items-center gap-3 font-medium text-foreground hover:underline"
          >
            <BookOpen className="size-5 shrink-0" aria-hidden="true" />
            <span>{content.glossaryLinkLabel}</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  )
}
