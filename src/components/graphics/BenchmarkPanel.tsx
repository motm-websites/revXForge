const bars = [42, 68, 55, 84, 61, 90, 47]

export function BenchmarkPanel() {
  return (
    <div
      className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Pipeline Coverage
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-foreground">Sample output</p>
        </div>
        <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-display text-xs font-semibold text-primary">
          Illustrative
        </span>
      </div>

      <div className="mt-6 flex h-28 gap-2">
        {bars.map((h, i) => (
          <div key={i} className="relative h-full flex-1 overflow-hidden rounded-t-sm bg-foreground/10">
            <div
              className={`absolute bottom-0 left-0 w-full rounded-t-sm ${i === 5 ? 'bg-primary' : 'bg-foreground/25'}`}
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
        <div>
          <p className="text-xs text-muted-foreground">Win rate</p>
          <p className="font-display text-sm font-semibold text-foreground">24%</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Sales cycle</p>
          <p className="font-display text-sm font-semibold text-foreground">58 days</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Segment</p>
          <p className="font-display text-sm font-semibold text-foreground">Mid-market</p>
        </div>
      </div>
    </div>
  )
}
