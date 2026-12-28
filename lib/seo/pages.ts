import type { RouteKey, SiteLocale } from "@/lib/i18n/config"

type SeoEntry = {
  title: string
  description: string
  indexable?: boolean
}

export const pageSeo = {
  contact: {
    fr: {
      title: "Contacter l'équipe T-IA-KI",
      description:
        "Une question sur T-IA-KI ? Contactez notre équipe pour en savoir plus sur le projet, participer à ses activités ou proposer une collaboration.",
      indexable: false,
    },
    es: {
      title: "Contactar con el equipo de T-IA-KI",
      description:
        "¿Tienes alguna pregunta sobre T-IA-KI? Contacta con nuestro equipo para conocer el proyecto, participar en sus actividades o proponer una colaboración.",
      indexable: false,
    },
  },
  rights: {
  fr: {
    title: "Droits, aides et démarches pour les aidant(e)s",
    description:
      "Découvrez les droits des aidant(e)s, les aides financières, les dispositifs d'accompagnement et les démarches administratives en France et en Espagne.",
  },
  es: {
    title: "Derechos, ayudas y trámites para personas cuidadoras",
    description:
      "Descubre tus derechos, las ayudas económicas, los servicios de apoyo y los trámites administrativos en Francia y España.",
  },
},

health: {
  fr: {
    title: "Santé et bien-être des aidant(e)s",
    description:
      "Découvrez des ressources pour préserver votre santé et votre bien-être en tant qu'aidant(e).",
    indexable: false,
  },
  es: {
    title: "Salud y bienestar de las personas cuidadoras",
    description:
      "Descubre recursos para cuidar tu salud y bienestar como persona cuidadora.",
    indexable: false,
  },
},

caregiver: {
  fr: {
    title: "Suis-je aidant ? Comprendre son rôle",
    description:
      "Identifiez votre rôle d'aidant(e), comprenez ce qu'est l'aidance et découvrez les informations utiles pour vous accompagner.",
    indexable: false,
  },
  es: {
    title: "¿Soy una persona cuidadora?",
    description:
      "Identifica tu papel como persona cuidadora y descubre información útil para acompañarte.",
    indexable: false,
  },
},

faq: {
  fr: {
    title: "Questions fréquentes sur T-IA-KI",
    description:
      "Retrouvez les réponses aux questions les plus fréquentes concernant le projet T-IA-KI et ses services.",
  },
  es: {
    title: "Preguntas frecuentes sobre T-IA-KI",
    description:
      "Encuentra respuestas a las preguntas más frecuentes sobre el proyecto T-IA-KI y sus servicios.",
  },
},
  glossary: {
    fr: {
      title: "Glossaire des termes utiles aux aidant(e)s",
      description:
        "Comprenez les termes liés à l'accompagnement et à la santé.",
    },
    es: {
      title: "Glosario de términos para personas cuidadoras",
      description:
        "Comprende los términos relacionados con los cuidados y la salud.",
    },
  },

  terms: {
    fr: {
      title: "Conditions générales d'utilisation",
      description:
        "Consultez les conditions générales d'utilisation du site T-IA-KI et les informations relatives à l'utilisation de ses services.",
    },
    es: {
      title: "Condiciones de uso",
      description:
        "Consulta las condiciones de uso del sitio web T-IA-KI y la información relativa a la utilización de sus servicios.",
    },
  },

  legal: {
    fr: {
      title: "Mentions légales",
      description:
        "Consultez les mentions légales du site T-IA-KI, les informations sur son éditeur et les responsabilités relatives à sa publication.",
    },
    es: {
      title: "Aviso legal",
      description:
        "Consulta el aviso legal del sitio web T-IA-KI, la información sobre su titular y las responsabilidades relativas a su publicación.",
    },
  },
} satisfies Partial<Record<RouteKey, Record<SiteLocale, SeoEntry>>>

export function getPageSeo(
  route: RouteKey,
  locale: SiteLocale
): SeoEntry | undefined {
  const registry: Partial<Record<RouteKey, Record<SiteLocale, SeoEntry>>> =
    pageSeo

  return registry[route]?.[locale]
}

export function isIndexablePage(route: RouteKey, locale: SiteLocale): boolean {
  const seo = getPageSeo(route, locale)

  return seo !== undefined && seo.indexable !== false
}
