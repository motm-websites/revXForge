import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { GaugeGraphic } from '../components/graphics/GaugeGraphic'

export default function SourcesPage() {
  return (
    <InnerPageTemplate
      page={PAGES.sources}
      eyebrow="Sources"
      graphic={<GaugeGraphic label="Source index" sublabel="Built as research is published" />}
      ctaTitle="See how sources are evaluated"
      ctaDescription="Read the evidence hierarchy RevXForge uses before publishing a benchmark."
    />
  )
}
