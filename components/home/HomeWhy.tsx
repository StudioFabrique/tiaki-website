import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/layout/Container"
import { getHomeContent } from "@/lib/content/home"
import { getLocalizedPath, type SiteLocale } from "@/lib/i18n/config"

type HomeWhyProps = {
  locale: SiteLocale
}

export function HomeWhy({ locale }: HomeWhyProps) {
  const { why } = getHomeContent(locale)

  return (
    <section id="pourquoi" className="py-4 sm:py-6">
      <Container>
        <div
          data-a11y-layout="split"
          className="grid items-center gap-6 rounded-[2rem] bg-tiaki-green/10 p-6 sm:grid-cols-[180px_minmax(0,1fr)] sm:p-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10"
        >
          {/* Illustration */}
          <div
            data-a11y-decorative-media
            className="relative h-40 overflow-hidden rounded-2xl sm:h-44"
          >
            <Image
              data-a11y-grayscale-image
              data-a11y-decorative-image
              src="/images/pictos/picto-1.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 220px, (min-width: 640px) 180px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="min-w-0">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {why.title}
            </h2>

            <p className="mt-3 text-base leading-7 text-muted-foreground">
              {why.description}
            </p>

            <p className="mt-2 text-base leading-7 text-foreground">
              {why.note}
            </p>

            <div className="mt-5 flex sm:justify-end">
              <Link
                data-a11y-text-link
                href={getLocalizedPath("caregiver", locale)}
                className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-foreground underline-offset-4 hover:underline"
              >
                {why.aboutCta}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}