import type { z } from "zod"

import type {
  historyEventSchema,
  historyChapterSchema,
  historyHeroSchema,
  historyOriginsSchema,
  historyConsortiumSchema,
  historyTimelineSchema,
  historyPerspectivesSchema,
  historyCTASchema,
  historyPageSchema,
} from "./schema"

export type HistoryEvent = z.infer<typeof historyEventSchema>
export type HistoryChapter = z.infer<typeof historyChapterSchema>

export type HistoryHeroContent = z.infer<typeof historyHeroSchema>
export type HistoryOriginsContent = z.infer<typeof historyOriginsSchema>
export type HistoryConsortiumContent = z.infer<typeof historyConsortiumSchema>
export type HistoryTimelineContent = z.infer<typeof historyTimelineSchema>
export type HistoryPerspectivesContent = z.infer<typeof historyPerspectivesSchema>
export type HistoryCTAContent = z.infer<typeof historyCTASchema>

export type HistoryPageContent = z.infer<typeof historyPageSchema>

export type HistoryEventStatus = HistoryEvent["status"]
export type HistoryEventCategory = HistoryEvent["category"]
export type HistoryDatePrecision = HistoryEvent["datePrecision"]

export type HistoryTimelineLabels = HistoryTimelineContent["labels"]