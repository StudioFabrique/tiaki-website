import Image from "next/image"
import Link from "next/link"

import { Container } from "@/components/layout/Container"
import { getFooterContent } from "@/lib/content/footer"
import { getNavigationContent } from "@/lib/content/navigation"
import {
  getLocalizedPath,
  type RouteKey,
  type SiteLocale,
} from "@/lib/i18n/config"

import { understandingNavigation } from "@/lib/i18n/understanding-navigation"

import { getSocialLinks } from "@/lib/content/social-links"

type FooterProps = {
  locale: SiteLocale
  currentRoute: RouteKey
}

const navigationRoutes = [
  "home",
  "rights",
  "health",
  "faq",
  "contact",
] as const satisfies readonly RouteKey[]

const footerLocales = ["fr", "es"] as const satisfies readonly SiteLocale[]

const utilityLinks = [
  {
    route: "glossary",
    labels: { fr: "Glossaire", es: "Glosario" },
  },
  {
    route: "terms",
    labels: { fr: "CGU", es: "Condiciones de uso" },
  },
  {
    route: "legal",
    labels: { fr: "Mentions légales", es: "Aviso legal" },
  },
] as const satisfies ReadonlyArray<{
  route: RouteKey
  labels: Record<SiteLocale, string>
}>

export function Footer({ locale, currentRoute }: FooterProps) {
  const content = getFooterContent(locale)
  const navigation = getNavigationContent(locale)
  const socialLinks = getSocialLinks()

  return (
    <footer className="pt-8 pb-6">
      <Container>
        <div
          data-a11y-dark-surface
          className="overflow-hidden rounded-[2rem] bg-neutral-950 text-white"
        >
          {/* Main footer */}
          <div className="grid gap-12 p-7 sm:p-10 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:p-14">
            {/* Brand */}
            <div>
              <Link
                href={getLocalizedPath("home", locale)}
                className="inline-block"
                aria-label="T-IA-KI"
              >
                <div className="flex min-h-[86px] w-[280px] items-center rounded-[1.25rem] bg-white p-4">
                  <div className="relative h-[54px] w-full">
                    <Image
                      src="/images/logos/tiaki.png"
                      alt="T-IA-KI"
                      fill
                      sizes="280px"
                      className="object-contain object-left"
                    />
                  </div>
                </div>
              </Link>

              <p
                data-a11y-dark-secondary
                className="mt-7 max-w-md text-base leading-7 text-white/60"
              >
                {content.description}
              </p>

              {/* Social networks */}
              {socialLinks.length > 0 && (
                <nav
                  aria-label={
                    locale === "fr" ? "Réseaux sociaux" : "Redes sociales"
                  }
                  className="mt-7"
                >
                  <h2 className="font-heading text-sm font-semibold text-white/75">
                    {locale === "fr" ? "Suivez-nous" : "Síguenos"}
                  </h2>

                  <ul className="mt-4 flex flex-wrap items-center gap-3">
                    {socialLinks.map((social) => (
                      <li key={social.id}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={
                            locale === "fr"
                              ? `T-IA-KI sur ${social.label} (nouvel onglet)`
                              : `T-IA-KI en ${social.label} (nueva pestaña)`
                          }
                          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/10 transition-colors hover:border-white/80 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          <Image
                            src={social.icon}
                            alt=""
                            width={20}
                            height={20}
                            aria-hidden="true"
                            className="h-5 w-5"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>

            {/* Navigation */}
            <div>
              <h2
                data-a11y-dark-tertiary
                className="font-heading text-sm font-semibold text-white/40"
              >
                {content.navigationTitle}
              </h2>

              <nav className="mt-6 flex flex-col items-start gap-4">
                {navigationRoutes.map((route) => (
                  <Link
                    data-a11y-text-link
                    key={route}
                    href={getLocalizedPath(route, locale)}
                    data-a11y-dark-secondary
                    className="font-heading text-base font-medium text-white/75 transition-colors hover:text-white"
                  >
                    {navigation[route]}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Project */}
            <div>
              <h2
                data-a11y-dark-tertiary
                className="font-heading text-sm font-semibold text-white/40"
              >
                {content.projectTitle}
              </h2>

              <div className="mt-6 flex flex-col items-start gap-4">
                <Link
                  data-a11y-text-link
                  href={getLocalizedPath("platform", locale)}
                  data-a11y-dark-secondary
                  className="font-heading text-base font-medium text-white/75 transition-colors hover:text-white"
                >
                  {content.projectLinks.platform}
                </Link>

                {understandingNavigation[locale].items.map((item) => (
                  <Link
                    key={item.route}
                    data-a11y-text-link
                    href={getLocalizedPath(item.route, locale)}
                    data-a11y-dark-secondary
                    className="font-heading text-base font-medium text-white/75 transition-colors hover:text-white"
                  >
                    {item.title}
                  </Link>
                ))}

                {/* <Link
                data-a11y-text-link
                  href={getLocalizedPath("contact", locale)}
                  data-a11y-dark-secondary
                  className="font-heading text-base font-medium text-white/75 transition-colors hover:text-white"
                >
                  {content.projectLinks.contact}
                </Link> */}
              </div>
            </div>
          </div>

          {/* European funding */}
          <div
            data-a11y-dark-border
            className="border-t border-white/10 p-7 sm:p-10 lg:p-14"
          >
            <div className="grid items-center gap-8 rounded-[1.5rem] bg-white p-6 text-neutral-950 sm:p-8 lg:grid-cols-[280px_1fr]">
              <div className="relative h-[100px] w-full">
                <Image
                  src="/images/logos/poctefa.png"
                  alt={content.fundingAlt}
                  fill
                  sizes="280px"
                  className="object-contain object-left"
                />
              </div>

              <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                {content.funding}
              </p>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            data-a11y-dark-border
            className="border-t border-white/10 px-7 py-6 sm:px-10 lg:px-14"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p data-a11y-dark-tertiary className="text-sm text-white/40">
                © {new Date().getFullYear()} {content.copyright}
              </p>

              {/* Glossary and legal pages */}
              <nav
                aria-label={
                  locale === "fr" ? "Informations utiles" : "Información útil"
                }
                className="flex flex-wrap items-center gap-x-5 gap-y-3"
              >
                {utilityLinks.map((item) => (
                  <Link
                    key={item.route}
                    href={getLocalizedPath(item.route, locale)}
                    data-a11y-text-link
                    data-a11y-dark-secondary
                    className="font-heading text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item.labels[locale]}
                  </Link>
                ))}
              </nav>

              {/* Languages */}
              <div className="flex items-center gap-2">
                {footerLocales.map((itemLocale, index) => {
                  const isActive = locale === itemLocale

                  return (
                    <div key={itemLocale} className="flex items-center gap-2">
                      {isActive ? (
                        <span
                          aria-current="true"
                          className="flex h-9 min-w-10 items-center justify-center rounded-full bg-white px-3 font-heading text-xs font-semibold text-neutral-950"
                        >
                          {itemLocale.toUpperCase()}
                        </span>
                      ) : (
                        <Link
                          href={getLocalizedPath(currentRoute, itemLocale)}
                          data-a11y-dark-secondary
                          className="flex h-9 min-w-10 items-center justify-center rounded-full px-3 font-heading text-xs font-semibold text-white/55 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                        >
                          {itemLocale.toUpperCase()}
                        </Link>
                      )}

                      {index < footerLocales.length - 1 && (
                        <span aria-hidden="true" className="text-white/30">
                          /
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
