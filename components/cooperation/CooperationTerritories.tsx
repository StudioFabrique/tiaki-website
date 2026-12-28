"use client"

import { useState } from "react"
import { Info } from "lucide-react"

import { Container } from "@/components/layout/Container"
import { CooperationTerritoriesMap } from "./CooperationTerritoriesMap"
import { CooperationTerritoriesList } from "./CooperationTerritoriesList"

import type { CooperationTerritoriesContent } from "@/lib/cooperation/types"

type CooperationTerritoriesProps = {
  content: CooperationTerritoriesContent
}

export function CooperationTerritories({
  content,
}: CooperationTerritoriesProps) {
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null)
  const [hoveredRegionId, setHoveredRegionId] = useState<string | null>(null)

  function handleRegionSelect(id: string) {
    setSelectedRegionId((current) => (current === id ? null : id))
  }

  return (
    <section
      aria-labelledby="cooperation-territories-title"
      className="bg-muted/60 py-16 sm:py-16"
    >
      <Container>
        {/* Section header */}
        <div className="mx-auto max-w-4xl text-center">
          <h2
            id="cooperation-territories-title"
            className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            {content.title}
          </h2>

          <p className="mt-6 leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {content.description}
          </p>
        </div>

        {/* Interactive territories */}
        <div className="mx-auto mt-10 grid max-w-7xl items-start gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          {/* Map */}
          <div className="min-w-0 rounded-3xl border bg-background p-4 sm:p-8 lg:sticky lg:top-28">
            <CooperationTerritoriesMap
              content={content}
              selectedRegionId={selectedRegionId}
              hoveredRegionId={hoveredRegionId}
              onRegionSelect={handleRegionSelect}
              onRegionHover={setHoveredRegionId}
            />

            <div className="mt-1 space-y-1 text-left text-xs leading-5 text-muted-foreground">
                 <p>GeoJSON (6 ADM1) SVG | D3 Geo | T-IA-KI</p>
              <p>
                <a
                  href="https://www.geoboundaries.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-a11y-text-link
                  className="underline underline-offset-4"
                >
                  geoBoundaries
                </a>
                {" - "}
                IGN France (2022) -{" "}
                <a
                  href="https://www.etalab.gouv.fr/licence-ouverte-open-licence/"
                  className="underline underline-offset-4"
                  data-a11y-text-link
                >
                  Licence ouverte 2.0
                </a>
                {" | "}
                IGN España (2017) -{" "}
                <a
                  href="https://creativecommons.org/licenses/by/4.0/"
                  className="underline underline-offset-4"
                  data-a11y-text-link
                >
                  CC BY 4.0
                </a>
              </p>

           
            </div>
          </div>

          {/* Territories list */}
          <CooperationTerritoriesList
            content={content}
            selectedRegionId={selectedRegionId}
            hoveredRegionId={hoveredRegionId}
            onRegionSelect={handleRegionSelect}
            onRegionHover={setHoveredRegionId}
          />
        </div>

        {/* Geographic note */}
        <div className="mx-auto mt-8 flex max-w-7xl items-start gap-3 text-sm leading-6 text-muted-foreground">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <p>{content.note}</p>
        </div>
      </Container>
    </section>
  )
}
