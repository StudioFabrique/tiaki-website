import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/layout/Container"
import { getHomeContent } from "@/lib/content/home"
import { getLocalizedPath, type SiteLocale } from "@/lib/i18n/config"

type HomeHeroProps = {
  locale: SiteLocale
}

export function HomeHero({ locale }: HomeHeroProps) {
  const { hero } = getHomeContent(locale)

  return (
    <section className="pt-4 sm:pt-6">
      <Container>
        <div className="overflow-hidden rounded-[2rem] bg-tiaki-blue/35">
          <div
            data-a11y-layout="split"
            className="grid lg:min-h-[480px] lg:grid-cols-[60%_40%]"
          >
            {/* Content */}
            <div className="order-2 flex min-w-0 items-center p-7 sm:p-10 lg:order-1 lg:p-14">
              <div className="max-w-3xl min-w-0">
                 <h1 className="max-w-full font-heading text-3xl leading-[1.2] font-bold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl xl:text-6xl">
                  T-IA-KI,
                </h1>
                <h1 className="max-w-full font-heading text-3xl leading-[1] font-bold tracking-[-0.04em] text-foreground sm:text-4xl lg:text-5xl xl:text-6xl">
                  {hero.title}
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {hero.description}
                </p>

                <div className="mt-8">
                  <Link
                    href={getLocalizedPath("understanding", locale)}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-7 font-heading text-sm font-semibold text-background transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    {hero.primaryCta}

                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Illustration */}
            <div
              data-a11y-decorative-media
              className="relative order-1 min-h-[280px] overflow-hidden sm:min-h-[340px] lg:order-2 lg:min-h-0"
            >
              <Image
                data-a11y-grayscale-image
                data-a11y-decorative-image
                src="/images/photos/hero-caregiver.jpg"
                alt="Une aidante accompagnant une personne au quotidien"
                fill
                priority
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
