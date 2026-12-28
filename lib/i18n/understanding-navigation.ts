import type { RouteKey, SiteLocale } from "./config"

type UnderstandingNavigationItem = {
  route: RouteKey
  title: string
  description: string
}

type UnderstandingNavigationContent = {
  label: string
  items: UnderstandingNavigationItem[]
  featured: {
    title: string
    description: string
  }
}

export const understandingNavigation = {
  fr: {
    label: "À propos",
    items: [
      {
        route: "understanding",
        title: "Comprendre l’objectif de T-IA-KI",
        description: "L’aidance, ses enjeux et les besoins des aidant(e)s.",
      },
      {
        route: "cooperation",
        title: "Coopération transfrontalière",
        description: "Une collaboration entre la France et l’Espagne.",
      },
      {
        route: "partners",
        title: "Les partenaires",
        description: "Les acteurs du projet, leurs rôles et leurs expertises.",
      },
      {
        route: "history",
        title: "Histoire de T-IA-KI",
        description: "L’origine du projet et ses grandes étapes.",
      },
    ],
    featured: {
      title: "Construire ensemble",
      description: "Un projet de coopération européenne au service des aidant(e)s.",
    },
  },
  es: {
    label: "Sobre T-IA-KI",
    items: [
      {
        route: "understanding",
        title: "Comprender el objetivo de T-IA-KI",
        description: "Los cuidados, sus retos y las necesidades de las personas cuidadoras.",
      },
      {
        route: "cooperation",
        title: "Cooperación transfronteriza",
        description: "Una colaboración entre Francia y España.",
      },
      {
        route: "partners",
        title: "Entidades socias",
        description: "Las entidades del proyecto, sus funciones y competencias.",
      },
      {
        route: "history",
        title: "Historia de T-IA-KI",
        description: "El origen del proyecto y sus principales etapas.",
      },
    ],
    featured: {
      title: "Construir juntos",
      description: "Un proyecto de cooperación europea al servicio de las personas cuidadoras.",
    },
  },
} satisfies Record<SiteLocale, UnderstandingNavigationContent>