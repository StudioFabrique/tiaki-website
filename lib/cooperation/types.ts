import type { z } from "zod"

import type {
  cooperationHeroSchema,
  cooperationContextSchema,
  cooperationTerritoriesSchema,
  cooperationPillarsSchema,
  cooperationFundingSchema,
  cooperationPartnersCTASchema,
  cooperationPageSchema,
} from "./schema"

export type CooperationHeroContent = z.infer<typeof cooperationHeroSchema>

export type CooperationContextContent = z.infer<typeof cooperationContextSchema>

export type CooperationTerritoriesContent = z.infer<typeof cooperationTerritoriesSchema>

export type CooperationPillarsContent = z.infer<typeof cooperationPillarsSchema>

export type CooperationFundingContent = z.infer<typeof cooperationFundingSchema>

export type CooperationPartnersCTAContent = z.infer<typeof cooperationPartnersCTASchema>

export type CooperationPageContent = z.infer<typeof cooperationPageSchema>