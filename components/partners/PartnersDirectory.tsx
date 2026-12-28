import { Container } from "@/components/layout/Container"
import { PartnersAccordion } from "./PartnersAccordion"

import type {
  Partners,
  PartnersDirectoryContent,
} from "@/lib/partners/types"

type PartnersDirectoryProps = {
  content: PartnersDirectoryContent
  partners: Partners
}

export function PartnersDirectory({
  content,
  partners,
}: PartnersDirectoryProps) {
  return (
    <section
      aria-labelledby="partners-directory-title"
      className="py-12 sm:py-16 lg:py-20"
      data-debug-directory={partners.length}
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="partners-directory-title"
            className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
          <PartnersAccordion
            partners={partners}
            content={content}
          />
        </div>
      </Container>
    </section>
  )
}