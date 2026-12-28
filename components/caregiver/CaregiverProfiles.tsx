import { Container } from "@/components/layout/Container"
import type { CaregiverPageContent } from "@/lib/caregiver/types"

type CaregiverProfilesProps = {
  content: CaregiverPageContent["profiles"]
}

export function CaregiverProfiles({
  content,
}: CaregiverProfilesProps) {
  return (
    <section
      aria-labelledby="caregiver-profiles-title"
      className="py-8 sm:py-12"
    >
      <Container>
        <h2
          id="caregiver-profiles-title"
          className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        >
          {content.title}
        </h2>

        <h3 className="mt-4 font-heading text-xl font-semibold text-muted-foreground sm:text-2xl">
          {content.subtitle}
        </h3>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {content.paragraphs.map((paragraph, index) => (
            <div
              key={index}
              data-a11y-layout="card"
              className="rounded-2xl border border-border bg-muted/30 p-6 sm:p-8"
            >
              <p className="text-base leading-7 text-foreground">
                {paragraph}
              </p>
            </div>
          ))}
        </div>

        {/* Conclusion */}
        <div className="mt-6 rounded-[2rem] bg-tiaki-green/15 p-8 sm:p-10">
          <p className="max-w-4xl font-heading text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
            {content.conclusion}
          </p>
        </div>
      </Container>
    </section>
  )
}
