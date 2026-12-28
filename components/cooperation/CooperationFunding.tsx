import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import { Container } from "@/components/layout/Container"
import type { CooperationFundingContent } from "@/lib/cooperation/types"

type CooperationFundingProps = {
  content: CooperationFundingContent
  logoSrc: string
}

export function CooperationFunding({
  content,
  logoSrc,
}: CooperationFundingProps) {
  return (
    <section
      aria-labelledby="cooperation-funding-title"
      className="bg-muted/60 py-12 sm:py-12"
    >
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2
            id="cooperation-funding-title"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-7xl items-center gap-8 rounded-3xl border bg-background p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:p-14">

          {/* Institutional logo */}
          <div className="rounded-2xl bg-white p-8">
            <div className="relative mx-auto aspect-[2/1] w-full max-w-[420px]">
              <Image
                src={logoSrc}
                alt={content.programme.name}
                fill
                sizes="(min-width: 1024px) 420px, 80vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* Programme information */}
          <div>
            <h3 className="font-heading text-2xl font-bold sm:text-3xl">
              {content.programme.name}
            </h3>

            <p className="mt-4 leading-7 text-muted-foreground">
              {content.programme.description}
            </p>

            <a
              href={content.programme.websiteUrl}
              data-a11y-text-link
              className="mt-6 inline-flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
            >
              {content.programme.websiteLinkLabel}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4"
              />
            </a>

            {/* European funding */}
            <div className="mt-8 border-t border-border pt-8">
              <h4 className="font-heading text-xl font-bold">
                {content.funding.title}
              </h4>

              <p className="mt-3 leading-7 text-muted-foreground">
                {content.funding.description}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}