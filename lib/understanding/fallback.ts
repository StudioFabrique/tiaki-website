import type { SiteLocale } from "@/lib/i18n/config"

import { understandingPageSchema } from "./schema"
import type { UnderstandingPageContent } from "./types"

import fallbackFr from "./fallback.fr.json"
import fallbackEs from "./fallback.es.json"

const fallbacks = {
  fr: understandingPageSchema.parse(fallbackFr),
  es: understandingPageSchema.parse(fallbackEs),
} satisfies Record<SiteLocale, UnderstandingPageContent>

export function getUnderstandingFallback(
  locale: SiteLocale
): UnderstandingPageContent {
  return fallbacks[locale]
}