import type { z } from "zod"

import type {
  partnerSchema,
  partnersSchema,
  partnersHeroSchema,
  partnersOverviewSchema,
  partnersDirectorySchema,
  partnersCollaborationSchema,
  partnersFundingSchema,
  partnersPageSchema,
} from "./schema"

// Shared partner data
export type Partner = z.infer<typeof partnerSchema>

export type Partners = z.infer<typeof partnersSchema>

// Page content
export type PartnersHeroContent = z.infer<typeof partnersHeroSchema>

export type PartnersOverviewContent = z.infer<typeof partnersOverviewSchema>

export type PartnersDirectoryContent = z.infer<typeof partnersDirectorySchema>

export type PartnersCollaborationContent = z.infer<typeof partnersCollaborationSchema>

export type PartnersFundingContent = z.infer<typeof partnersFundingSchema>

export type PartnersPageContent = z.infer<typeof partnersPageSchema>