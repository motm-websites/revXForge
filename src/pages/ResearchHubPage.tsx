import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { FunnelGraphic } from '../components/graphics/FunnelGraphic'

export default function ResearchHubPage() {
  return (
    <InnerPageTemplate
      page={PAGES.research}
      eyebrow="Research"
      graphic={<FunnelGraphic />}
      ctaTitle="Turn research into a benchmark you can act on"
      ctaDescription="See how RevXForge research becomes segmented, sourced benchmarks."
    />
  )
}
