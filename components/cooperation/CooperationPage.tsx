import { CooperationHero } from "./CooperationHero"
import { CooperationContext } from "./CooperationContext"
import { CooperationTerritories } from "./CooperationTerritories"
import { CooperationPillars } from "./CooperationPillars"
import { CooperationFunding } from "./CooperationFunding"
import { CooperationPartnersCTA } from "./CooperationPartnersCTA"

import { getCooperationFallback } from "@/lib/cooperation/fallback"
import type { SiteLocale } from "@/lib/i18n/config"

type CooperationPageProps = {
  locale: SiteLocale
}

export function CooperationPage({
  locale,
}: CooperationPageProps) {
  const content = getCooperationFallback(locale)

  return (
    <>
      <CooperationHero content={content.hero} />

      <CooperationContext content={content.context} />

      <CooperationTerritories content={content.territories} />

      <CooperationPillars content={content.pillars} />

      <CooperationFunding
        content={content.funding}
        logoSrc="/images/logos/poctefa.png"
      />

      <CooperationPartnersCTA
        content={content.partnersCTA}
        locale={locale}
      />
    </>
  )
}