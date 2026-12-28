import Link from "next/link"
import {
  HeartHandshake,
  Globe,
  UsersRound,
  History,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"

import { understandingNavigation } from "@/lib/i18n/understanding-navigation"
import {
  getLocalizedPath,
  type SiteLocale,
  type RouteKey,
} from "@/lib/i18n/config"

type UnderstandingNavigationMenuProps = {
  locale: SiteLocale
  currentRoute: RouteKey
}

const routeIcons: Partial<Record<RouteKey, LucideIcon>> = {
  understanding: HeartHandshake,
  cooperation: Globe,
  partners: UsersRound,
  history: History,
}

export function UnderstandingNavigationMenu({
  locale,
  currentRoute,
}: UnderstandingNavigationMenuProps) {
  const content = understandingNavigation[locale]

  const isActive = content.items.some((item) => item.route === currentRoute)

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              "h-auto bg-transparent p-0 font-heading text-sm font-medium",
              "hover:bg-transparent focus:bg-transparent",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {content.label}
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <div className="grid w-[680px] grid-cols-[1.4fr_1fr] gap-3 p-3">
              <ul className="space-y-1">
                {content.items.map((item) => {
                  const Icon = routeIcons[item.route] ?? ArrowUpRight

                  return (
                    <li key={item.route}>
                      <NavigationMenuLink
                        active={currentRoute === item.route}
                        aria-current={
                          currentRoute === item.route ? "page" : undefined
                        }
                        closeOnClick
                        data-a11y-text-link
                        render={
                          <Link href={getLocalizedPath(item.route, locale)} />
                        }
                        className="group flex flex-row items-start gap-3 rounded-xl p-3"
                      >
                        <span
                          data-a11y-decorative-media
                          className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted"
                        >
                          <Icon aria-hidden="true" className="size-5" />
                        </span>

                        <div className="min-w-0">
                          <p className="font-medium text-foreground">
                            {item.title}
                          </p>

                          <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </NavigationMenuLink>
                    </li>
                  )
                })}
              </ul>

              <div className="flex flex-col justify-between rounded-xl bg-tiaki-blue/15 p-5">
                <div>
                  <h3 className="font-heading text-lg font-bold">
                    {content.featured.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {content.featured.description}
                  </p>
                </div>

                <div
                  data-a11y-decorative-media
                  className="flex flex-1 items-center justify-center py-8"
                >
                  <HeartHandshake
                    aria-hidden="true"
                    className="size-24 text-tiaki-green"
                    strokeWidth={1}
                  />
                </div>

                <p className="text-xs text-muted-foreground">
                  Interreg POCTEFA
                </p>
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
