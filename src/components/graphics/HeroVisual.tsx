import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { BenchmarkPanel } from './BenchmarkPanel'

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: px * 12, y: py * 10 })
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex h-[380px] w-full max-w-lg items-center justify-center sm:h-[440px] lg:mx-0 lg:h-[520px] lg:max-w-none lg:justify-end"
    >
      {/* art-directed industrial photo panel, offset + rotated for editorial asymmetry */}
      <div
        className="animate-fade-scale absolute right-2 top-0 w-[78%] max-w-[420px] -rotate-2 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-border transition-transform duration-300 ease-out sm:w-[420px] lg:right-4"
        style={{ transform: `rotate(-2deg) translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      >
        <img
          src="/images/hero-industrial.jpg"
          alt="Industrial manufacturing facility representing the operational rigor behind RevXForge's revenue engine research"
          className="h-[300px] w-full object-cover sm:h-[360px] lg:h-[420px]"
          loading="eager"
          width="420"
          height="420"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-primary/10" />
      </div>

      {/* floating micro-chips */}
      <div
        className="pointer-events-none absolute left-0 top-4 hidden animate-float items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-md sm:flex"
        style={{ animationDelay: '0.6s' }}
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Win rate 24%
      </div>
      <div
        className="pointer-events-none absolute right-4 top-2 hidden animate-float items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground shadow-md sm:flex lg:right-10"
        style={{ animationDelay: '1.4s' }}
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-secondary" /> Coverage 3.4x
      </div>

      {/* benchmark data card breaking out of the photo frame */}
      <div
        className="reveal absolute bottom-0 left-0 z-10 w-[88%] max-w-[380px] transition-transform duration-300 ease-out sm:w-[360px] lg:left-0 lg:right-auto"
        style={{ animationDelay: '260ms', transform: `translate3d(${offset.x * -0.4}px, ${offset.y * -0.4}px, 0)` }}
      >
        <BenchmarkPanel />
      </div>
    </div>
  )
}
