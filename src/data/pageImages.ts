export interface PageImage {
  src: string
  alt: string
}

export interface PageImageSet {
  hero: PageImage
  content?: PageImage
}

export const PAGE_IMAGES: Record<string, PageImageSet> = {
  research: {
    hero: {
      src: '/images/pages/research-hero.jpg',
      alt: 'Engineer reviewing technical drawings and measurements at a workbench, representing evidence-led research',
    },
  },
  benchmarks: {
    hero: {
      src: '/images/pages/benchmarks-hero.jpg',
      alt: 'Hands using a precision gauge to measure a machined metal component, representing comparable measurement',
    },
    content: {
      src: '/images/pages/benchmarks-content.jpg',
      alt: 'Close-up of turbine blade geometry, representing precise, comparable measurement',
    },
  },
  reports: {
    hero: {
      src: '/images/pages/reports-hero.jpg',
      alt: 'Stack of detailed architectural and engineering blueprints spread across a table',
    },
  },
  topics: {
    hero: {
      src: '/images/pages/topics-hero.jpg',
      alt: 'Organized bundle of network cables converging into a structured hub, representing connected topic pathways',
    },
  },
  calculators: {
    hero: {
      src: '/images/pages/calculators-hero.jpg',
      alt: 'Technician reading a precise digital caliper measurement beside industrial equipment',
    },
  },
  diagnostic: {
    hero: {
      src: '/images/pages/diagnostic-hero.jpg',
      alt: 'Symmetrical close-up of a jet engine turbine, representing a structured diagnostic view into a complex system',
    },
    content: {
      src: '/images/pages/diagnostic-content.jpg',
      alt: 'Industrial machinery illuminated from within, representing a deeper diagnostic view',
    },
  },
  frameworks: {
    hero: {
      src: '/images/pages/frameworks-hero.jpg',
      alt: 'Intersecting structural steel beams forming a repeating architectural framework',
    },
  },
  playbooks: {
    hero: {
      src: '/images/pages/playbooks-hero.jpg',
      alt: 'Robotic arms assembling a vehicle body on a production line inside an industrial facility',
    },
  },
  'founder-education': {
    hero: {
      src: '/images/pages/founder-education-hero.jpg',
      alt: 'Student operating machinery under supervision in an engineering workshop, representing fundamentals-first learning',
    },
  },
  about: {
    hero: {
      src: '/images/pages/about-hero.jpg',
      alt: 'Team reviewing plans together on a factory floor among manufacturing equipment',
    },
  },
  methodology: {
    hero: {
      src: '/images/pages/methodology-hero.jpg',
      alt: 'Technician applying ultrasonic testing equipment to a labeled wood sample in a materials lab',
    },
    content: {
      src: '/images/pages/methodology-content.jpg',
      alt: 'Quality control inspector documenting findings on a clipboard during a facility review',
    },
  },
  'editorial-standards': {
    hero: {
      src: '/images/pages/editorial-standards-hero.jpg',
      alt: 'Two reviewers examining a printed reference document together, representing a collaborative editorial check',
    },
    content: {
      src: '/images/pages/editorial-standards-content.jpg',
      alt: 'Two colleagues jointly annotating a printed document, representing a collaborative review step',
    },
  },
  sources: {
    hero: {
      src: '/images/pages/sources-hero.jpg',
      alt: 'Organized stacks of documents in an office, representing an indexed source library',
    },
    content: {
      src: '/images/pages/sources-content.jpg',
      alt: 'Stack of printed reference papers, representing the growing body of indexed sources',
    },
  },
}
