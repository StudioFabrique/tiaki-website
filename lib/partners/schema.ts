import { z } from "zod"
import { requiredText } from "@/lib/cms/validation"

export const partnerSchema = z.object({
  id: requiredText,
  name: requiredText,
  shortName: requiredText.optional(),
  logo: requiredText,
  backgroundImage: requiredText,
  country: z.enum(["france", "spain"]),
  regionId: requiredText,
  role: z.enum(["lead", "partner"]),
  description: requiredText,
  contribution: requiredText,
  expertiseAreas: z.array(requiredText).min(1),
  websiteUrl: z.string().url().optional(),
})

export const partnersSchema = z
  .array(partnerSchema)
  .min(1)
  .refine(
    (partners) =>
      new Set(partners.map((partner) => partner.id)).size === partners.length,
    { message: "Partner IDs must be unique" }
  )
  .refine(
    (partners) =>
      partners.filter((partner) => partner.role === "lead").length === 1,
    { message: "Exactly one lead partner is required" }
  )

export const partnersHeroSchema = z.object({
  title: requiredText,
  description: requiredText,
  image: z.object({
    src: requiredText,
    alt: z.string(),
  }),
})

export const partnersOverviewSchema = z.object({
  title: requiredText,
  description: requiredText,
  labels: z.object({
    partners: requiredText,
    countries: requiredText,
    regions: requiredText,
  }),
})

export const partnersDirectorySchema = z.object({
  title: requiredText,
  description: requiredText,
  leadRoleLabel: requiredText,

  countryLabels: z.object({
    france: requiredText,
    spain: requiredText,
  }),

  contributionLabel: requiredText,
  expertiseLabel: requiredText,
  websiteLinkLabel: requiredText,

  animationLabels: z.object({
    stop: requiredText,
    restart: requiredText,
  }),
})

const expertiseAreaSchema = z.object({
  title: requiredText,
  description: requiredText,
})

export const partnersCollaborationSchema = z.object({
  title: requiredText,
  description: requiredText,
  items: z.object({
    research: expertiseAreaSchema,
    care: expertiseAreaSchema,
    technology: expertiseAreaSchema,
    training: expertiseAreaSchema,
  }),
  animationLabels: z.object({
    stop: requiredText,
    restart: requiredText,
  }),
})

export const partnersFundingSchema = z.object({
  title: requiredText,
  description: requiredText,
  budget: z.object({
    total: z.number().positive(),
    coFundingRate: z.number().min(0).max(100),
    currency: z.literal("EUR"),
  }),
  period: z.object({
    startDate: requiredText,
    endDate: requiredText,
  }),
  labels: z.object({
    totalBudget: requiredText,
    europeanFunding: requiredText,
    duration: requiredText,
  }),
  programme: z.object({
    name: requiredText,
    description: requiredText,
    websiteUrl: z.string().url(),
    websiteLinkLabel: requiredText,
  }),
  fundingStatement: requiredText,
})

export const partnersPageSchema = z.object({
  hero: partnersHeroSchema,
  overview: partnersOverviewSchema,
  directory: partnersDirectorySchema,
  collaboration: partnersCollaborationSchema,
  funding: partnersFundingSchema,
})
