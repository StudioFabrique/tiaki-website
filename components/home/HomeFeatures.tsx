import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/layout/Container"
import { getHomeContent } from "@/lib/content/home"
import { getLocalizedPath, type SiteLocale } from "@/lib/i18n/config"

type HomeFeaturesProps = {
  locale: SiteLocale
}

const featureStyles = [
  {
    route: "health",
    className: "bg-tiaki-orange/15",
    image: "/images/pictos/picto-5-orange.png",
  },
  {
    route: "rights",
    className: "bg-tiaki-green/10",
    image: "/images/pictos/picto-6.png",
  },
  {
    route: "platform",
    className: "bg-tiaki-blue/30",
    image: "/images/pictos/picto-4.png",
  },
] as const

export function HomeFeatures({ locale }: HomeFeaturesProps) {
  const { features } = getHomeContent(locale)

  return (
    <section className="py-8 sm:py-10 lg:py-12">
      <Container>
        <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {features.title}
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featureStyles.map((style) => {
            const item = features.items[style.route]

            return (
              <article
                key={style.route}
                data-a11y-layout="card"
                className={`flex flex-col overflow-hidden rounded-[2rem] border border-border p-6 sm:p-8 ${style.className}`}
              >
                <h3 className="font-heading text-2xl font-bold tracking-tight text-foreground">
                  {item.title}
                </h3>

                {/* Illustration */}
                <div
                  data-a11y-decorative-media
                  className="relative my-6 h-44 sm:h-52"
                >
                  <Image
                    data-a11y-decorative-image
                    data-a11y-grayscale-image
                    src={style.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    className="object-contain"
                  />
                </div>

                <p className="leading-7 text-muted-foreground">
                  {item.description}
                </p>

                {/* Link */}
                <div className="mt-auto pt-6">
                  <Link
                    data-a11y-text-link
                    href={getLocalizedPath(style.route, locale)}
                    className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-foreground underline-offset-4 hover:underline"
                  >
                    {item.cta}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4"
                    />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}