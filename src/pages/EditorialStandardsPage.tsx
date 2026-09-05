import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { StepsGraphic } from '../components/graphics/StepsGraphic'

export default function EditorialStandardsPage() {
  return (
    <InnerPageTemplate
      page={PAGES['editorial-standards']}
      eyebrow="Editorial Standards"
      graphic={<StepsGraphic steps={['Evidence', 'Definition', 'Sourcing', 'Review', 'Correction']} />}
      ctaTitle="See how evidence becomes a benchmark"
      ctaDescription="Read the full methodology behind every RevXForge benchmark and report."
    />
  )
}
