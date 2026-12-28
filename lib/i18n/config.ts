export const locales = ["fr", "es"] as const

export type SiteLocale = (typeof locales)[number]

export const defaultLocale: SiteLocale = "fr"

export const routes = {
  home: {
    fr: "",
    es: "",
  },
  platform: {
    fr: "plateforme",
    es: "plataforma",
  },
  resources: {
    fr: "ressources",
    es: "recursos",
  },
  about: {
    fr: "a-propos",
    es: "sobre-tiaki",
  },
  contact: {
    fr: "contact",
    es: "contacto",
  },
  glossary: {
    fr: "glossaire",
    es: "glosario",
  },
  terms: {
    fr: "cgu",
    es: "condiciones-de-uso",
  },
  legal: {
    fr: "mentions-legales",
    es: "aviso-legal",
  },
  understanding: {
    fr: "comprendre-tiaki",
    es: "comprender-tiaki",
  },
  cooperation: {
    fr: "cooperation",
    es: "cooperacion",
  },
  partners: {
    fr: "partenaires",
    es: "socios",
  },
  history: {
    fr: "histoire",
    es: "historia",
  },
  rights: {
    fr: "droits-et-demarches",
    es: "derechos-y-tramites",
  },
  health: {
    fr: "sante-et-bien-etre",
    es: "salud-y-bienestar",
  },
  caregiver: {
    fr: "suis-je-aidant",
    es: "soy-persona-cuidadora",
  },
  faq: {
    fr: "faq",
    es: "preguntas-frecuentes",
  },
} as const

export type RouteKey = keyof typeof routes

export function isSiteLocale(value: string): value is SiteLocale {
  return locales.includes(value as SiteLocale)
}

export function getLocalizedPath(route: RouteKey, locale: SiteLocale) {
  const slug = routes[route][locale]

  return slug ? `/${locale}/${slug}` : `/${locale}`
}

export function getRouteKeyFromSlug(
  locale: SiteLocale,
  slug: string
): RouteKey | null {
  for (const routeKey of Object.keys(routes) as RouteKey[]) {
    if (routes[routeKey][locale] === slug) {
      return routeKey
    }
  }

  return null
}
