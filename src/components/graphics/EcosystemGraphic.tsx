export function EcosystemGraphic() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4" aria-hidden="true">
      <div className="rounded-xl border border-border bg-card px-6 py-3">
        <p className="font-display text-sm font-semibold text-foreground/80">MOTM Technologies</p>
      </div>
      <div className="h-8 w-px bg-border" />
      <div className="rounded-xl border border-primary/40 bg-primary/10 px-6 py-3.5">
        <p className="font-display text-sm font-bold text-foreground">RevXForge</p>
        <p className="text-[11px] text-muted-foreground">Research · Benchmarks · Diagnostics</p>
      </div>
      <div className="flex gap-6">
        <div className="h-8 w-px bg-border" />
        <div className="h-8 w-px bg-border" />
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <div className="rounded-lg border border-border bg-card px-4 py-2 text-xs text-muted-foreground">IndiGTM</div>
        <div className="rounded-lg border border-border bg-card px-4 py-2 text-xs text-muted-foreground">ExportGTM</div>
        <div className="rounded-lg border border-border bg-card px-4 py-2 text-xs text-muted-foreground">Other specialists</div>
      </div>
    </div>
  )
}
