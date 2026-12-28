// composant générique de menu déroulant
import Link from "next/link"
import {
  Info,
  HeartHandshake,
  HeartPulse,
  FileText,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"

import {
  getLocalizedPath,
  type SiteLocale,
  type RouteKey,
} from "@/lib/i18n/config"

type NavigationDropdownProps = {
  locale: SiteLocale
  currentRoute: RouteKey
  content: {
    label: string
    items: {
      route: RouteKey
      title: string
      description: string
    }[]
  }
}

const routeIcons: Partial<Record<RouteKey, LucideIcon>> = {
  understanding: Info,
  caregiver: HeartHandshake,
  rights: FileText,
  health: HeartPulse,
}

export function NavigationDropdown({
  locale,
  currentRoute,
  content,
}: NavigationDropdownProps) {
  const isActive = content.items.some(
    (item) => item.route === currentRoute
  )

  return (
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
        <div className="w-[380px] p-3">
          <ul className="space-y-1">
            {content.items.map((item) => {
              const Icon = routeIcons[item.route] ?? ArrowUpRight
              const isItemActive = currentRoute === item.route

              return (
                <li key={item.route}>
                  <NavigationMenuLink
                    active={isItemActive}
                    aria-current={isItemActive ? "page" : undefined}
                    closeOnClick
                    data-a11y-text-link
                    render={
                      <Link
                        href={getLocalizedPath(item.route, locale)}
                      />
                    }
                    className={cn(
                      "group flex flex-row items-start gap-3 rounded-xl p-3",
                      isItemActive && "bg-muted"
                    )}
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
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  )
}