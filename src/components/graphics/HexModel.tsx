const dimensions = ['Market', 'Pipeline', 'Conversion', 'Capacity', 'Economics', 'Predictability']

function point(index: number, radius: number, center: number) {
  const angle = (Math.PI / 3) * index - Math.PI / 2
  return [center + radius * Math.cos(angle), center + radius * Math.sin(angle)]
}

export function HexModel() {
  const center = 160
  const outer = 128
  const points = dimensions.map((_, i) => point(i, outer, center))
  const polygonPoints = points.map((p) => p.join(',')).join(' ')
  const innerPolygon = dimensions.map((_, i) => point(i, outer * 0.62, center).join(',')).join(' ')

  return (
    <div className="relative mx-auto flex w-full max-w-md items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 320 320" className="w-full">
        <polygon points={polygonPoints} fill="hsl(var(--primary) / 0.06)" stroke="hsl(var(--primary) / 0.35)" strokeWidth="1" />
        <polygon points={innerPolygon} fill="none" stroke="hsl(var(--foreground))" strokeOpacity="0.1" strokeWidth="1" />
        {points.map((p, i) => (
          <line key={i} x1={center} y1={center} x2={p[0]} y2={p[1]} stroke="hsl(var(--foreground))" strokeOpacity="0.1" />
        ))}
        {points.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={4} fill="hsl(var(--primary))" />
        ))}
        <circle cx={center} cy={center} r={3} fill="hsl(var(--foreground))" fillOpacity="0.4" />
      </svg>
      {dimensions.map((label, i) => {
        const [x, y] = point(i, 152, center)
        const pct = (x / 320) * 100
        const pctY = (y / 320) * 100
        return (
          <span
            key={label}
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-xs font-semibold text-foreground/75"
            style={{ left: `${pct}%`, top: `${pctY}%` }}
          >
            {label}
          </span>
        )
      })}
    </div>
  )
}
