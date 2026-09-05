import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { GaugeGraphic } from '../components/graphics/GaugeGraphic'

export default function MethodologyPage() {
  return (
    <InnerPageTemplate
      page={PAGES.methodology}
      eyebrow="Methodology"
      graphic={<GaugeGraphic label="Evidence quality" sublabel="Six checks before publishing" />}
      ctaTitle="See the standards behind the methodology"
      ctaDescription="Read our editorial standards for sourcing, corrections and disclosure."
    />
  )
}
