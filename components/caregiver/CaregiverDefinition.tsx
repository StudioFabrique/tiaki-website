import { Container } from "@/components/layout/Container"
import type { CaregiverPageContent } from "@/lib/caregiver/types"

type CaregiverDefinitionProps = {
  content: CaregiverPageContent["definition"]
}

export function CaregiverDefinition({
  content,
}: CaregiverDefinitionProps) {
  return (
    <section
      aria-labelledby="caregiver-definition-title"
      className="py-8 sm:py-12"
    >
      <Container>
        <div
          data-a11y-layout="split"
          className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12"
        >
          {/* Définition */}
          <div>
            <h2
              id="caregiver-definition-title"
              className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              {content.title}
            </h2>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              {content.description}
            </p>
          </div>

          {/* Conditions non nécessaires */}
          <div className="rounded-[2rem] bg-tiaki-blue/20 p-6 sm:p-8">
            <h3 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              {content.requirementsTitle}
            </h3>

            <ul className="mt-6 space-y-4">
              {content.requirements.map((requirement) => (
                <li
                  key={requirement}
                  className="flex items-start gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 rounded-full bg-tiaki-green"
                  />

                  <span className="leading-7 text-foreground">
                    {requirement}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}