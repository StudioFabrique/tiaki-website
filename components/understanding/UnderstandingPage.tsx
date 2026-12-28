import type { SiteLocale } from "@/lib/i18n/config"
import { getLocalizedPath } from "@/lib/i18n/config"

import { getUnderstandingFallback } from "@/lib/understanding/fallback"
import { UnderstandingHero } from "@/components/understanding/UnderstandingHero"
import { UnderstandingDefinition } from "@/components/understanding/UnderstandingDefinition"
import { UnderstandingProfiles } from "@/components/understanding/UnderstandingProfiles"
import { UnderstandingKeyFigures } from "./UnderstandingKeyFigures"
import { UnderstandingChallenges } from "./UnderstandingChallenges"
import { UnderstandingNeeds } from "./UnderstandingNeeds"
import { UnderstandingRecognition } from "./UnderstandingRecognition"
import { UnderstandingSupportSchemes } from "./UnderstandingSupportSchemes"

type UnderstandingPageProps = {
  locale: SiteLocale
}

export function UnderstandingPage({ locale }: UnderstandingPageProps) {
  const content = getUnderstandingFallback(locale)

  return (
    <>
      <UnderstandingHero
        title={content.hero.title}
        description={content.hero.description}
        ctaLabel={content.hero.ctaLabel}
        ctaHref={getLocalizedPath("platform", locale)}
      />
      <UnderstandingDefinition
        locale={locale}
        content={content.definition}
        glossaryHref={getLocalizedPath("glossary", locale)}
      />
      <UnderstandingProfiles content={content.profiles} />
      <UnderstandingKeyFigures content={content.keyFigures} locale={locale} />
      <UnderstandingChallenges content={content.challenges} />
      <UnderstandingNeeds content={content.needs} />
      <UnderstandingRecognition content={content.recognition} />
      <UnderstandingSupportSchemes
        content={content.supportSchemes}
        resourcesHref={getLocalizedPath("resources", locale)}
      />
    </>
  )
}
