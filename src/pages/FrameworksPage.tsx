import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { HexModel } from '../components/graphics/HexModel'

export default function FrameworksPage() {
  return (
    <InnerPageTemplate
      page={PAGES.frameworks}
      eyebrow="Frameworks"
      graphic={<HexModel />}
      ctaTitle="Turn the framework into a sequence of actions"
      ctaDescription="Frameworks structure the decision. Playbooks turn it into a repeatable sequence."
    />
  )
}
