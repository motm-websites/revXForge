import { Link } from 'react-router-dom'
import { useSeo, useOrganizationSchema } from '../lib/seo'
import {
  HOME_META,
  HOME_H1,
  HOME_HERO,
  HOME_INTRO,
  HOME_CORE_AREAS,
  HOME_FAQS,
  HOME_PILLARS,
  HOME_WHY,
} from '../data/home'
import { SectionHeading } from '../components/ui/SectionHeading'
import { LinkButton } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { FaqSection } from '../components/sections/FaqSection'
import { CtaSection } from '../components/sections/CtaSection'
import { GridBackdrop } from '../components/graphics/GridBackdrop'
import { HeroVisual } from '../components/graphics/HeroVisual'

const TAGS = ['Pipeline', 'Conversion', 'Capacity', 'Economics', 'Market', 'Predictability']

export default function HomePage() {
  useOrganizationSchema()
  useSeo({
    title: HOME_META.metaTitle,
    description: HOME_META.metaDescription,
    path: '/',
    faqs: HOME_FAQS,
  })

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-background py-10 sm:py-14 lg:py-16">
        {/* light industrial backdrop: blueprint dot-grid + soft brand-tinted depth */}
        <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
        <div className="pointer-events-none absolute -top-24 right-[-8%] h-[440px] w-[560px] rounded-full bg-primary/10 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-[-20%] left-[-6%] h-[380px] w-[380px] rounded-full bg-secondary/10 blur-[120px]" />

        <div className="container-px relative mx-auto grid max-w-container items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
          <div className="flex flex-col gap-6">
            <span className="reveal kicker text-primary">B2B Revenue Benchmarks &amp; Diagnostics</span>
            <h1
              className="reveal font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance text-foreground sm:text-5xl lg:text-[3.75rem]"
              style={{ animationDelay: '80ms' }}
            >
              {HOME_H1}
            </h1>
            <p className="reveal max-w-xl text-lg leading-relaxed text-foreground/70" style={{ animationDelay: '160ms' }}>
              {HOME_HERO}
            </p>
            <div className="reveal mt-2 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              <LinkButton to="/diagnostic" variant="primary" size="lg">
                Diagnose Your Revenue Engine
              </LinkButton>
              <LinkButton to="/benchmarks" variant="outline" size="lg">
                Explore Revenue Benchmarks
              </LinkButton>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Marquee tag strip */}
      <div className="dark overflow-hidden border-b border-border bg-background py-4">
        <div className="flex w-max animate-marquee gap-10">
          {[...TAGS, ...TAGS, ...TAGS].map((tag, i) => (
            <span key={i} className="font-display text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {tag} <span className="mx-4 text-primary/50">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* Value proposition */}
      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="container-px mx-auto max-w-container">
          <div className="grid gap-12 lg:grid-cols-2">
            <SectionHeading eyebrow="The problem" title="Revenue teams don't lack metrics. They lack context." />
            <Reveal delay={100} className="flex flex-col gap-5">
              {HOME_INTRO.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-foreground/80 sm:text-lg">
                  {p}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Six dimensions */}
      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="container-px mx-auto max-w-container">
          <div className="mb-12">
            <SectionHeading
              eyebrow="Core content areas"
              title="Six dimensions of a B2B revenue engine"
              description="Every RevXForge resource maps back to one of these — so you always know what you're looking at and why it matters."
            />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {HOME_CORE_AREAS.map((area, i) => (
              <Reveal key={area.title} delay={i * 60}>
                <Link
                  to={area.to}
                  className="group flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-primary/40 hover:shadow-lg"
                >
                  <span className="font-display text-xs font-bold text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-sm font-semibold text-foreground">{area.title}</span>
                  <span className="text-xs leading-relaxed text-muted-foreground">{area.description}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars / offerings */}
      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="container-px mx-auto max-w-container">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="What RevXForge offers"
              title="Research, benchmarks, calculators and diagnosis — in one place"
            />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 70}>
                <div className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
                  </div>
                  <Link
                    to={pillar.to}
                    className="inline-flex items-center gap-2 font-display text-sm font-semibold text-primary"
                  >
                    {pillar.cta}
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="transition-transform group-hover:translate-x-1">
                      <path d="M2 6h8m0 0L6 2m4 4L6 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why RevXForge */}
      <section className="dark relative overflow-hidden border-b border-border bg-background py-16 sm:py-24">
        <GridBackdrop />
        <div className="container-px relative mx-auto max-w-container">
          <div className="mb-12">
            <SectionHeading eyebrow="Why RevXForge" title="Evidence before assertion, always" />
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {HOME_WHY.map((item, i) => (
              <Reveal key={item.title} delay={i * 70} className="flex gap-5">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-display text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={HOME_FAQS} title="Common questions about revenue benchmarking" />

      <CtaSection
        title="Find out what's really blocking your revenue growth"
        description="Run the Revenue Engine Diagnostic — a structured assessment across pipeline, conversion, capacity and economics."
        primary={{ label: 'Diagnose Your Revenue Engine', to: '/diagnostic' }}
        secondary={{ label: 'Explore Revenue Benchmarks', to: '/benchmarks' }}
      />
    </>
  )
}
