export interface FaqItem {
  question: string
  answer: string
}

export interface ContentArea {
  title: string
  description: string
}

export interface ResourceListItem {
  title: string
  description: string
}

export interface ResourceList {
  heading: string
  items: ResourceListItem[]
  ordered?: boolean
}

export interface Callout {
  label: string
  text: string
}

export interface CtaLink {
  label: string
  to: string
}

export interface PageContent {
  slug: string
  path: string
  navLabel: string
  metaTitle: string
  metaDescription: string
  keywordCluster: string
  h1: string
  hero: string
  intro: string[]
  contentAreasHeading?: string
  contentAreas: ContentArea[]
  resourceList?: ResourceList
  callout?: Callout
  ctaPrimary: CtaLink
  ctaSecondary?: CtaLink
  faqs: FaqItem[]
  breadcrumbLabel: string
  relatedLinks: CtaLink[]
}
