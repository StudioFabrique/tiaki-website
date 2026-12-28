import { PageBanner } from "@/components/shared/PageBanner"
import type { CooperationHeroContent } from "@/lib/cooperation/types"

type CooperationHeroProps = {
  content: CooperationHeroContent
}

export function CooperationHero({ content }: CooperationHeroProps) {
  return (
    <PageBanner
      title={content.title}
      description={content.description}
      image={content.image}
      titleId="cooperation-page-title"
    />
  )
}