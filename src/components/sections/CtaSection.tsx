import { GridBackdrop } from '../graphics/GridBackdrop'
import { LinkButton } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import type { CtaLink } from '../../data/types'

interface CtaSectionProps {
  title: string
  description: string
  primary: CtaLink
  secondary?: CtaLink
}

export function CtaSection({ title, description, primary, secondary }: CtaSectionProps) {
  return (
    <section className="dark relative overflow-hidden bg-background py-20 sm:py-24">
      <GridBackdrop />
      <Reveal className="container-px relative mx-auto flex max-w-container flex-col items-center gap-6 text-center">
        <h2 className="max-w-2xl font-display text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-foreground/65 sm:text-lg">{description}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <LinkButton to={primary.to} variant="primary" size="lg">
            {primary.label}
          </LinkButton>
          {secondary && (
            <LinkButton to={secondary.to} variant="outline" size="lg">
              {secondary.label}
            </LinkButton>
          )}
        </div>
      </Reveal>
    </section>
  )
}
