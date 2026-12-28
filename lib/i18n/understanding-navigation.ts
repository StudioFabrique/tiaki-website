import type { RouteKey, SiteLocale } from "./config"

type UnderstandingNavigationItem = {
  route: RouteKey
  title: string
  description: string
}

type UnderstandingNavigationContent = {
  label: string
  items: UnderstandingNavigationItem[]
}

export const understandingNavigation = {
  fr: {
    label: "À propos de T-IA-KI",
    items: [
      {
        route: "understanding",
        title: "Le projet T-IA-KI",
        description:
          "Découvrez les objectifs, les partenaires et l’histoire du projet.",
      },
      {
        route: "caregiver",
        title: "Suis-je aidant ?",
        description:
          "Identifiez votre rôle d’aidant(e) et découvrez les aides disponibles.",
      },
    ],
  },
  es: {
    label: "Acerca de T-IA-KI",
    items: [
      {
        route: "understanding",
        title: "El proyecto T-IA-KI",
        description:
          "Descubre los objetivos, las entidades socias y la historia del proyecto.",
      },
      {
        route: "caregiver",
        title: "¿Soy una persona cuidadora?",
        description:
          "Identifica tu papel como persona cuidadora y descubre las ayudas disponibles.",
      },
    ]
  },
} satisfies Record<SiteLocale, UnderstandingNavigationContent>
