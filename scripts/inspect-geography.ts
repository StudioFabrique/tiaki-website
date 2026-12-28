import { readFileSync } from "node:fs"

const countries = ["france", "spain"]

for (const country of countries) {
  const data = JSON.parse(
    readFileSync(`data/geography/${country}-regions.geojson`, "utf-8")
  )

  console.log(`\n--- ${country.toUpperCase()} ---`)
  console.log("Type:", data.type)
  console.log("Number of regions:", data.features.length)

  console.table(
    data.features.map((feature: any) => ({
      name: feature.properties.shapeName,
      id: feature.properties.shapeID,
      iso: feature.properties.shapeISO,
      geometry: feature.geometry.type,
    }))
  )
}