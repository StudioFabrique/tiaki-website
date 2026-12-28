"use client"

import Image from "next/image"
import { useState } from "react"
import {
  ArrowUpRight,
  MapPin,
  Handshake,
  Layers,
  Pause,
  Play,
} from "lucide-react"
import { motion } from "motion/react"
import { useEffectiveReducedMotion } from "@/lib/accessibility/useEffectiveReducedMotion"

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"

import type { Partner, PartnersDirectoryContent } from "@/lib/partners/types"

type PartnerDialogProps = {
  partner: Partner
  content: PartnersDirectoryContent
  open: boolean
  onOpenChange: (open: boolean) => void
}

function LogoConnection({ reduceMotion }: { reduceMotion: boolean }) {
  const colors = ["#2BAE66", "#94B2DF", "#EE9626"]

  return (
    <div aria-hidden="true" className="relative h-24 min-w-8 flex-1">
      {Array.from({ length: 24 }, (_, index) => {
        const size = 3 + (index % 5)
        const reverse = index % 3 === 0
        const drift = ((index * 13) % 26) - 13

        return (
          <motion.span
            key={index}
            className="pointer-events-none absolute rounded-full"
            style={{
              top: `${10 + ((index * 29) % 80)}%`,
              width: size,
              height: size,
              backgroundColor: colors[index % colors.length],
            }}
            initial={false}
            animate={
              reduceMotion
                ? {
                    left: `${(index * 17) % 100}%`,
                    opacity: 0.6,
                    y: 0,
                    scale: 1,
                  }
                : {
                    left: reverse ? ["100%", "0%"] : ["0%", "100%"],
                    y: [0, drift, 0],
                    opacity: [0, 0.9, 0.9, 0],
                    scale: [0.5, 1, 1.1, 0.5],
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: 3.2 + (index % 5) * 0.24,
                    delay: -(index % 12) * 0.3,
                    ease: "linear",
                    repeat: Infinity,
                    repeatType: "loop",
                    repeatDelay: 0,
                  }
            }
          />
        )
      })}
    </div>
  )
}

export function PartnerDialog({
  partner,
  content,
  open,
  onOpenChange,
}: PartnerDialogProps) {
  const [stopped, setStopped] = useState(false)

  const reduceMotion = useEffectiveReducedMotion()

  const stopAnimation = reduceMotion || stopped

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        render={
          <button
            type="button"
            aria-label={partner.name}
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-950 text-white transition-colors hover:bg-primary focus-visible:ring-2 focus-visible:ring-primary"
          />
        }
      >
        <ArrowUpRight aria-hidden="true" className="size-5" />
      </DialogTrigger>

      <DialogContent className="max-h-[85dvh] gap-0 overflow-y-auto rounded-3xl p-0 sm:max-w-2xl">
        {/* Visual header */}
        <div
          aria-hidden="true"
          data-a11y-decorative-media
          className="relative flex h-56 shrink-0 items-center justify-center overflow-hidden border-b bg-background bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px] sm:h-64"
        >
          {/* Background light effect */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--color-background)_5%,transparent_80%)]" />

          {/* Logo connection */}
          <div className="relative flex w-full max-w-[500px] items-center justify-between px-5 sm:px-8">
            {/* Partner logo */}
            <div className="relative z-10 shrink-0 rounded-3xl border bg-background p-2 shadow-sm sm:p-3">
              <div className="relative size-20 rounded-2xl border bg-white sm:size-28">
                <Image
                  src={partner.logo}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 112px, 80px"
                  className="object-contain p-3 sm:p-4"
                  data-a11y-grayscale-image
                />
              </div>
            </div>

            <LogoConnection
              key={stopAnimation ? "static" : "animated"}
              reduceMotion={stopAnimation}
            />

            {/* T-IA-KI logo */}
            <div className="relative z-10 shrink-0 rounded-3xl border bg-background p-2 shadow-sm sm:p-3">
              <div className="relative size-20 rounded-2xl border bg-white sm:size-28">
                <Image
                  src="/images/logos/tiaki-icon.svg"
                  alt=""
                  fill
                  sizes="(min-width: 640px) 112px, 80px"
                  className="object-contain p-3 sm:p-4"
                  data-a11y-grayscale-image
                />
              </div>
            </div>
          </div>
        </div>

        {/* Animation control */}
        <div
          data-a11y-decorative-media
          className="flex justify-end px-6 pt-3 sm:px-8"
        >
          <button
            type="button"
            disabled={reduceMotion}
            onClick={() => setStopped((previous) => !previous)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          >
            {stopAnimation ? (
              <Play aria-hidden="true" className="size-3.5" />
            ) : (
              <Pause aria-hidden="true" className="size-3.5" />
            )}

            {stopAnimation
              ? content.animationLabels.restart
              : content.animationLabels.stop}
          </button>
        </div>

        {/* Partner information */}
        <div className="space-y-6 p-6 sm:p-8">
          {/* Country and role */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4" />
              {content.countryLabels[partner.country]}
            </span>

            {partner.role === "lead" && (
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                {content.leadRoleLabel}
              </span>
            )}
          </div>

          {/* Partner identity */}
          <DialogHeader className="gap-2 text-left">
            <DialogTitle className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              {partner.shortName ?? partner.name}
            </DialogTitle>

            {partner.shortName && partner.shortName !== partner.name && (
              <p className="text-sm font-medium text-muted-foreground">
                {partner.name}
              </p>
            )}

            <DialogDescription className="mt-3 text-base leading-7">
              {partner.description}
            </DialogDescription>
          </DialogHeader>

          {/* Contribution */}
          <div className="flex items-start gap-4 border-t pt-6">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Handshake aria-hidden="true" className="size-5" />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-base font-semibold">
                {content.contributionLabel}
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {partner.contribution}
              </p>
            </div>
          </div>

          {/* Expertise */}
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Layers aria-hidden="true" className="size-5" />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-base font-semibold">
                {content.expertiseLabel}
              </h3>

              <ul className="mt-3 flex flex-wrap gap-2">
                {partner.expertiseAreas.map((expertise) => (
                  <li
                    key={expertise}
                    className="rounded-full border bg-muted/40 px-3 py-1.5 text-xs font-medium text-foreground"
                  >
                    {expertise}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Official website */}
          {partner.websiteUrl && (
            <div className="border-t pt-6">
              <a
                href={partner.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-a11y-text-link
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {content.websiteLinkLabel}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
