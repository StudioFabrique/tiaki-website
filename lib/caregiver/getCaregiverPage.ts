import type { SiteLocale } from "@/lib/i18n/config"
import type { CaregiverPageContent } from "./types"

import fr from "./fallback.fr.json"
import es from "./fallback.es.json"

const fallbackContent = {
  fr,
  es,
} satisfies Record<SiteLocale, CaregiverPageContent>

export function getCaregiverPage(
  locale: SiteLocale
): CaregiverPageContent {
  return fallbackContent[locale]
}