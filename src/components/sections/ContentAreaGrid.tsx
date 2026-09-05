import type { ContentArea } from '../../data/types'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

interface ContentAreaGridProps {
  heading?: string
  eyebrow?: string
  areas: ContentArea[]
}

export function ContentAreaGrid({ heading, eyebrow, areas }: ContentAreaGridProps) {
  if (!areas.length) return null
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="container-px mx-auto max-w-container">
        {heading && (
          <div className="mb-10">
            <SectionHeading eyebrow={eyebrow} title={heading} />
          </div>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, i) => (
            <Reveal key={area.title} delay={i * 70}>
              <div className="group h-full rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md border border-primary/25 bg-primary/10 font-display text-xs font-bold text-primary">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display text-base font-semibold text-foreground">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
