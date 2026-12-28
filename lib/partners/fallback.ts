import partnersFr from "./partners.fallback.fr.json"
import partnersEs from "./partners.fallback.es.json"

import pageFr from "./fallback.fr.json"
import pageEs from "./fallback.es.json"

import { partnersSchema, partnersPageSchema } from "./schema"

import type { Partners, PartnersPageContent } from "./types"
import type { SiteLocale } from "@/lib/i18n/config"

const partnersFallbacks = {
  fr: partnersSchema.parse(partnersFr),
  es: partnersSchema.parse(partnersEs),
} satisfies Record<SiteLocale, Partners>

const pageFallbacks = {
  fr: partnersPageSchema.parse(pageFr),
  es: partnersPageSchema.parse(pageEs),
} satisfies Record<SiteLocale, PartnersPageContent>

export function getPartnersFallback(locale: SiteLocale): Partners {
  return partnersFallbacks[locale]
}

export function getPartnersPageFallback(
  locale: SiteLocale
): PartnersPageContent {
  return pageFallbacks[locale]
}