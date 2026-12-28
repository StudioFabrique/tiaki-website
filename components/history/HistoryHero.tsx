import { PageBanner } from "@/components/shared/PageBanner"
import type { HistoryHeroContent } from "@/lib/history/types"

type HistoryHeroProps = {
  content: HistoryHeroContent
}

export function HistoryHero({ content }: HistoryHeroProps) {
  return (
    <PageBanner
      title={content.title}
      description={content.description}
      image={content.image}
      titleId="history-page-title"
    />
  )
}