import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { BenchmarkPanel } from '../components/graphics/BenchmarkPanel'

export default function BenchmarksPage() {
  return (
    <InnerPageTemplate
      page={PAGES.benchmarks}
      eyebrow="Benchmarks"
      graphic={<BenchmarkPanel />}
      ctaTitle="Find out where your numbers actually stand"
      ctaDescription="Run the diagnostic to compare your pipeline, conversion and capacity against relevant evidence."
    />
  )
}
