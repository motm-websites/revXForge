const stages = [
  { label: 'Qualified pipeline', width: 100 },
  { label: 'Opportunity', width: 76 },
  { label: 'Proposal', width: 54 },
  { label: 'Closed won', width: 30 },
]

export function FunnelGraphic() {
  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-2.5" aria-hidden="true">
      {stages.map((stage, i) => (
        <div key={stage.label} className="flex items-center gap-3">
          <div className="flex-1">
            <div
              className={`ml-auto h-9 rounded-md ${i === stages.length - 1 ? 'bg-primary' : 'bg-foreground/12'}`}
              style={{ width: `${stage.width}%` }}
            />
          </div>
          <span className="w-32 shrink-0 text-xs text-muted-foreground">{stage.label}</span>
        </div>
      ))}
    </div>
  )
}
