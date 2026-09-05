import { Link } from 'react-router-dom'
import { PAGES } from '../data/pages'
import { PAGE_IMAGES } from '../data/pageImages'
import { useSeo } from '../lib/seo'
import { PageHero } from '../components/sections/PageHero'
import { FaqSection } from '../components/sections/FaqSection'
import { RelatedLinks } from '../components/sections/RelatedLinks'
import { CtaSection } from '../components/sections/CtaSection'
import { HexModel } from '../components/graphics/HexModel'

const page = PAGES.topics

const HUB_LINKS: Record<string, { id: string; links: { label: string; to: string }[] }> = {
  Pipeline: {
    id: 'pipeline',
    links: [
      { label: 'Research', to: '/research' },
      { label: 'Benchmarks', to: '/benchmarks' },
      { label: 'Pipeline Calculator', to: '/calculators' },
      { label: 'Framework', to: '/frameworks' },
      { label: 'Playbook', to: '/playbooks' },
    ],
  },
  Conversion: {
    id: 'conversion',
    links: [
      { label: 'Research', to: '/research' },
      { label: 'Benchmarks', to: '/benchmarks' },
      { label: 'Conversion Calculator', to: '/calculators' },
      { label: 'Diagnostic', to: '/diagnostic' },
    ],
  },
  Capacity: {
    id: 'capacity',
    links: [
      { label: 'Research', to: '/research' },
      { label: 'Benchmarks', to: '/benchmarks' },
      { label: 'Capacity Calculator', to: '/calculators' },
      { label: 'Founder Education', to: '/founder-education' },
    ],
  },
  Economics: {
    id: 'economics',
    links: [
      { label: 'Research', to: '/research' },
      { label: 'Benchmarks', to: '/benchmarks' },
      { label: 'GTM Economics Calculator', to: '/calculators' },
    ],
  },
  'Market & GTM': {
    id: 'market-gtm',
    links: [
      { label: 'Research', to: '/research' },
      { label: 'Frameworks', to: '/frameworks' },
      { label: 'Playbooks', to: '/playbooks' },
    ],
  },
  Predictability: {
    id: 'predictability',
    links: [
      { label: 'Research', to: '/research' },
      { label: 'Frameworks', to: '/frameworks' },
    ],
  },
}

export default function TopicsPage() {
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
      <PageHero eyebrow="Topics" h1={page.h1} hero={page.hero} graphic={<HexModel />} image={PAGE_IMAGES.topics.hero} />

      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="container-px mx-auto max-w-container">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {page.resourceList?.items.map((item, i) => {
              const hub = HUB_LINKS[item.title]
              return (
                <div
                  key={item.title}
                  id={hub?.id}
                  className="reveal scroll-mt-24 rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <h2 className="font-display text-xl font-bold text-foreground">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {hub?.links.map((link) => (
                      <Link
                        key={link.to + link.label}
                        to={link.to}
                        className="rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <FaqSection faqs={page.faqs} />
      <RelatedLinks links={page.relatedLinks} />
      <CtaSection
        title="Not sure which problem to start with?"
        description="Run the Revenue Engine Diagnostic and let the priority gap point you to the right topic."
        primary={{ label: 'Run the Diagnostic', to: '/diagnostic' }}
        secondary={{ label: 'Explore Research', to: '/research' }}
      />
    </>
  )
}
