import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { BenchmarkPanel } from '../components/graphics/BenchmarkPanel'

export default function ReportsPage() {
  return (
    <InnerPageTemplate
      page={PAGES.reports}
      eyebrow="Reports"
      graphic={<BenchmarkPanel />}
      ctaTitle="See the methodology behind every report"
      ctaDescription="Every report follows the same evidence hierarchy and disclosure standard."
    />
  )
}
