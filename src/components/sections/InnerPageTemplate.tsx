import type { ReactNode } from 'react'
import type { PageContent } from '../../data/types'
import { useSeo } from '../../lib/seo'
import { PAGE_IMAGES } from '../../data/pageImages'
import { PageHero } from './PageHero'
import { IntroSection } from './IntroSection'
import { ContentAreaGrid } from './ContentAreaGrid'
import { ResourceListSection } from './ResourceListSection'
import { CalloutBox } from './CalloutBox'
import { FaqSection } from './FaqSection'
import { RelatedLinks } from './RelatedLinks'
import { CtaSection } from './CtaSection'

interface InnerPageTemplateProps {
  page: PageContent
  eyebrow: string
  graphic?: ReactNode
  ctaTitle?: string
  ctaDescription?: string
}

export function InnerPageTemplate({ page, eyebrow, graphic, ctaTitle, ctaDescription }: InnerPageTemplateProps) {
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

  const images = PAGE_IMAGES[page.path.replace('/', '')]

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        h1={page.h1}
        hero={page.hero}
        ctaPrimary={page.ctaPrimary}
        ctaSecondary={page.ctaSecondary}
        graphic={graphic}
        image={images?.hero}
      />
      <IntroSection paragraphs={page.intro} image={images?.content} />
      <CalloutBox callout={page.callout} />
      <ContentAreaGrid heading={page.contentAreasHeading} areas={page.contentAreas} />
      <ResourceListSection list={page.resourceList} />
      <FaqSection faqs={page.faqs} />
      <RelatedLinks links={page.relatedLinks} />
      <CtaSection
        title={ctaTitle ?? 'Ready to see where your revenue engine stands?'}
        description={ctaDescription ?? 'Run the Revenue Engine Diagnostic to find the constraint worth addressing first.'}
        primary={{ label: 'Run the Diagnostic', to: '/diagnostic' }}
        secondary={{ label: 'Talk to Us', to: '/contact' }}
      />
    </>
  )
}
