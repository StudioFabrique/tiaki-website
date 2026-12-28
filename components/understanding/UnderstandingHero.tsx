import Image from "next/image"
import Link from "next/link"
import { Container } from "@/components/layout/Container"

type UnderstandingHeroProps = {
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
}

export function UnderstandingHero({
  title,
  description,
  ctaLabel,
  ctaHref,
}: UnderstandingHeroProps) {
  return (
    <section
      aria-labelledby="understanding-page-title"
      className="pt-12 pb-14 sm:pt-16 sm:pb-20"
    >
      <Container>
        <div
          data-a11y-layout="split"
          className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
        >
          {/* Contenu éditorial */}
          <div className="min-w-0 text-center lg:text-left">
            <h1
              id="understanding-page-title"
              className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {title}
            </h1>

            <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {description}
            </p>

            <div className="mt-8">
              <Link
                href={ctaHref}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {ctaLabel}
              </Link>
            </div>
          </div>

          {/* Illustration décorative */}
          <div
            data-a11y-decorative-media
            className="relative aspect-[4/3] w-full max-w-xl justify-self-center"
          >
            <Image
              src="/images/pictos/picto-1.png"
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-contain"
              data-a11y-grayscale-image
            />
          </div>
        </div>
      </Container>
    </section>
  )
}