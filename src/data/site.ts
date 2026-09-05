export const SITE = {
  brand: 'RevXForge',
  brandSplit: { first: 'Rev', accent: 'X', last: 'Forge' },
  tagline:
    'Evidence-led B2B revenue research — benchmarks, calculators and a practical revenue diagnostic.',
  parentOrg: 'MOTM Technologies',
  domain: 'revxforge.com',
  url: 'https://www.revxforge.com',
}

export interface NavChild {
  label: string
  to: string
  description: string
}

export interface NavItem {
  label: string
  to?: string
  children?: NavChild[]
}

export const HEADER_NAV: NavItem[] = [
  {
    label: 'Research',
    children: [
      { label: 'Research Hub', to: '/research', description: 'Evidence-led studies on pipeline, conversion and GTM performance.' },
      { label: 'Benchmarks', to: '/benchmarks', description: 'Segmented B2B benchmarks for pipeline, conversion and sales cycles.' },
      { label: 'Reports', to: '/reports', description: 'In-depth benchmark reports with disclosed methodology.' },
      { label: 'Topics / Resource Hub', to: '/topics', description: 'Explore every resource organized by revenue problem.' },
    ],
  },
  {
    label: 'Tools',
    children: [
      { label: 'Calculators & Tools', to: '/calculators', description: 'Transparent calculators for pipeline, conversion and CAC.' },
      { label: 'Revenue Engine Diagnostic', to: '/diagnostic', description: 'Identify the constraint holding back your revenue engine.' },
    ],
  },
  {
    label: 'Learn',
    children: [
      { label: 'Frameworks', to: '/frameworks', description: 'The RevXForge Revenue Engine Model and supporting frameworks.' },
      { label: 'Playbooks', to: '/playbooks', description: 'Repeatable sequences for pipeline generation and GTM decisions.' },
      { label: 'Founder Education', to: '/founder-education', description: 'Revenue fundamentals for founders building a B2B engine.' },
    ],
  },
  {
    label: 'Company',
    children: [
      { label: 'About', to: '/about', description: 'Who RevXForge is and how it fits the MOTM ecosystem.' },
      { label: 'Methodology', to: '/methodology', description: 'How RevXForge sources, segments and validates evidence.' },
      { label: 'Editorial Standards', to: '/editorial-standards', description: 'Standards for sourcing, corrections and authorship.' },
      { label: 'Sources', to: '/sources', description: 'Index of external sources referenced across the site.' },
    ],
  },
  { label: 'Contact', to: '/contact' },
]

export const FOOTER_NAV = [
  {
    heading: 'Research',
    links: [
      { label: 'Research Hub', to: '/research' },
      { label: 'Benchmarks', to: '/benchmarks' },
      { label: 'Reports', to: '/reports' },
      { label: 'Topics / Resource Hub', to: '/topics' },
    ],
  },
  {
    heading: 'Tools',
    links: [
      { label: 'Calculators & Tools', to: '/calculators' },
      { label: 'Revenue Engine Diagnostic', to: '/diagnostic' },
    ],
  },
  {
    heading: 'Learn',
    links: [
      { label: 'Frameworks', to: '/frameworks' },
      { label: 'Playbooks', to: '/playbooks' },
      { label: 'Founder Education', to: '/founder-education' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Methodology', to: '/methodology' },
      { label: 'Editorial Standards', to: '/editorial-standards' },
      { label: 'Sources', to: '/sources' },
    ],
  },
]
