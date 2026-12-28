import { z } from "zod"

const requiredText = z.string().trim().min(1)

export const historyEventSchema = z.object({
  id: requiredText,
  title: requiredText,
  description: requiredText,

  startDate: z.string().date(),
  endDate: z.string().date().optional(),
  dateLabel: requiredText,

  datePrecision: z.enum([
    "day",
    "month",
    "year",
    "approximate",
    "range",
  ]),

  status: z.enum([
    "completed",
    "in-progress",
    "planned",
  ]),

  category: z.enum([
    "origin",
    "partnership",
    "funding",
    "research",
    "development",
    "communication",
    "experimentation",
    "sustainability",
  ]),

  partnerIds: z.array(requiredText).optional(),

  sources: z.array(
    z.object({
      title: requiredText,
      reference: requiredText,
      url: z.string().url().optional(),
    })
  ).optional(),
})

export const historyChapterSchema = z.object({
  year: z.number().int().positive(),
  title: requiredText,
  description: requiredText,

  highlight: z.object({
    value: requiredText.optional(),
    label: requiredText,
  }).optional(),

  events: z.array(historyEventSchema).min(1),
})

export const historyHeroSchema = z.object({
  title: requiredText,
  description: requiredText,
  image: z.object({
    src: requiredText,
    alt: z.string(),
  }),
})

export const historyOriginsSchema = z.object({
  title: requiredText,
  description: requiredText,
  paragraphs: z.array(requiredText).min(1),
})

export const historyConsortiumSchema = z.object({
  title: requiredText,
  description: requiredText,
  paragraphs: z.array(requiredText).min(1),
})

export const historyTimelineSchema = z.object({
  eyebrow: requiredText,
  title: requiredText,
  description: requiredText,

  labels: z.object({
    chapter: requiredText,
    of: requiredText,
    previous: requiredText,
    next: requiredText,
    play: requiredText,
    pause: requiredText,
  }),

  statusLabels: z.object({
    completed: requiredText,
    "in-progress": requiredText,
    planned: requiredText,
  }),

  chapters: z.array(historyChapterSchema)
    .min(1)
    .refine(
      (chapters) =>
        new Set(chapters.map((chapter) => chapter.year)).size
        === chapters.length,
      { message: "Chapter years must be unique" }
    )
    .refine(
      (chapters) =>
        chapters.every(
          (chapter, index) =>
            index === 0 ||
            chapter.year > chapters[index - 1].year
        ),
      { message: "Chapters must be in chronological order" }
    ),
})

export const historyPerspectivesSchema = z.object({
  title: requiredText,
  description: requiredText,
  paragraphs: z.array(requiredText).min(1),
})

export const historyCTASchema = z.object({
  title: requiredText,
  description: requiredText,
  partnersLinkLabel: requiredText,
  cooperationLinkLabel: requiredText,
})

export const historyPageSchema = z.object({
  hero: historyHeroSchema,
  origins: historyOriginsSchema,
  consortium: historyConsortiumSchema,
  timeline: historyTimelineSchema,
  perspectives: historyPerspectivesSchema,
  cta: historyCTASchema,
})