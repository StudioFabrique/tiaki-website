import type { SiteLocale } from "@/lib/i18n/config"

import { getCaregiverPage } from "@/lib/caregiver/getCaregiverPage"

import { CaregiverHero } from "./CaregiverHero"
import { CaregiverDefinition } from "./CaregiverDefinition"
import { CaregiverProfiles } from "./CaregiverProfiles"

type CaregiverPageProps = {
  locale: SiteLocale
}

export function CaregiverPage({ locale }: CaregiverPageProps) {
  const content = getCaregiverPage(locale)

  return (
    <>
      <CaregiverHero content={content.hero} />
      <CaregiverDefinition content={content.definition} />
      <CaregiverProfiles content={content.profiles} />
    </>
  )
}