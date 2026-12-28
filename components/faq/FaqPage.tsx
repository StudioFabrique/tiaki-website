import type { SiteLocale } from "@/lib/i18n/config"

import { getContactPage } from "@/lib/contact/getContactPage"
import { getFaqs } from "@/lib/contact/getFaqs"
import { FaqAccordion } from "@/components/faq/FaqAccordion"

type FaqPageProps = {
  locale: SiteLocale
}

export async function FaqPage({ locale }: FaqPageProps) {
  const [content, questions] = await Promise.all([
    getContactPage(locale),
    getFaqs(locale),
  ])

  return (
    <FaqAccordion
      content={content.faqSection}
      questions={questions}
      headingLevel="h1"
    />
  )
}