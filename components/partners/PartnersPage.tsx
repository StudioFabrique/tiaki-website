import { PartnersHero } from "./PartnersHero"
import { PartnersOverview } from "./PartnersOverview"
import { PartnersDirectory } from "./PartnersDirectory"
import { PartnersCollaboration } from "./PartnersCollaboration"
import { PartnersFunding } from "./PartnersFunding"

import {
  getPartnersFallback,
  getPartnersPageFallback,
} from "@/lib/partners/fallback"

import type { SiteLocale } from "@/lib/i18n/config"

type PartnersPageProps = {
  locale: SiteLocale
}

export function PartnersPage({ locale }: PartnersPageProps) {
  const content = getPartnersPageFallback(locale)
  const partners = getPartnersFallback(locale)

  return (
    <>
      <PartnersHero content={content.hero} />

      <PartnersOverview
        content={content.overview}
        partners={partners}
      />

      <PartnersDirectory
        content={content.directory}
        partners={partners}
      />

      <PartnersCollaboration
        content={content.collaboration}
      />

      <PartnersFunding
        content={content.funding}
        locale={locale}
      />
    </>
  )
}