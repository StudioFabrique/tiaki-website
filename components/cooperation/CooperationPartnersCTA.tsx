import Link from "next/link"
import { ArrowRight, Network } from "lucide-react"

import { Container } from "@/components/layout/Container"
import { getLocalizedPath } from "@/lib/i18n/config"

import type { SiteLocale } from "@/lib/i18n/config"
import type { CooperationPartnersCTAContent } from "@/lib/cooperation/types"

type CooperationPartnersCTAProps = {
  content: CooperationPartnersCTAContent
  locale: SiteLocale
}

export function CooperationPartnersCTA({
  content,
  locale,
}: CooperationPartnersCTAProps) {
  return (
    <section
      aria-labelledby="cooperation-partners-title"
      className="py-10 sm:py-12"
    >
      <Container>
        <div
          data-a11y-layout="split"
          className="mx-auto grid max-w-7xl items-center gap-8 rounded-3xl bg-tiaki-green/10 p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:p-16"
        >
          {/* Content */}
          <div>
            <h2
              id="cooperation-partners-title"
              className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            >
              {content.title}
            </h2>

            <p className="mt-6 max-w-2xl leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {content.description}
            </p>

            <Link
              href={getLocalizedPath("partners", locale)}
              data-a11y-text-link
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 motion-reduce:transition-none"
            >
              {content.ctaLabel}

              <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </div>

          {/* Decorative illustration */}
          <div
            aria-hidden="true"
            data-a11y-decorative-media
            className="hidden items-center justify-center lg:flex"
          >
            <div className="flex aspect-square w-full max-w-[280px] items-center justify-center rounded-full bg-tiaki-green/10">
              <div className="flex size-48 items-center justify-center rounded-full bg-tiaki-orange/10">
                <div className="flex size-28 items-center justify-center rounded-full bg-tiaki-blue/10">
                  <Network className="size-38 text-primary" strokeWidth={1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
