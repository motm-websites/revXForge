import { PAGES } from '../data/pages'
import { PAGE_IMAGES } from '../data/pageImages'
import { useSeo } from '../lib/seo'
import { PageHero } from '../components/sections/PageHero'
import { IntroSection } from '../components/sections/IntroSection'
import { ContentAreaGrid } from '../components/sections/ContentAreaGrid'
import { CalloutBox } from '../components/sections/CalloutBox'
import { FaqSection } from '../components/sections/FaqSection'
import { RelatedLinks } from '../components/sections/RelatedLinks'
import { CtaSection } from '../components/sections/CtaSection'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal } from '../components/ui/Reveal'
import { GaugeGraphic } from '../components/graphics/GaugeGraphic'

const page = PAGES.diagnostic

const INPUT_GROUPS = [
  {
    title: 'Pipeline',
    items: ['Current revenue and growth target', 'Open pipeline', 'Historical win rate'],
  },
  {
    title: 'Conversion',
    items: ['Stage conversion', 'Average deal size', 'Sales-cycle length'],
  },
  {
    title: 'Capacity',
    items: ['Rep count and ramp status', 'Required output'],
  },
  {
    title: 'Economics',
    items: ['Acquisition-channel mix', 'CAC / payback inputs where available'],
  },
]

const OUTPUTS = [
  'Pipeline Health',
  'Conversion Health',
  'Capacity Health',
  'Economics Health',
  'Priority Gaps',
  'A suggested next calculation or research asset',
]

export default function DiagnosticPage() {
  useSeo({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.path,
    faqs: page.faqs,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: page.breadcrumbLabel, path: page.path },
    ],
  })

  return (
    <>
      <PageHero
        eyebrow="Revenue Engine Diagnostic"
        h1={page.h1}
        hero={page.hero}
        ctaPrimary={page.ctaPrimary}
        ctaSecondary={page.ctaSecondary}
        graphic={<GaugeGraphic label="Priority gap" sublabel="Where to look first" />}
        image={PAGE_IMAGES.diagnostic.hero}
      />
      <IntroSection paragraphs={page.intro} image={PAGE_IMAGES.diagnostic.content} />

      <section id="how-it-works" className="scroll-mt-20 border-b border-border bg-background py-16 sm:py-24">
        <div className="container-px mx-auto max-w-container">
          <div className="mb-12">
            <SectionHeading
              eyebrow="How it works"
              title="Four input groups, compared together"
              description="The diagnostic evaluates these together — so a symptom like 'we need more leads' isn't automatically treated as the root cause."
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INPUT_GROUPS.map((group, i) => (
              <Reveal key={group.title} delay={i * 70}>
                <div className="h-full rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="font-display text-xs font-bold text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 font-display text-base font-semibold text-foreground">{group.title}</h3>
                  <ul className="mt-3 flex flex-col gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="container-px mx-auto max-w-container">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <SectionHeading
              eyebrow="Recommended outputs"
              title="What you get at the end"
              description="A directional decision-support view — not a financial audit or a guaranteed forecast."
            />
            <Reveal delay={100} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {OUTPUTS.map((output) => (
                <div
                  key={output}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 text-primary">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm text-foreground/85">{output}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <CalloutBox callout={page.callout} />
      <ContentAreaGrid heading="What the diagnostic is — and is not" areas={page.contentAreas} />
      <FaqSection faqs={page.faqs} />
      <RelatedLinks links={page.relatedLinks} />
      <CtaSection
        title="Ready to find your priority constraint?"
        description="Tell us about your revenue engine and we'll route you to the right starting point."
        primary={{ label: 'Start the Diagnostic', to: '/contact' }}
        secondary={{ label: 'See Calculators', to: '/calculators' }}
      />
    </>
  )
}
