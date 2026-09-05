import type { Callout } from '../../data/types'
import { Reveal } from '../ui/Reveal'

export function CalloutBox({ callout }: { callout?: Callout }) {
  if (!callout) return null
  return (
    <section className="bg-background py-4">
      <div className="container-px mx-auto max-w-container">
        <Reveal className="flex gap-4 rounded-xl border border-primary/25 bg-primary/[0.06] p-6">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0" aria-hidden="true">
            <path d="M12 9v4m0 4h.01M10.29 3.86l-8.18 14.18A2 2 0 0 0 3.82 21h16.36a2 2 0 0 0 1.71-2.96L13.71 3.86a2 2 0 0 0-3.42 0Z" stroke="hsl(var(--primary))" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-primary">{callout.label}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{callout.text}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
