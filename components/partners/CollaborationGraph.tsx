"use client"

import Image from "next/image"
import { useState } from "react"
import { motion } from "motion/react"
import { useEffectiveReducedMotion } from "@/lib/accessibility/useEffectiveReducedMotion"
import {
  Microscope,
  HeartHandshake,
  Laptop,
  GraduationCap,
  Pause,
  Play,
} from "lucide-react"

import type { PartnersCollaborationContent } from "@/lib/partners/types"

const nodes = [
  {
    id: "research",
    icon: Microscope,
    x: 100,
    y: 90,
    path: "M266 205 V106 Q266 90 250 90 H100",
    color: "text-tiaki-orange",
  },
  {
    id: "care",
    icon: HeartHandshake,
    x: 464,
    y: 90,
    path: "M298 205 V106 Q298 90 314 90 H464",
    color: "text-tiaki-green",
  },
  {
    id: "technology",
    icon: Laptop,
    x: 100,
    y: 320,
    path: "M266 205 V304 Q266 320 250 320 H100",
    color: "text-tiaki-blue",
  },
  {
    id: "training",
    icon: GraduationCap,
    x: 464,
    y: 320,
    path: "M298 205 V304 Q298 320 314 320 H464",
    color: "text-tiaki-orange",
  },
] as const

type CollaborationGraphProps = {
  items: PartnersCollaborationContent["items"]
  animationLabels: PartnersCollaborationContent["animationLabels"]
}

export function CollaborationGraph({
  items,
  animationLabels,
}: CollaborationGraphProps) {
  const reduceMotion = useEffectiveReducedMotion()
  const [stopped, setStopped] = useState(false)

  const stopAnimation = reduceMotion || stopped

  return (
    <div data-a11y-decorative-media className="min-w-0">
      <div
        aria-hidden="true"
        className="relative aspect-[564/410] w-full overflow-hidden rounded-[2rem] border bg-muted/40"
      >
        {/* Dotted background */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--color-foreground) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Connections */}
        <svg
          viewBox="0 0 564 410"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          {nodes.map((node, index) => (
            <g key={node.id}>
              <path
                d={node.path}
                stroke="currentColor"
                strokeWidth="1.3"
                className="text-muted-foreground/30"
              />

              {!stopAnimation && (
                <motion.path
                  d={node.path}
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="28 320"
                  className={node.color}
                  initial={{ strokeDashoffset: 28 }}
                  whileInView={{ strokeDashoffset: -320 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.4,
                  }}
                />
              )}
            </g>
          ))}
        </svg>

        {/* Central T-IA-KI logo */}
        <div className="absolute top-1/2 left-1/2 z-20 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border bg-background shadow-lg sm:size-25 sm:rounded-2xl">
          <Image
            src="/images/logos/tiaki-icon.svg"
            alt="logo tiaki"
            width={48}
            height={48}
            className="size-18 object-contain sm:size-20"
            data-a11y-grayscale-image
          />
        </div>

        {/* Peripheral nodes */}
        {nodes.map((node) => {
          const Icon = node.icon

          return (
            <div
              key={node.id}
              style={{
                left: `${(node.x / 564) * 100}%`,
                top: `${(node.y / 410) * 100}%`,
              }}
              className="absolute z-10 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border bg-background shadow-sm sm:size-14"
            >
              <Icon className={`size-5 sm:size-7 ${node.color}`} />

              <span className="absolute top-full left-1/2 mt-3 hidden w-36 -translate-x-1/2 text-center font-heading text-xs leading-4 font-medium text-foreground sm:block">
                {items[node.id].title}
              </span>
            </div>
          )
        })}
      </div>
      {/* Animation control */}
      <div className="mt-3 flex justify-end">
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

          {stopAnimation ? animationLabels.restart : animationLabels.stop}
        </button>
      </div>
    </div>
  )
}
