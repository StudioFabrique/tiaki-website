import { PageBanner } from "@/components/shared/PageBanner"
import type { PartnersHeroContent } from "@/lib/partners/types"

type PartnersHeroProps = {
  content: PartnersHeroContent
}

export function PartnersHero({ content }: PartnersHeroProps) {
  return (
    <PageBanner
      title={content.title}
      description={content.description}
      image={content.image}
      titleId="partners-page-title"
    />
  )
}