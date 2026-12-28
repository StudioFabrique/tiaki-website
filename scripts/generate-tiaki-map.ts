import { readFileSync, writeFileSync } from "node:fs"
import { geoArea, geoBounds, geoPath, geoConicConformal } from "d3-geo"

import type {
  FeatureCollection,
  Polygon,
  MultiPolygon,
} from "geojson"

type RegionProperties = {
  id: string
  country: "france" | "spain"
  name: string
}

type RegionCollection = FeatureCollection<
  Polygon | MultiPolygon,
  RegionProperties
>

const regions: RegionCollection = JSON.parse(
  readFileSync("data/geography/tiaki-regions.geojson", "utf-8")
)

// SVG dimensions
const WIDTH = 1000
const HEIGHT = 800
const PADDING = 40

// Check polygon orientation
for (const feature of regions.features) {
  const polygons =
    feature.geometry.type === "Polygon"
      ? [feature.geometry.coordinates]
      : feature.geometry.coordinates

  for (const coordinates of polygons) {
    const area = geoArea({ type: "Polygon", coordinates })

    if (area > 2 * Math.PI) {
      coordinates.forEach((ring) => ring.reverse())

      console.log(`Corrected orientation: ${feature.properties.id}`)
    }
  }
}

// Configure the projection
const projection = geoConicConformal()
  .parallels([42, 46])
  .rotate([-1, 0])
  .fitExtent(
    [
      [PADDING, PADDING],
      [WIDTH - PADDING, HEIGHT - PADDING],
    ],
    regions
  )

// Inspect projection
console.log("Geographic bounds:", geoBounds(regions))
console.log("Projection scale:", projection.scale())
console.log("Projection translation:", projection.translate())

console.table(
  regions.features.map((feature) => ({
    id: feature.properties.id,
    area: geoArea(feature).toFixed(6),
    geometry: feature.geometry.type,
  }))
)

// Generate SVG paths
const pathGenerator = geoPath(projection).digits(2)

const mapData = {
  width: WIDTH,
  height: HEIGHT,
  regions: regions.features.map((feature) => {
    const path = pathGenerator(feature)

    if (!path) {
      throw new Error(
        `Unable to generate path: ${feature.properties.id}`
      )
    }

    return {
      id: feature.properties.id,
      country: feature.properties.country,
      path,
      centroid: pathGenerator.centroid(feature),
    }
  }),
}

// Export map data
writeFileSync(
  "lib/cooperation/map-data.json",
  JSON.stringify(mapData, null, 2)
)

console.log(
  `Successfully generated ${mapData.regions.length} SVG paths.`
)