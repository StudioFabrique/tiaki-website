import { z } from "zod"
import { requiredText } from "@/lib/cms/validation"


export const cooperationHeroSchema = z.object({
  title: requiredText,
  description: requiredText,
  image: z.object({
    src: requiredText,
    alt: z.string(),
  }),
})

const cooperationCountrySchema = z.object({
  title: requiredText,
  description: requiredText,
  strengths: z.array(requiredText).min(1),
})

export const cooperationContextSchema = z.object({
  title: requiredText,
  description: requiredText,
  countries: z.object({
    france: cooperationCountrySchema,
    spain: cooperationCountrySchema,
  }),
  complementarity: z.object({
    title: requiredText,
    description: requiredText,
  }),
  note: requiredText,
})

const cooperationTerritorySchema = z.object({
  id: requiredText,
  name: requiredText,
  description: requiredText,
})

export const cooperationTerritoriesSchema = z.object({
  title: requiredText,
  description: requiredText,
  countries: z.object({
    france: z.object({
      title: requiredText,
      territories: z.array(cooperationTerritorySchema).min(1),
    }),
    spain: z.object({
      title: requiredText,
      territories: z.array(cooperationTerritorySchema).min(1),
    }),
  }),
  mapLabel: requiredText,
  note: requiredText,
})

const cooperationPillarSchema = z.object({
  title: requiredText,
  description: requiredText,
})

export const cooperationPillarsSchema = z.object({
  title: requiredText,
  description: requiredText,
  items: z.object({
    knowledgeSharing: cooperationPillarSchema,
    bestPractices: cooperationPillarSchema,
    coCreation: cooperationPillarSchema,
    digitalInnovation: cooperationPillarSchema,
  }),
})

export const cooperationFundingSchema = z.object({
  title: requiredText,
  description: requiredText,
  programme: z.object({
    name: requiredText,
    description: requiredText,
    websiteUrl: z.string().url(),
    websiteLinkLabel: requiredText,
  }),
  funding: z.object({
    title: requiredText,
    description: requiredText,
  }),
})

export const cooperationPartnersCTASchema = z.object({
  title: requiredText,
  description: requiredText,
  ctaLabel: requiredText,
})

export const cooperationPageSchema = z.object({
  hero: cooperationHeroSchema,
  context: cooperationContextSchema,
  territories: cooperationTerritoriesSchema,
  pillars: cooperationPillarsSchema,
  funding: cooperationFundingSchema,
  partnersCTA: cooperationPartnersCTASchema,
})