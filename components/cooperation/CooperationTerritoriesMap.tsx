"use client"

import mapData from "@/lib/cooperation/map-data.json"
import type { CooperationTerritoriesContent } from "@/lib/cooperation/types"

type CooperationTerritoriesMapProps = {
  content: CooperationTerritoriesContent
  selectedRegionId: string | null
  hoveredRegionId: string | null
  onRegionSelect: (id: string) => void
  onRegionHover: (id: string | null) => void
}

export function CooperationTerritoriesMap({
  content,
  selectedRegionId,
  hoveredRegionId,
  onRegionSelect,
  onRegionHover,
}: CooperationTerritoriesMapProps) {
  const territories = [
    ...content.countries.france.territories,
    ...content.countries.spain.territories,
  ]

  const activeRegionId = hoveredRegionId ?? selectedRegionId

  return (
    <svg
      viewBox={`0 0 ${mapData.width} ${mapData.height}`}
      role="group"
      aria-label={content.mapLabel}
      className="h-auto w-full"
    >
      {mapData.regions.map((region) => {
        const territory = territories.find(
          (item) => item.id === region.id
        )

        if (!territory) return null

        const isActive = activeRegionId === region.id
        const isSelected = selectedRegionId === region.id

        return (
          <path
            key={region.id}
            d={region.path}
            role="button"
            tabIndex={0}
            aria-label={territory.name}
            aria-pressed={isSelected}
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") {
                onRegionHover(region.id)
              }
            }}
            onPointerLeave={() => onRegionHover(null)}
            onFocus={() => onRegionHover(region.id)}
            onBlur={() => onRegionHover(null)}
            onClick={() => onRegionSelect(region.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                onRegionSelect(region.id)
              }
            }}
            vectorEffect="non-scaling-stroke"
            strokeWidth={isActive ? 2 : 1}
            className={`
              cursor-pointer transition-opacity duration-200
              motion-reduce:transition-none
              focus-visible:stroke-foreground
              focus-visible:stroke-[3]
              ${
                region.country === "france"
                  ? "fill-tiaki-green"
                  : "fill-tiaki-orange"
              }
              ${
                isActive
                  ? "stroke-foreground"
                  : "stroke-background"
              }
              ${
                activeRegionId && !isActive
                  ? "opacity-40"
                  : "opacity-100"
              }
            `}
          >
            <title>{territory.name}</title>
          </path>
        )
      })}
    </svg>
  )
}