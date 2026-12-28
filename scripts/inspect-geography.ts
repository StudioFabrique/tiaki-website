import { readFileSync } from "node:fs"

type RegionFeature = {
  properties: {
    shapeName: string
    shapeID: string
    shapeISO: string
  }
  geometry: {
    type: string
  }
}

type RegionCollection = {
  type: string
  features: RegionFeature[]
}

const countries = ["france", "spain"]

for (const country of countries) {
  const data = JSON.parse(
    readFileSync(`data/geography/${country}-regions.geojson`, "utf-8")
  ) as RegionCollection

  console.log(`\n--- ${country.toUpperCase()} ---`)
  console.log("Type:", data.type)
  console.log("Number of regions:", data.features.length)

  console.table(
    data.features.map((feature) => ({
      name: feature.properties.shapeName,
      id: feature.properties.shapeID,
      iso: feature.properties.shapeISO,
      geometry: feature.geometry.type,
    }))
  )
}