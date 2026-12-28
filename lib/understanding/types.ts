import { z } from "zod"

import {
  understandingHeroSchema,
  understandingDefinitionSchema,
  understandingProfilesSchema,
  understandingKeyFiguresSchema,
  understandingChallengesSchema,
  understandingNeedsSchema,
  understandingRecognitionSchema,
  understandingSupportSchemesSchema,
  understandingPageSchema,
} from "./schema"

export type UnderstandingHeroContent = z.infer<typeof understandingHeroSchema>

export type UnderstandingDefinitionContent = z.infer<typeof understandingDefinitionSchema>

export type UnderstandingProfilesContent = z.infer<typeof understandingProfilesSchema>

export type UnderstandingKeyFiguresContent = z.infer<typeof understandingKeyFiguresSchema>

export type UnderstandingChallengesContent = z.infer<typeof understandingChallengesSchema>

export type UnderstandingNeedsContent = z.infer<typeof understandingNeedsSchema>

export type UnderstandingRecognitionContent = z.infer<typeof understandingRecognitionSchema>

export type UnderstandingSupportSchemesContent = z.infer<typeof understandingSupportSchemesSchema>

export type UnderstandingPageContent = z.infer<typeof understandingPageSchema>