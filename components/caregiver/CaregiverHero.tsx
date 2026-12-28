import { Container } from "@/components/layout/Container"
import type { CaregiverPageContent } from "@/lib/caregiver/types"

type CaregiverHeroProps = {
  content: CaregiverPageContent["hero"]
}

export function CaregiverHero({
  content,
}: CaregiverHeroProps) {
  return (
    <section
      aria-labelledby="caregiver-page-title"
      className="py-6 sm:py-10"
    >
      <Container>
        <div className="rounded-[2rem] bg-tiaki-green/10 px-6 py-10 sm:px-12 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h1
              id="caregiver-page-title"
              className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {content.title}
            </h1>

            <div className="mt-8 space-y-4">
              {content.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === content.paragraphs.length - 1
                      ? "text-lg font-semibold leading-8 text-foreground"
                      : "text-base leading-7 text-muted-foreground sm:text-lg"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}