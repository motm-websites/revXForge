import { useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { LinkButton } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import type { CtaLink } from '../../data/types'
import type { PageImage } from '../../data/pageImages'

interface PageHeroProps {
  eyebrow: string
  h1: string
  hero: string
  ctaPrimary?: CtaLink
  ctaSecondary?: CtaLink
  graphic?: ReactNode
  image?: PageImage
}

export function PageHero({ eyebrow, h1, hero, ctaPrimary, ctaSecondary, graphic, image }: PageHeroProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = frameRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: px * 10, y: py * 8 })
  }

  function handleMouseEnter() {
    setHovered(true)
  }

  function handleMouseLeave() {
    setHovered(false)
    setOffset({ x: 0, y: 0 })
  }

  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-16 sm:py-24">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-24 right-[-8%] h-[380px] w-[460px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-25%] left-[-6%] h-[320px] w-[320px] rounded-full bg-secondary/10 blur-[110px]" />

      <div className="container-px relative mx-auto grid max-w-container items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-6">
          <span className="reveal kicker text-primary">{eyebrow}</span>
          <h1
            className="reveal font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl lg:text-[3.25rem]"
            style={{ animationDelay: '80ms' }}
          >
            {h1}
          </h1>
          <p className="reveal max-w-xl text-lg leading-relaxed text-foreground/70" style={{ animationDelay: '160ms' }}>
            {hero}
          </p>
          {(ctaPrimary || ctaSecondary) && (
            <div className="reveal mt-2 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              {ctaPrimary && (
                <LinkButton to={ctaPrimary.to} variant="primary" size="lg">
                  {ctaPrimary.label}
                </LinkButton>
              )}
              {ctaSecondary && (
                <LinkButton to={ctaSecondary.to} variant="outline" size="lg">
                  {ctaSecondary.label}
                </LinkButton>
              )}
            </div>
          )}
        </div>

        {image ? (
          <Reveal variant="scale" delay={150} className="flex justify-center lg:justify-end">
            <div
              ref={frameRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="relative flex min-h-[320px] w-full max-w-md items-center justify-center overflow-hidden rounded-2xl shadow-xl ring-1 ring-border sm:min-h-[400px]"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out"
                style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${hovered ? 1.06 : 1.01})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/62 to-background/80" />
              {graphic && (
                <div
                  className="relative z-10 px-6 transition-transform duration-300 ease-out"
                  style={{ transform: `translate3d(${offset.x * -0.6}px, ${offset.y * -0.6}px, 0)` }}
                >
                  {graphic}
                </div>
              )}
            </div>
          </Reveal>
        ) : (
          graphic && (
            <Reveal variant="scale" delay={150} className="flex justify-center lg:justify-end">
              {graphic}
            </Reveal>
          )
        )}
      </div>
    </section>
  )
}
