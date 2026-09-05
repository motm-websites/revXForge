import type { FaqItem } from './types'

export const CONTACT_META = {
  metaTitle: 'Contact RevXForge | Research, Benchmark & Tool Feedback',
  metaDescription:
    'Suggest research topics, share data-collaboration ideas or send feedback about RevXForge benchmarks, calculators and diagnostics.',
  keywordCluster: 'contact RevXForge; revenue research feedback; benchmark questions',
}

export const CONTACT_H1 = "Let's Build Better Revenue"

export const CONTACT_HERO =
  'Use the contact form to suggest a research topic, ask about a benchmark, report a tool issue or propose a data collaboration.'

export const CONTACT_INTRO =
  'Messages are routed to the appropriate owner. Research questions can point to an existing resource; execution needs can be directed to the relevant MOTM specialist property.'

export const CONTACT_REASONS = [
  { value: 'research', label: 'Research suggestion', description: 'Propose a topic for RevXForge to study.' },
  { value: 'data', label: 'Data collaboration', description: 'Share or partner on a revenue dataset.' },
  { value: 'benchmark', label: 'Benchmark question', description: 'Ask about a specific benchmark or definition.' },
  { value: 'tool', label: 'Tool feedback', description: 'Report an issue with a calculator or the diagnostic.' },
  { value: 'general', label: 'General question', description: 'Anything else about RevXForge.' },
]

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'How do I contact the RevXForge research team?',
    answer:
      'Use the RevXForge contact form to suggest a research topic, ask about a benchmark, report a tool issue or propose a data collaboration.',
  },
  {
    question: 'Can I suggest a topic for RevXForge research?',
    answer:
      "Yes. Research-topic suggestions can be submitted through the contact form and evaluated against the site's research priorities and available evidence.",
  },
  {
    question: 'Can I ask a question about a RevXForge benchmark?',
    answer:
      'Yes. Use the contact form to identify the benchmark and explain the question. The appropriate owner can clarify the source, definition or methodology where available.',
  },
  {
    question: 'How can I report a calculator or diagnostic issue?',
    answer:
      'Use the contact form and describe the tool, the issue, the inputs used and the result you expected. This helps the team reproduce and investigate the problem.',
  },
  {
    question: 'Can RevXForge collaborate on revenue data?',
    answer:
      'Data collaboration can be proposed through the contact form. Any published research documents the source, methodology, population, privacy considerations and limitations appropriately.',
  },
]
