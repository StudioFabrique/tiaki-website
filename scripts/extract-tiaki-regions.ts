import { readFileSync, writeFileSync } from "node:fs"
import { z } from "zod"

const featureCollectionSchema = z.object({
  type: z.literal("FeatureCollection"),
  features: z.array(
    z.object({
      type: z.literal("Feature"),
      properties: z.object({
        shapeID: z.string(),
        shapeName: z.string(),
      }),
      geometry: z.object({
        type: z.enum(["Polygon", "MultiPolygon"]),
        coordinates: z.array(z.unknown()),
      }),
    })
  ),
})

const regionMappings = {
  france: {
    "19338628B12418907782041": "nouvelle-aquitaine",
    "19338628B57683459369229": "occitanie",
  },
  spain: {
    "25490228B33348776534112": "navarre",
    "25490228B56567998760255": "basque-country",
    "25490228B61325010384209": "aragon",
    "25490228B80227492032103": "catalonia",
  },
}

const features = Object.entries(regionMappings).flatMap(
  ([country, mapping]) => {
    const data = featureCollectionSchema.parse(
      JSON.parse(
        readFileSync(
          `data/geography/${country}-regions.geojson`,
          "utf-8"
        )
      )
    )

    return Object.entries(mapping).map(([shapeID, id]) => {
      const feature = data.features.find(
        (item) => item.properties.shapeID === shapeID
      )

      if (!feature) {
        throw new Error(`Region not found: ${id}`)
      }

      return {
        type: "Feature" as const,
        properties: {
          id,
          country,
          name: feature.properties.shapeName,
        },
        geometry: feature.geometry,
      }
    })
  }
)

writeFileSync(
  "data/geography/tiaki-regions.geojson",
  JSON.stringify({ type: "FeatureCollection", features })
)

console.table(features.map((feature) => feature.properties))
console.log(`Successfully extracted ${features.length} regions.`)