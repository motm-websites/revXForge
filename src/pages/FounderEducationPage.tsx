import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { GaugeGraphic } from '../components/graphics/GaugeGraphic'

export default function FounderEducationPage() {
  return (
    <InnerPageTemplate
      page={PAGES['founder-education']}
      eyebrow="Founder Education"
      graphic={<GaugeGraphic label="Revenue readiness" sublabel="Fundamentals before scale" />}
      ctaTitle="Put the fundamentals to work"
      ctaDescription="Run the Revenue Engine Diagnostic to see which fundamentals need attention first."
    />
  )
}
