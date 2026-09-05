import type { FaqItem, ContentArea } from './types'

export const HOME_META = {
  metaTitle: 'B2B Revenue Benchmarks & Diagnostics | RevXForge',
  metaDescription:
    'Benchmark pipeline, conversion, capacity and revenue economics with evidence-led B2B research, calculators and a practical revenue diagnostic.',
  keywordCluster: 'B2B revenue benchmarks; revenue diagnostic; pipeline benchmarks',
}

export const HOME_H1 = "Find What's Blocking Your Revenue Growth."

export const HOME_HERO =
  'Benchmark your pipeline, conversion, sales capacity and GTM economics against relevant B2B evidence — and identify what deserves attention first.'

export const HOME_INTRO: string[] = [
  'Revenue teams rarely have a shortage of metrics. They have a shortage of context. A pipeline number can look healthy until win rate falls. A conversion rate can look weak when the real constraint is capacity. A growth target can look ambitious when the underlying economics make it unrealistic.',
  'RevXForge turns those numbers into context: research, benchmarks, calculators and diagnostics designed to help you understand what is happening before deciding what to do about it.',
]

export const HOME_CORE_AREAS: (ContentArea & { to: string })[] = [
  { title: 'Pipeline', description: 'Coverage, velocity and pipeline quality.', to: '/topics#pipeline' },
  { title: 'Conversion', description: 'Stage-by-stage movement and leakage.', to: '/topics#conversion' },
  { title: 'Capacity', description: 'Rep capacity, ramp and required output.', to: '/topics#capacity' },
  { title: 'Economics', description: 'CAC, payback and GTM efficiency.', to: '/topics#economics' },
  { title: 'Market', description: 'ICP, segment and GTM-motion choices.', to: '/topics#market-gtm' },
  { title: 'Predictability', description: 'Forecasting inputs and revenue confidence.', to: '/topics#predictability' },
]

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What is a revenue health score?',
    answer:
      "A revenue health score is a structured view of key revenue-engine inputs such as pipeline, conversion and capacity compared with relevant evidence and the company's own history. It is a diagnostic aid, not a financial statement or universal performance grade.",
  },
  {
    question: 'Why should a B2B company use revenue benchmarks?',
    answer:
      'Revenue benchmarks provide external context for internal performance. They can help distinguish an internal shortfall, an unrealistic target and a result that is unusual for a comparable business.',
  },
  {
    question: 'What should I measure in a B2B revenue engine?',
    answer:
      'Start with the variables that explain whether the target can be produced: qualified pipeline, conversion, win rate, sales-cycle length, capacity, acquisition economics and, where relevant, market or GTM-motion assumptions.',
  },
  {
    question: 'How do I know if my pipeline is healthy?',
    answer:
      'Pipeline health depends on more than total value. Compare required pipeline with historical win rate, timing, deal-size mix, stage quality and current open pipeline to identify whether a coverage gap actually exists.',
  },
  {
    question: 'What should I do if I do not know what is wrong with my revenue engine?',
    answer:
      "Start with the Revenue Engine Diagnostic. It combines pipeline, conversion, capacity and economics inputs so a symptom such as 'we need more leads' is not automatically treated as the root cause.",
  },
]

export const HOME_PILLARS = [
  {
    title: 'Research',
    description:
      'Evidence-led studies on pipeline, conversion, sales productivity, GTM performance and revenue economics — sourced and dated.',
    to: '/research',
    cta: 'Explore Research',
  },
  {
    title: 'Benchmarks',
    description:
      'Segmented B2B benchmarks for pipeline coverage, conversion, sales cycles, win rates and GTM economics.',
    to: '/benchmarks',
    cta: 'See Benchmarks',
  },
  {
    title: 'Calculators',
    description:
      'Transparent calculators for pipeline coverage, conversion gaps, sales capacity and CAC — formulas shown, not hidden.',
    to: '/calculators',
    cta: 'Use Calculators',
  },
  {
    title: 'Diagnostic',
    description:
      'A structured assessment that combines pipeline, conversion, capacity and economics to surface your priority constraint.',
    to: '/diagnostic',
    cta: 'Run the Diagnostic',
  },
  {
    title: 'Frameworks',
    description:
      'The RevXForge Revenue Engine Model and supporting frameworks for market, pipeline and sales-process decisions.',
    to: '/frameworks',
    cta: 'View Frameworks',
  },
  {
    title: 'Playbooks',
    description:
      'Repeatable sequences for pipeline generation, GTM decisions, account strategy and revenue-engine improvement.',
    to: '/playbooks',
    cta: 'View Playbooks',
  },
]

export const HOME_WHY = [
  {
    title: 'Evidence before assertion',
    description:
      'Every important external numerical claim is sourced, dated and shown with its methodology and limitations.',
  },
  {
    title: 'No flat claims',
    description:
      "We don't publish '3x is good' or '20–30% is good' without context. A benchmark is a reference point, not a target.",
  },
  {
    title: 'Transparent formulas',
    description:
      'Every calculator shows its formula and assumptions and explains what the output does and does not mean.',
  },
  {
    title: 'Diagnosis before prescription',
    description:
      "A structured diagnostic separates pipeline, conversion, capacity and economics so a symptom like 'we need more leads' isn't mistaken for the root cause.",
  },
]
