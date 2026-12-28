import Image from "next/image"
import { Container } from "@/components/layout/Container"

type PageBannerProps = {
  title: string
  description: string
  image: {
    src: string
    alt: string
  }
  titleId: string
}

export function PageBanner({
  title,
  description,
  image,
  titleId,
}: PageBannerProps) {
  return (
    <section
      aria-labelledby={titleId}
      className="py-6 sm:py-8 lg:py-10"
    >
      <Container>
        <div className="relative isolate flex min-h-[420px] items-end overflow-hidden rounded-[2rem] bg-neutral-900 sm:min-h-[480px] lg:min-h-[560px]">

          {/* Background image */}
          <div
            className="absolute inset-0 -z-10"
            data-a11y-decorative-media={
              image.alt === "" ? true : undefined
            }
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1600px) 1472px, 100vw"
              className="object-cover"
              data-a11y-grayscale-image
            />
          </div>

          {/* Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/60 to-black/20"
          />

          {/* Content */}
          <div className="w-full p-7 sm:p-10 lg:p-14">
            <div className="max-w-4xl">
              <h1
                id={titleId}
                className="font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                {title}
              </h1>

              <p className="mt-6 max-w-3xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
                {description}
              </p>
            </div>
          </div>

        </div>
      </Container>
    </section>
  )
}