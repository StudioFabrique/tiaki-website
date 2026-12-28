import type { RouteKey, SiteLocale } from "./config"

type ResourcesNavigationContent = {
  label: string
  items: {
    route: RouteKey
    title: string
    description: string
  }[]
}

export const resourcesNavigation = {
  fr: {
    label: "Ressources",
    items: [
      {
        route: "rights",
        title: "Droits et démarches",
        description:
          "Découvrez les aides, vos droits et les démarches administratives.",
      },
      {
        route: "health",
        title: "Santé et bien-être",
        description:
          "Des ressources pour prendre soin de votre santé et de votre bien-être.",
      },
    ],
  },
  es: {
    label: "Recursos",
    items: [
      {
        route: "rights",
        title: "Derechos y trámites",
        description:
          "Descubre las ayudas, tus derechos y los trámites administrativos.",
      },
      {
        route: "health",
        title: "Salud y bienestar",
        description:
          "Recursos para cuidar tu salud y bienestar.",
      },
    ],
  },
} satisfies Record<SiteLocale, ResourcesNavigationContent>