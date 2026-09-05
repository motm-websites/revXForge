import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { EcosystemGraphic } from '../components/graphics/EcosystemGraphic'

export default function AboutPage() {
  return (
    <InnerPageTemplate
      page={PAGES.about}
      eyebrow="About"
      graphic={<EcosystemGraphic />}
      ctaTitle="See the standards behind the evidence"
      ctaDescription="Read the methodology and editorial standards that govern everything RevXForge publishes."
    />
  )
}
