const defaultSteps = ['Segment', 'Qualify', 'Motion', 'Handoff', 'Measure']

export function StepsGraphic({ steps = defaultSteps }: { steps?: string[] }) {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3" aria-hidden="true">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-4 rounded-xl border border-border bg-card px-5 py-3.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 font-display text-xs font-bold text-primary">
            {i + 1}
          </span>
          <span className="font-display text-sm font-semibold text-foreground/85">{step}</span>
          {i < steps.length - 1 && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="ml-auto text-muted-foreground">
              <path d="M2 6h8m0 0L6 2m4 4L6 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      ))}
    </div>
  )
}
