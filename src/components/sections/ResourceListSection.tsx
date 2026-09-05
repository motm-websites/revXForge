import type { ResourceList } from '../../data/types'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

export function ResourceListSection({ list }: { list?: ResourceList }) {
  if (!list) return null
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="container-px mx-auto max-w-container">
        <div className="mb-10">
          <SectionHeading title={list.heading} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {list.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <div className="flex h-full gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 font-display text-xs font-bold text-primary">
                  {list.ordered ? i + 1 : String.fromCharCode(65 + i)}
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
