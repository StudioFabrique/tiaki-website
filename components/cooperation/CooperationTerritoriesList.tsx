"use client"

import { ChevronDown } from "lucide-react"

import type { CooperationTerritoriesContent } from "@/lib/cooperation/types"

type CooperationTerritoriesListProps = {
  content: CooperationTerritoriesContent
  selectedRegionId: string | null
  hoveredRegionId: string | null
  onRegionSelect: (id: string) => void
  onRegionHover: (id: string | null) => void
}

const countryStyles = {
  france: "bg-tiaki-green",
  spain: "bg-tiaki-orange",
} as const

export function CooperationTerritoriesList({
  content,
  selectedRegionId,
  hoveredRegionId,
  onRegionSelect,
  onRegionHover,
}: CooperationTerritoriesListProps) {
  const activeRegionId = hoveredRegionId ?? selectedRegionId

  return (
    <div className="space-y-8">
      {(["france", "spain"] as const).map((country) => (
        <div key={country}>
          <div className="mb-4 flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`size-3 rounded-full ${countryStyles[country]}`}
            />

            <h3 className="font-heading text-xl font-bold">
              {content.countries[country].title}
            </h3>
          </div>

          <div className="space-y-2">
            {content.countries[country].territories.map((territory) => {
              const isSelected = selectedRegionId === territory.id
              const isActive = activeRegionId === territory.id
              const descriptionId = `territory-description-${territory.id}`

              return (
                <div
                  key={territory.id}
                  className={`
                    overflow-hidden rounded-xl border
                    transition-colors duration-200
                    motion-reduce:transition-none
                    ${
                      isActive
                        ? "border-foreground/30 bg-muted"
                        : "border-border bg-background"
                    }
                  `}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch") {
                      onRegionHover(territory.id)
                    }
                  }}
                  onPointerLeave={() => onRegionHover(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isSelected}
                    aria-controls={descriptionId}
                    onClick={() => onRegionSelect(territory.id)}
                    onFocus={() => onRegionHover(territory.id)}
                    onBlur={() => onRegionHover(null)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2"
                  >
                    <span className="font-medium">
                      {territory.name}
                    </span>

                    <ChevronDown
                      aria-hidden="true"
                      className={`
                        size-4 shrink-0 text-muted-foreground
                        transition-transform duration-200
                        motion-reduce:transition-none
                        ${isSelected ? "rotate-180" : ""}
                      `}
                    />
                  </button>

                  <div
                    id={descriptionId}
                    hidden={!isSelected}
                    className="px-5 pb-5"
                  >
                    <p className="text-sm leading-6 text-muted-foreground">
                      {territory.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}