interface GaugeProps {
  label: string
  sublabel: string
}

export function GaugeGraphic({ label, sublabel }: GaugeProps) {
  const circumference = 2 * Math.PI * 54
  return (
    <div className="flex flex-col items-center gap-3" aria-hidden="true">
      <svg width="132" height="132" viewBox="0 0 132 132">
        <circle cx="66" cy="66" r="54" fill="none" stroke="hsl(var(--foreground))" strokeOpacity="0.1" strokeWidth="10" />
        <circle
          cx="66"
          cy="66"
          r="54"
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * 0.32}
          transform="rotate(-90 66 66)"
        />
      </svg>
      <div className="text-center">
        <p className="font-display text-sm font-semibold text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{sublabel}</p>
      </div>
    </div>
  )
}
