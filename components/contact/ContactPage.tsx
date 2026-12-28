import type { SiteLocale } from "@/lib/i18n/config"

import { getContactPage } from "@/lib/contact/getContactPage"

import { Container } from "@/components/layout/Container"
import { ContactHero } from "@/components/contact/ContactHero"
import { ContactForm } from "@/components/contact/ContactForm"

type ContactPageProps = {
  locale: SiteLocale
}

export async function ContactPage({ locale }: ContactPageProps) {
  const content = await getContactPage(locale)

  return (
    <>
      <ContactHero
        title={content.hero.title}
        description={content.hero.description}
      />

      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="mx-auto w-full max-w-3xl rounded-2xl border border-border bg-background p-5 sm:p-8">
            <section aria-labelledby="contact-form-title">
              <ContactForm
                locale={locale}
                content={content.contactForm}
              />
            </section>
          </div>
        </Container>
      </section>
    </>
  )
}