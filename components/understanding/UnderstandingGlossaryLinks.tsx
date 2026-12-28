import Link from "next/link"
import { BookOpen, ArrowRight } from "lucide-react"

import type { SiteLocale } from "@/lib/i18n/config"

import frGlossary from "@/content/fr/glossary.json"
import esGlossary from "@/content/es/glossary.json"

type UnderstandingGlossaryLinksProps = {
  locale: SiteLocale
  title: string
  description: string
  glossaryHref: string
}

const termIds = [
  "aidant",
  "aidant-proche",
  "aidant-familial",
  "personne-aidee",
  "personne-accompagnee",
  "professionnel-sante",
] as const

export function UnderstandingGlossaryLinks({
  locale,
  title,
  description,
  glossaryHref,
}: UnderstandingGlossaryLinksProps) {
  const glossary = locale === "fr" ? frGlossary : esGlossary

  const terms = termIds.flatMap((id) => {
    const entry = glossary.entries.find((entry) => entry.id === id)

    return entry ? [entry] : []
  })

  if (terms.length === 0) return null

  return (
    <section
      aria-labelledby="understanding-glossary-title"
      className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="flex items-center gap-3">
        <BookOpen
          className="size-6 shrink-0 text-primary"
          aria-hidden="true"
        />

        <h3
          id="understanding-glossary-title"
          className="font-heading text-xl font-bold sm:text-2xl"
        >
          {title}
        </h3>
      </div>

      <p className="mt-4 leading-7 text-muted-foreground">
        {description}
      </p>

      <ul className="mt-6 flex flex-wrap gap-3">
        {terms.map((entry) => (
          <li key={entry.id} className="max-w-full">
            <Link
              href={`${glossaryHref}#term-${entry.id}`}
              data-a11y-text-link
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:bg-primary/10"
            >
              <span>{entry.term}</span>

              <ArrowRight
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}