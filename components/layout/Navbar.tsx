"use client"

import { useEffect, useState } from "react"

import Image from "next/image"
import Link from "next/link"
import { Menu, ChevronDown } from "lucide-react"

import { Container } from "@/components/layout/Container"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { understandingNavigation } from "@/lib/i18n/understanding-navigation"
import { NavigationDropdown } from "@/components/layout/NavigationDropdown"
import { resourcesNavigation } from "@/lib/i18n/resources-navigation"

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"
import { getNavigationContent } from "@/lib/content/navigation"
import {
  getLocalizedPath,
  type RouteKey,
  type SiteLocale,
} from "@/lib/i18n/config"
import { cn } from "@/lib/utils"

type NavbarProps = {
  locale: SiteLocale
  currentRoute: RouteKey
}

const navigationRoutes = [
  "home",
  "resources",
  "understanding",
  "faq",
  "contact",
] as const satisfies readonly RouteKey[]

const navigationLocales: SiteLocale[] = ["fr", "es"]

export function Navbar({ locale, currentRoute }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }

    handleScroll()

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  const content = getNavigationContent(locale)
  const understandingContent = understandingNavigation[locale]
  const resourcesContent = resourcesNavigation[locale]

  const otherLocale: SiteLocale = locale === "fr" ? "es" : "fr"

  const languageHref = getLocalizedPath(currentRoute, otherLocale)

  return (
    <header
      className={cn(
        "tiaki-navbar sticky top-0 z-40 w-full",
        "border-b transition-[background-color,box-shadow,border-color] duration-300",
        "motion-reduce:transition-none",
        isScrolled
          ? "border-border/50 bg-background/70 shadow-lg backdrop-blur-xl backdrop-saturate-250"
          : "border-transparent bg-background"
      )}
    >
      <Container>
        <div className="flex h-25 items-justify justify-between">
          {/* Logo */}
          {/* Project and funding logos */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <Link
              data-a11y-text-link
              href={getLocalizedPath("home", locale)}
              className="relative block h-12 w-[85px] shrink-0 sm:w-[100px]"
              aria-label="T-IA-KI"
            >
              <Image
                src="/images/logos/tiaki-logo.png"
                alt="T-IA-KI"
                fill
                priority
                sizes="100px"
                className="object-contain object-left"
              />
            </Link>

            <div className="relative h-12 w-[85px] shrink-0 sm:w-[150px]">
              <Image
                src="/images/logos/poctefa.png"
                alt="Interreg POCTEFA"
                fill
                sizes="(max-width: 639px) 112px, 150px"
                className="object-contain"
              />
            </div>
          </div>

          {/* Desktop navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="gap-8">
              {navigationRoutes.map((route) => {
                if (route === "resources" || route === "understanding") {
                  return (
                    <NavigationDropdown
                      key={route}
                      locale={locale}
                      currentRoute={currentRoute}
                      content={
                        route === "resources"
                          ? resourcesContent
                          : understandingContent
                      }
                    />
                  )
                }

                const isActive = currentRoute === route

                return (
                  <NavigationMenuItem key={route}>
                    <NavigationMenuLink
                      render={<Link href={getLocalizedPath(route, locale)} />}
                      data-a11y-text-link
                      active={isActive}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "bg-transparent p-0 font-heading text-sm font-medium",
                        "transition-colors hover:bg-transparent",
                        "data-active:bg-transparent",
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {content[route]}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                )
              })}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Desktop actions */}
          <div className="hidden items-center gap-4 lg:flex">
            <Link
              data-a11y-text-link
              href={languageHref}
              className="font-heading text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {otherLocale.toUpperCase()}
            </Link>

            <Button className="font-heading">{content.appCta}</Button>
          </div>

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label={content.openMenu}
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="flex w-[88vw] max-w-sm flex-col border-l-0 bg-background p-0 shadow-2xl"
            >
              {/* Header */}
              <SheetHeader className="border-b px-6 py-6 text-left">
                <SheetTitle className="sr-only">T-IA-KI</SheetTitle>

                <Link
                  data-a11y-text-link
                  href={getLocalizedPath("home", locale)}
                  className="relative block h-12 w-[160px]"
                  aria-label="T-IA-KI"
                >
                  <Image
                    src="/images/logos/tiaki.png"
                    alt="T-IA-KI"
                    fill
                    sizes="160px"
                    className="object-contain object-left"
                  />
                </Link>
              </SheetHeader>

              {/* Navigation */}
              <div className="flex min-h-0 flex-1 flex-col">
                <nav className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-4 py-6">
                  {navigationRoutes.map((route, index) => {
                    const isActive = currentRoute === route
                    if (route === "resources" || route === "understanding") {
                      const groupContent =
                        route === "resources"
                          ? resourcesContent
                          : understandingContent

                      const isGroupActive = groupContent.items.some(
                        (item) => item.route === currentRoute
                      )

                      return (
                        <details
                          key={route}
                          open={isGroupActive}
                          className="group rounded-2xl bg-muted/50"
                        >
                          <summary
                            className={cn(
                              "flex min-h-14 cursor-pointer list-none items-center justify-between",
                              "rounded-2xl px-4 py-3 font-heading text-lg font-semibold",
                              "[&::-webkit-details-marker]:hidden",
                              isGroupActive
                                ? "text-foreground"
                                : "text-muted-foreground"
                            )}
                          >
                            {understandingContent.label}

                            <ChevronDown
                              aria-hidden="true"
                              className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                            />
                          </summary>

                          <div className="space-y-1 px-3 pb-3">
                            {understandingContent.items.map((item) => (
                              <Link
                                key={item.route}
                                href={getLocalizedPath(item.route, locale)}
                                data-a11y-text-link
                                aria-current={
                                  currentRoute === item.route
                                    ? "page"
                                    : undefined
                                }
                                className={cn(
                                  "block rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                                  currentRoute === item.route
                                    ? "bg-tiaki-blue/30 text-foreground"
                                    : "text-muted-foreground hover:bg-background hover:text-foreground"
                                )}
                              >
                                {item.title}
                              </Link>
                            ))}
                          </div>
                        </details>
                      )
                    }
                    return (
                      <Link
                        data-a11y-text-link
                        key={route}
                        href={getLocalizedPath(route, locale)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex min-h-14 items-center justify-between rounded-2xl px-4 py-3 font-heading text-lg font-semibold transition-colors",
                          isActive
                            ? "bg-tiaki-blue/30 text-foreground"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        <span>{content[route]}</span>

                        <span
                          aria-hidden="true"
                          className={cn(
                            "font-heading text-xs font-semibold",
                            isActive
                              ? "text-foreground"
                              : "text-muted-foreground"
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    )
                  })}
                </nav>

                {/* Bottom area */}
                <div className="mt-auto border-t p-4">
                  {/* Language */}
                  <div className="mb-4 flex items-center justify-between rounded-2xl bg-muted/60 px-4 py-3">
                    <span className="font-heading text-sm font-medium text-muted-foreground">
                      {locale === "fr" ? "Langue" : "Idioma"}
                    </span>
                    {/* Change langauges - active language - other language */}

                    <div className="flex items-center gap-2">
                      {navigationLocales.map((itemLocale, index) => {
                        const isActive = locale === itemLocale

                        return (
                          <div
                            key={itemLocale}
                            className="flex items-center gap-2"
                          >
                            {isActive ? (
                              <span
                                aria-current="true"
                                className="flex h-9 min-w-10 items-center justify-center rounded-full bg-foreground px-3 font-heading text-xs font-semibold text-background"
                              >
                                {itemLocale.toUpperCase()}
                              </span>
                            ) : (
                              <Link
                                href={getLocalizedPath(
                                  currentRoute,
                                  itemLocale
                                )}
                                className="flex h-9 min-w-10 items-center justify-center rounded-full px-3 font-heading text-xs font-semibold text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                              >
                                {itemLocale.toUpperCase()}
                              </Link>
                            )}

                            {index < navigationLocales.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="text-muted-foreground"
                              >
                                /
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* CTA */}
                  <Button className="h-12 w-full rounded-full font-heading text-sm font-semibold">
                    {content.appCta}
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  )
}
