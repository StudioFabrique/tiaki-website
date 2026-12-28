import Image from "next/image"

import { Container } from "@/components/layout/Container"
import { getHomeContent } from "@/lib/content/home"
import { getPartnersFallback } from "@/lib/partners/fallback"
import type { SiteLocale } from "@/lib/i18n/config"

type HomeFundingProps = {
  locale: SiteLocale
}

export function HomeFunding({ locale }: HomeFundingProps) {
  const { funding } = getHomeContent(locale)
  const partners = getPartnersFallback(locale)

  return (
    <section className="py-6 sm:py-8 lg:py-10">
      <Container>
        <div className="overflow-hidden rounded-[2rem] border bg-background">
          {/* European funding */}
          <div
            data-a11y-layout="split"
            className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_0.6fr] lg:p-10"
          >
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                {funding.title}
              </h2>

              <p className="mt-4 leading-7 text-muted-foreground">
                {funding.description}
              </p>
            </div>

            <div className="relative h-28 w-full sm:h-32">
              <Image
                data-a11y-grayscale-image
                src="/images/logos/poctefa.png"
                alt="Interreg POCTEFA"
                fill
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* Project partners */}
          <div className="border-t p-6 sm:p-8 lg:p-10">
            <h3 className="font-heading text-2xl font-semibold tracking-tight">
              {funding.partnersTitle}
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="flex items-center justify-center p-2"
                >
                  <div className="relative h-16 w-full">
                    <Image
                      data-a11y-grayscale-image
                      src={partner.logo}
                      alt={partner.name}
                      fill
                      sizes="(min-width: 1280px) 10vw, 30vw"
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}