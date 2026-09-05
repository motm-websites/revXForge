import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { GaugeGraphic } from '../components/graphics/GaugeGraphic'

export default function CalculatorsPage() {
  return (
    <InnerPageTemplate
      page={PAGES.calculators}
      eyebrow="Calculators & Tools"
      graphic={<GaugeGraphic label="Coverage estimate" sublabel="Formula shown, not hidden" />}
      ctaTitle="Turn a calculation into a full diagnosis"
      ctaDescription="A single number rarely tells the whole story — combine it with the full Revenue Engine Diagnostic."
    />
  )
}
