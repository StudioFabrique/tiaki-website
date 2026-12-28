import type { SiteLocale } from "@/lib/i18n/config"

import { historyPageSchema } from "./schema"
import type { HistoryPageContent } from "./types"

import fallbackFr from "./fallback.fr.json"
import fallbackEs from "./fallback.es.json"

const historyFallbacks: Record<SiteLocale, HistoryPageContent> = {
  fr: historyPageSchema.parse(fallbackFr),
  es: historyPageSchema.parse(fallbackEs),
}

export function getHistoryFallback(
  locale: SiteLocale
): HistoryPageContent {
  return historyFallbacks[locale]
}