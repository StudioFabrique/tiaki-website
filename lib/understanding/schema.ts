import { z } from "zod"
import { requiredText } from "@/lib/cms/validation"

export const understandingHeroSchema = z.object({
  title: requiredText,
  description: requiredText,
  ctaLabel: requiredText,
})

const understandingTextCardSchema = z.object({
  title: requiredText,
  description: requiredText,
})

export const understandingDefinitionSchema = z.object({
  title: requiredText,
  description: requiredText,
  caregiver: understandingTextCardSchema,
  professional: understandingTextCardSchema,
  activitiesTitle: requiredText,
  activities: z.object({
    emotionalSupport: understandingTextCardSchema,
    organization: understandingTextCardSchema,
    administrativeSupport: understandingTextCardSchema,
    dailySupport: understandingTextCardSchema,
    accompaniment: understandingTextCardSchema,
    coordination: understandingTextCardSchema,
  }),
  glossary: understandingTextCardSchema,
  glossaryLinkLabel: requiredText,
})

export const understandingProfilesSchema = z.object({
  title: requiredText,
  description: requiredText,
  items: z.object({
    partners: understandingTextCardSchema,
    parents: understandingTextCardSchema,
    adultChildren: understandingTextCardSchema,
    youngCaregivers: understandingTextCardSchema,
  }),
  note: requiredText,
})

const understandingCountryFigureSchema = z.object({
  title: requiredText,
  value: z.number().int().positive(),
  year: z.number().int().min(1900).max(2100),
  label: requiredText,
  description: requiredText,
  sourceName: requiredText,
  sourceUrl: z.string().url(),
})

export const understandingKeyFiguresSchema = z.object({
  title: requiredText,
  description: requiredText,
  countries: z.object({
    france: understandingCountryFigureSchema,
    spain: understandingCountryFigureSchema,
  }),
  methodologyNote: requiredText,
})

export const understandingChallengesSchema = z.object({
  title: requiredText,
  description: requiredText,

  items: z.object({
    physicalFatigue: understandingTextCardSchema,
    mentalLoad: understandingTextCardSchema,
    socialIsolation: understandingTextCardSchema,
    workLifeBalance: understandingTextCardSchema,
    administrativeComplexity: understandingTextCardSchema,
    lackOfSupport: understandingTextCardSchema,
  }),

  respite: understandingTextCardSchema,

  note: requiredText,
})

export const understandingNeedsSchema = z.object({
  title: requiredText,
  description: requiredText,

  items: z.object({
    information: understandingTextCardSchema,
    rights: understandingTextCardSchema,
    emotionalSupport: understandingTextCardSchema,
    training: understandingTextCardSchema,
    coordination: understandingTextCardSchema,
    respite: understandingTextCardSchema,
  }),

  projectApproach: understandingTextCardSchema,
})

const understandingCountryRecognitionSchema = z.object({
  title: requiredText,
  terminology: z.object({
    title: requiredText,
    terms: z.array(requiredText).min(1),
  }),
  definition: understandingTextCardSchema,
  recognition: understandingTextCardSchema,
  legalFramework: z.object({
    title: requiredText,
    references: z
      .array(
        z.object({
          title: requiredText,
          description: requiredText,
          url: z.string().url(),
        })
      )
      .min(1),
  }),
})

export const understandingRecognitionSchema = z.object({
  title: requiredText,
  description: requiredText,
  countries: z.object({
    france: understandingCountryRecognitionSchema,
    spain: understandingCountryRecognitionSchema,
  }),
  sourceLinkLabel: requiredText,
  note: requiredText,
})

const understandingSupportSchemeCategorySchema = z.object({
  title: requiredText,
  france: z.array(understandingTextCardSchema).min(1),
  spain: z.array(understandingTextCardSchema).min(1),
})

export const understandingSupportSchemesSchema = z.object({
  title: requiredText,
  description: requiredText,

  countryLabels: z.object({
    france: requiredText,
    spain: requiredText,
  }),

  categories: z.object({
    financialSupport: understandingSupportSchemeCategorySchema,
    workLifeBalance: understandingSupportSchemeCategorySchema,
    respite: understandingSupportSchemeCategorySchema,
    training: understandingSupportSchemeCategorySchema,
    information: understandingSupportSchemeCategorySchema,
  }),

  resources: understandingTextCardSchema,
  resourcesLinkLabel: requiredText,

  note: requiredText,
})

export const understandingPageSchema = z.object({
  hero: understandingHeroSchema,
  definition: understandingDefinitionSchema,
  profiles: understandingProfilesSchema,
  keyFigures: understandingKeyFiguresSchema,
  challenges: understandingChallengesSchema,
  needs: understandingNeedsSchema,
  recognition: understandingRecognitionSchema,
  supportSchemes: understandingSupportSchemesSchema,
})
