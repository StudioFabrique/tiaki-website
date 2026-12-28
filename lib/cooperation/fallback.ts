import fallbackFr from "./fallback.fr.json"
import fallbackEs from "./fallback.es.json"

import { cooperationPageSchema } from "./schema"
import type { CooperationPageContent } from "./types"
import type { SiteLocale } from "@/lib/i18n/config"

const fallbacks = {
  fr: cooperationPageSchema.parse(fallbackFr),
  es: cooperationPageSchema.parse(fallbackEs),
} satisfies Record<SiteLocale, CooperationPageContent>

export function getCooperationFallback(
  locale: SiteLocale
): CooperationPageContent {
  return fallbacks[locale]
}