import { PAGES } from '../data/pages'
import { InnerPageTemplate } from '../components/sections/InnerPageTemplate'
import { StepsGraphic } from '../components/graphics/StepsGraphic'

export default function PlaybooksPage() {
  return (
    <InnerPageTemplate
      page={PAGES.playbooks}
      eyebrow="Playbooks"
      graphic={<StepsGraphic />}
      ctaTitle="Not sure which playbook applies?"
      ctaDescription="Run the diagnostic first to find the priority gap, then pick the playbook that closes it."
    />
  )
}
