import type { PageContent } from './types'

export const PAGES: Record<string, PageContent> = {
  research: {
    slug: 'research',
    path: '/research',
    navLabel: 'Research Hub',
    breadcrumbLabel: 'Research Hub',
    metaTitle: 'B2B Revenue Research & Benchmark Studies | RevXForge',
    metaDescription:
      'Evidence-led research on B2B pipeline, conversion, sales productivity, GTM performance and revenue economics, with sources and methodology disclosed.',
    keywordCluster: 'B2B revenue research; revenue benchmark studies; B2B sales research',
    h1: 'Research Your Revenue. Find Your Growth Opportunities',
    hero:
      'Good revenue research does more than publish a number. It explains the question, the dataset, the segment, the method, the uncertainty and what the finding means for a real revenue decision.',
    intro: [
      'RevXForge research identifies the research question, data source, population or sample, segmentation, method, finding, limitations and practical implication.',
      'Research may use proprietary datasets, first-party surveys, research partners, public datasets or published third-party studies. The source is always identified rather than implying that all benchmarks come from one universal dataset.',
    ],
    contentAreasHeading: 'What RevXForge research covers',
    contentAreas: [
      { title: 'Pipeline research', description: 'Coverage, velocity, quality and leakage across the funnel.' },
      { title: 'Conversion research', description: 'Stage-to-stage movement and win-rate drivers.' },
      { title: 'Sales productivity', description: 'Capacity, ramp, output and activity quality.' },
      { title: 'GTM performance', description: 'Comparisons between inbound, outbound, channel and hybrid motions where evidence supports the comparison.' },
      { title: 'Revenue economics', description: 'CAC, payback, acquisition efficiency and growth economics.' },
      { title: 'Founder / revenue-leader research', description: 'Surveys published only when a real first-party dataset exists.' },
    ],
    callout: {
      label: 'Editorial rule',
      text: "We never use 'our research shows' when the evidence is third-party. We say 'According to [source]' and explain what the source actually measured.",
    },
    ctaPrimary: { label: 'Explore Revenue Benchmarks', to: '/benchmarks' },
    ctaSecondary: { label: 'Run the Diagnostic', to: '/diagnostic' },
    faqs: [
      {
        question: 'What is B2B revenue research?',
        answer:
          'B2B revenue research examines the factors that influence pipeline, conversion, sales productivity, GTM performance and revenue economics using documented evidence and a defined research method.',
      },
      {
        question: 'Where does B2B benchmark data come from?',
        answer:
          'B2B benchmark data can come from proprietary datasets, surveys, research partners, public datasets or published third-party studies. The source and measurement method are identified for each finding.',
      },
      {
        question: 'How do you evaluate the quality of a revenue study?',
        answer:
          'Check the research question, source, population or sample, metric definitions, segmentation, method, time period and limitations before treating a finding as applicable to your business.',
      },
      {
        question: 'What makes a B2B research report credible?',
        answer:
          'Credibility comes from transparent methodology, clearly defined metrics, appropriate segmentation, visible sources and dates, disclosed limitations and a clear distinction between observed findings and interpretation.',
      },
      {
        question: 'Can third-party research be used in RevXForge research?',
        answer:
          'Yes. Third-party research can be summarized or analyzed when the source is clearly attributed and the RevXForge page does not present the finding as original research.',
      },
    ],
    relatedLinks: [
      { label: 'Benchmarks', to: '/benchmarks' },
      { label: 'Methodology', to: '/methodology' },
      { label: 'Reports', to: '/reports' },
    ],
  },

  benchmarks: {
    slug: 'benchmarks',
    path: '/benchmarks',
    navLabel: 'Benchmarks',
    breadcrumbLabel: 'Benchmarks',
    metaTitle: 'B2B Revenue Benchmarks: Pipeline, Conversion & Sales | RevXForge',
    metaDescription:
      'Explore B2B benchmarks for pipeline coverage, conversion, sales cycles, win rates, productivity and revenue economics — with source, segment and methodology.',
    keywordCluster: 'B2B revenue benchmarks; pipeline benchmarks; sales conversion benchmarks',
    h1: 'See How Your B2B Revenue Stacks Up',
    hero:
      'There is no single correct B2B benchmark. The useful comparison depends on the funnel stage, sales motion, lead source, deal size, buyer complexity and definition of the metric being measured.',
    intro: [
      "A benchmark is a reference point, not automatically a target. The strongest comparison is against a genuinely comparable segment and against the company's own historical trend.",
      'Every published benchmark shows the metric definition, numerator and denominator, source, sample or population, segment, deal-size band, GTM motion, time period, last-updated date and known limitations.',
    ],
    contentAreasHeading: 'Benchmark categories',
    contentAreas: [
      { title: 'Pipeline coverage', description: 'Required pipeline relative to target and win rate.' },
      { title: 'Sales cycle', description: 'Cycle length by deal size, buyer complexity and motion where evidence is available.' },
      { title: 'Lead-to-opportunity conversion', description: 'Qualified inputs versus downstream opportunity creation.' },
      { title: 'Opportunity-to-close / win rate', description: 'Comparable opportunities rather than mixed segments.' },
      { title: 'Sales productivity', description: 'Output by role, ramp stage and deal economics.' },
      { title: 'GTM economics', description: 'Acquisition cost and payback where consistent definitions exist.' },
    ],
    callout: {
      label: 'Benchmark policy',
      text: "We do not publish flat claims such as '3x is good' or '20–30% is good' without context.",
    },
    ctaPrimary: { label: 'Run the Diagnostic', to: '/diagnostic' },
    ctaSecondary: { label: 'See the Methodology', to: '/methodology' },
    faqs: [
      {
        question: 'What is a good B2B conversion rate?',
        answer:
          'There is no universal good conversion rate. The relevant benchmark depends on the stage being measured, sales motion, source, deal size, buyer complexity and metric definition.',
      },
      {
        question: 'What is a good pipeline coverage ratio?',
        answer:
          'There is no universal coverage ratio that fits every business. Required pipeline can be estimated from the revenue target and historical win rate, then adjusted for timing, deal mix, stage quality and other assumptions.',
      },
      {
        question: 'How should I compare my sales win rate with a benchmark?',
        answer:
          'Compare the same stage definition and similar opportunities. Match the benchmark by segment, deal size, sales motion, time period and other material variables before drawing a conclusion.',
      },
      {
        question: 'Why do B2B benchmarks vary so much?',
        answer:
          'B2B benchmarks vary because companies differ in deal size, buyer complexity, sales motion, lead source, stage definitions, market and sales-cycle length. Averages can hide these differences.',
      },
      {
        question: 'What information should a benchmark page include?',
        answer:
          'A useful benchmark page defines the metric, shows the source and population, explains segmentation and methodology, states the time period and limitations, and provides interpretation rather than presenting a number without context.',
      },
    ],
    relatedLinks: [
      { label: 'Pipeline Calculator', to: '/calculators' },
      { label: 'Research Hub', to: '/research' },
      { label: 'Methodology', to: '/methodology' },
    ],
  },

  calculators: {
    slug: 'calculators',
    path: '/calculators',
    navLabel: 'Calculators & Tools',
    breadcrumbLabel: 'Calculators & Tools',
    metaTitle: 'B2B Revenue Calculators: Pipeline, Conversion & Capacity | RevXForge',
    metaDescription:
      'Free B2B revenue calculators for pipeline coverage, conversion gaps, sales capacity and GTM economics, with transparent formulas and assumptions.',
    keywordCluster: 'B2B revenue calculators; pipeline calculator; sales capacity calculator',
    h1: 'Model Your Revenue. Plan Your Growth',
    hero:
      'RevXForge calculators turn a specific revenue question into a transparent calculation. Each tool shows the formula, assumptions, interpretation and limitations rather than presenting false precision.',
    intro: [],
    contentAreasHeading: 'Calculator standards',
    contentAreas: [
      { title: 'Show the formula', description: 'Every calculation is shown, not hidden behind a black box.' },
      { title: 'Show the assumptions', description: 'Inputs and assumptions are stated plainly next to the result.' },
      { title: 'Explain the output', description: 'What the result does and does not mean is explained in plain language.' },
      { title: 'Link the benchmark source', description: 'Any benchmark used inside a calculator links back to its source.' },
      { title: 'No false precision', description: 'We do not imply financial precision from directional inputs.' },
      { title: 'No unnecessary gates', description: 'We do not gate a basic result behind a form without a clear product reason.' },
    ],
    resourceList: {
      heading: 'Available calculators',
      items: [
        {
          title: 'Revenue Pipeline Calculator',
          description: 'Revenue target, historical win rate, average deal size and timing assumptions → required pipeline and estimated gap.',
        },
        {
          title: 'Conversion Calculator',
          description: 'Stage volumes and conversion rates → stage-by-stage leakage and downstream impact.',
        },
        {
          title: 'Sales Capacity Calculator',
          description: 'Rep count, ramp status, target, deal size, cycle length and output assumptions → estimated capacity requirement versus current capacity.',
        },
        {
          title: 'Pipeline Coverage Calculator',
          description: 'Target, current pipeline and historical win rate → implied coverage and gap.',
        },
        {
          title: 'GTM Economics Calculator',
          description: 'Fully loaded acquisition spend, customer volume, deal value and payback assumptions → CAC and payback estimate.',
        },
      ],
    },
    ctaPrimary: { label: 'Run the Diagnostic', to: '/diagnostic' },
    ctaSecondary: { label: 'See Pipeline Benchmarks', to: '/benchmarks' },
    faqs: [
      {
        question: 'How do I calculate how much sales pipeline I need?',
        answer:
          'A simple starting point is required pipeline = revenue target ÷ historical win rate. Compare that requirement with current open pipeline, then adjust for timing, deal-size mix and stage quality.',
      },
      {
        question: 'How do I calculate pipeline coverage?',
        answer:
          'Pipeline coverage can be estimated as current qualified pipeline divided by the revenue target, but the useful interpretation depends on historical win rate, timing and the quality of the pipeline.',
      },
      {
        question: 'How do I calculate sales capacity?',
        answer:
          'Sales capacity can be modeled from rep count, ramp status, productivity assumptions, deal size, win rate and sales-cycle constraints. The purpose is to compare expected team capacity with the required output.',
      },
      {
        question: 'How do I calculate customer acquisition cost?',
        answer:
          'CAC is commonly modeled by dividing fully loaded acquisition spend by the number of customers acquired over the same period. The definition of acquisition spend and customer count must be consistent.',
      },
      {
        question: 'What makes a revenue calculator trustworthy?',
        answer:
          'A trustworthy calculator exposes its formula and assumptions, explains the meaning and limits of the result, links to relevant evidence and avoids implying precision that the inputs cannot support.',
      },
    ],
    relatedLinks: [
      { label: 'Revenue Engine Diagnostic', to: '/diagnostic' },
      { label: 'Benchmarks', to: '/benchmarks' },
    ],
  },

  diagnostic: {
    slug: 'diagnostic',
    path: '/diagnostic',
    navLabel: 'Revenue Engine Diagnostic',
    breadcrumbLabel: 'Revenue Engine Diagnostic',
    metaTitle: 'Revenue Engine Diagnostic | RevXForge',
    metaDescription:
      'Assess pipeline, conversion, capacity and revenue economics to identify the most important constraint in your B2B revenue engine.',
    keywordCluster: 'revenue engine diagnostic; sales pipeline diagnostic; revenue health assessment',
    h1: "Diagnose What's Holding Back Your Revenue",
    hero:
      "Start by separating the problem into pipeline volume, conversion, capacity and economics. A structured diagnostic compares these variables together so a symptom such as 'we need more leads' is not mistaken for a win-rate or capacity problem.",
    intro: [
      'The diagnostic evaluates current revenue and growth target, average deal size, historical win rate, sales-cycle length, open pipeline, stage conversion, rep count and ramp status, acquisition-channel mix and CAC/payback inputs where available.',
    ],
    contentAreasHeading: 'What the diagnostic is — and is not',
    contentAreas: [
      { title: 'Directional decision-support tool', description: 'Built to point you toward the right constraint, not a financial audit.' },
      { title: 'Not a forecast guarantee', description: 'It informs planning; it does not promise a revenue outcome.' },
      { title: 'Not a universal score', description: 'Not a scientifically validated universal score until a real validation methodology exists.' },
      { title: 'Benchmark context', description: 'Uses benchmark context appropriate to the business being assessed.' },
      { title: 'Routes execution needs', description: 'Routes execution needs to the relevant MOTM specialist property when appropriate.' },
    ],
    callout: {
      label: 'Positioning',
      text: 'This is a directional decision-support tool — not a financial audit, a forecast guarantee, or a scientifically validated universal score until a real validation methodology exists.',
    },
    ctaPrimary: { label: 'Start the Diagnostic', to: '/contact' },
    ctaSecondary: { label: 'See How It Works', to: '#how-it-works' },
    faqs: [
      {
        question: 'What is a revenue engine diagnostic?',
        answer:
          'A revenue engine diagnostic is a structured assessment of the variables that influence revenue performance, including pipeline, conversion, capacity and economics, used to identify the most important constraint.',
      },
      {
        question: 'How do I diagnose problems in my sales pipeline?',
        answer:
          'Separate pipeline volume from conversion, capacity and economics. Compare required pipeline with current pipeline and examine win rate, stage conversion, timing and deal mix before deciding that more lead generation is the answer.',
      },
      {
        question: 'What does the RevXForge Revenue Engine Diagnostic measure?',
        answer:
          'It can evaluate revenue targets, deal size, win rate, sales cycle, open pipeline, stage conversion, rep capacity, acquisition mix and selected CAC or payback inputs.',
      },
      {
        question: 'What does a revenue engine health score mean?',
        answer:
          'It is a structured decision-support view of revenue-engine inputs. It indicates areas that deserve attention rather than claiming to be a universal grade, audit or guaranteed forecast.',
      },
      {
        question: 'What should I do after a revenue diagnostic?',
        answer:
          'Use the priority gap to select the next benchmark, calculator, research asset or framework. If the required next step is hands-on execution, it is routed to the relevant specialist within the MOTM ecosystem.',
      },
    ],
    relatedLinks: [
      { label: 'Calculators & Tools', to: '/calculators' },
      { label: 'Frameworks', to: '/frameworks' },
      { label: 'Benchmarks', to: '/benchmarks' },
    ],
  },

  frameworks: {
    slug: 'frameworks',
    path: '/frameworks',
    navLabel: 'Frameworks',
    breadcrumbLabel: 'Frameworks',
    metaTitle: 'B2B Revenue & GTM Frameworks | RevXForge',
    metaDescription:
      'Practical frameworks for ICP, GTM, pipeline, sales process and revenue operations, grounded in evidence and designed for real B2B decisions.',
    keywordCluster: 'B2B revenue frameworks; GTM frameworks; pipeline framework',
    h1: 'Build a Better Revenue & GTM Strategy',
    hero:
      'A GTM framework helps decide how a company should reach a market; a pipeline framework governs how opportunities are created, qualified and managed within that motion.',
    intro: [
      'The RevXForge Revenue Engine Model™ connects Market, Pipeline, Conversion, Capacity, Economics and Predictability.',
    ],
    contentAreasHeading: 'The six dimensions',
    contentAreas: [
      { title: 'Market', description: 'Who the company is built to win.' },
      { title: 'Pipeline', description: 'Whether enough qualified opportunity exists.' },
      { title: 'Conversion', description: 'How efficiently opportunity becomes revenue.' },
      { title: 'Capacity', description: 'Whether the team can process the required workload.' },
      { title: 'Economics', description: 'Whether acquisition and growth economics support the target.' },
      { title: 'Predictability', description: 'Whether the system produces reliable forward visibility.' },
    ],
    resourceList: {
      heading: 'Supporting frameworks',
      items: [
        { title: 'ICP Framework', description: 'Ties to the Market dimension — who the company is built to win.' },
        { title: 'GTM Motion Framework', description: 'Helps decide how a company should reach a market.' },
        { title: 'Pipeline Framework', description: 'Governs how opportunities are created, qualified and managed within the motion.' },
        { title: 'Sales Process Framework', description: 'Ties to the Conversion dimension — how efficiently opportunity becomes revenue.' },
        { title: 'Revenue Operating Model', description: 'Ties to the Predictability dimension — whether the system produces reliable forward visibility.' },
      ],
    },
    ctaPrimary: { label: 'View Playbooks', to: '/playbooks' },
    ctaSecondary: { label: 'Run the Diagnostic', to: '/diagnostic' },
    faqs: [
      {
        question: 'What is a revenue framework?',
        answer:
          'A revenue framework is a structured model for understanding or making a revenue decision. It defines the variables that matter and how they relate without prescribing every execution step.',
      },
      {
        question: 'What is the RevXForge Revenue Engine Model?',
        answer:
          'The RevXForge Revenue Engine Model™ is the flagship framework for organizing six revenue dimensions: Market, Pipeline, Conversion, Capacity, Economics and Predictability.',
      },
      {
        question: 'What is the difference between a GTM framework and a pipeline framework?',
        answer:
          'A GTM framework helps determine how a company should reach a market. A pipeline framework focuses on how opportunities are created, qualified, progressed and managed within that motion.',
      },
      {
        question: 'What is the difference between a framework and a playbook?',
        answer:
          'A framework structures a decision; a playbook sequences actions. Keeping them distinct prevents the resource library from becoming a generic sales how-to collection.',
      },
      {
        question: 'How should a company use a revenue framework?',
        answer:
          'Use the framework to identify the variables that influence a decision, compare them with evidence, diagnose constraints and then choose the appropriate action or playbook.',
      },
    ],
    relatedLinks: [
      { label: 'Playbooks', to: '/playbooks' },
      { label: 'Founder Education', to: '/founder-education' },
    ],
  },

  playbooks: {
    slug: 'playbooks',
    path: '/playbooks',
    navLabel: 'Playbooks',
    breadcrumbLabel: 'Playbooks',
    metaTitle: 'B2B Revenue & GTM Playbooks | RevXForge',
    metaDescription:
      'Evidence-led playbooks for pipeline generation, GTM decisions, account strategy and revenue-engine improvement.',
    keywordCluster: 'B2B GTM playbooks; pipeline generation playbook; revenue playbook',
    h1: 'Build Your GTM & Revenue Playbook',
    hero:
      'A repeatable pipeline-generation process starts with the target segment and qualification criteria, then selects the appropriate acquisition motion, establishes handoff and measurement rules, and improves the process using downstream pipeline and revenue outcomes.',
    intro: [],
    contentAreasHeading: 'What every playbook includes',
    contentAreas: [
      { title: 'Who it is for', description: 'The team or role the playbook is written for.' },
      { title: 'When to use it', description: 'The trigger or situation that calls for this playbook.' },
      { title: 'Inputs required', description: 'The data and context needed before starting.' },
      { title: 'Step-by-step sequence', description: 'The repeatable sequence of actions.' },
      { title: 'Decision points', description: 'Where judgment calls change the path.' },
      { title: 'Metrics & failure modes', description: 'Metrics, common failure modes, related evidence and when to reassess.' },
    ],
    resourceList: {
      heading: 'Recommended playbooks',
      items: [
        { title: 'B2B GTM Playbook', description: 'A repeatable sequence for taking a revenue motion from defined inputs to measurable outcomes.' },
        { title: 'Pipeline Generation Playbook', description: 'Target segment and qualification criteria through to acquisition motion, handoff and measurement.' },
        { title: 'Account Strategy Playbook', description: 'A structured approach to prioritizing and progressing target accounts.' },
        { title: 'Revenue Engine Improvement Playbook', description: 'Turning diagnostic priority gaps into a sequenced improvement plan.' },
      ],
    },
    callout: {
      label: 'Scope note',
      text: 'RevXForge stays at the generic GTM decision level. Country-specific India-entry or export execution belongs to the appropriate MOTM specialist properties, such as IndiGTM or ExportGTM.',
    },
    ctaPrimary: { label: 'View Frameworks', to: '/frameworks' },
    ctaSecondary: { label: 'Run the Diagnostic', to: '/diagnostic' },
    faqs: [
      {
        question: 'What is a B2B GTM playbook?',
        answer:
          'A B2B GTM playbook is a repeatable sequence of decisions and actions for taking a market or revenue motion from defined inputs to measurable outcomes.',
      },
      {
        question: 'How do I build a repeatable pipeline generation process?',
        answer:
          'Define the target segment and qualification criteria, choose the appropriate acquisition motion, establish handoff and measurement rules, then improve the process using downstream pipeline and revenue outcomes.',
      },
      {
        question: 'What should a revenue playbook include?',
        answer:
          'A useful playbook states who it is for, when to use it, required inputs, step-by-step actions, decision points, metrics, common failure modes, related evidence and when to stop or reassess.',
      },
      {
        question: 'What is the difference between a GTM framework and a GTM playbook?',
        answer:
          'A GTM framework helps structure the decision about how to approach a market. A playbook turns that decision into a repeatable sequence of actions.',
      },
      {
        question: 'Does RevXForge provide country-specific market-entry execution?',
        answer:
          'RevXForge stays focused on generic revenue and GTM decisions. Country-specific India-entry or export execution belongs to the appropriate MOTM specialist properties.',
      },
    ],
    relatedLinks: [
      { label: 'Frameworks', to: '/frameworks' },
      { label: 'Founder Education', to: '/founder-education' },
    ],
  },

  'founder-education': {
    slug: 'founder-education',
    path: '/founder-education',
    navLabel: 'Founder Education',
    breadcrumbLabel: 'Founder Education',
    metaTitle: 'Revenue & GTM Fundamentals for Founders | RevXForge',
    metaDescription:
      'Clear explanations of revenue metrics, GTM decisions, sales leadership and scaling problems for founders building a repeatable B2B revenue engine.',
    keywordCluster: 'revenue fundamentals for founders; B2B GTM for founders; founder sales metrics',
    h1: 'Master Revenue Before You Scale',
    hero:
      'Founders should start with the measures that explain whether the revenue engine can produce the target: qualified pipeline, stage conversion, win rate, sales-cycle length, capacity and acquisition economics.',
    intro: [
      'Each article answers a real decision, explains the mechanism, shows evidence where available and points to a relevant benchmark or tool. We avoid generic motivational content.',
    ],
    contentAreasHeading: 'What founders will find here',
    contentAreas: [
      { title: 'Core metrics', description: 'Pipeline, conversion, win rate, CAC and payback.' },
      { title: 'Sales leadership', description: 'Hiring, coaching, forecasting and operating cadence.' },
      { title: 'GTM decisions', description: 'Choosing a GTM motion based on buyer and economics.' },
      { title: 'Scaling lessons', description: 'How volume, team size and deal complexity change the operating model.' },
      { title: 'Common revenue mistakes', description: 'Diagnosing recurring revenue mistakes with evidence.' },
    ],
    resourceList: {
      heading: 'Content pillars',
      items: [
        { title: 'Revenue Fundamentals', description: 'The core metrics that explain whether a target can be produced.' },
        { title: 'Sales Leadership', description: 'Hiring, coaching, forecasting and operating cadence.' },
        { title: 'GTM Decisions', description: 'Choosing a motion based on buyer and economics.' },
        { title: 'Scaling Lessons', description: 'How volume, team size and complexity change the operating model.' },
        { title: 'Common Revenue Mistakes', description: 'Diagnosing recurring mistakes with evidence.' },
      ],
    },
    ctaPrimary: { label: 'Run the Diagnostic', to: '/diagnostic' },
    ctaSecondary: { label: 'Explore Frameworks', to: '/frameworks' },
    faqs: [
      {
        question: 'What revenue metrics should a founder track first?',
        answer:
          'Start with qualified pipeline, stage conversion, win rate, sales-cycle length, capacity and acquisition economics. Add secondary metrics when they explain a specific decision.',
      },
      {
        question: 'How much pipeline should a B2B startup have?',
        answer:
          'There is no universal pipeline amount. Estimate required pipeline from the target and historical win rate, then adjust for timing, deal size, stage quality and the reliability of the sales process.',
      },
      {
        question: 'When should a founder hire salespeople?',
        answer:
          'The decision should be tied to the revenue motion, target output, current founder capacity, repeatability of the sales process and the economics required to support additional sales capacity.',
      },
      {
        question: 'What should a founder understand before choosing a GTM motion?',
        answer:
          'A founder should understand the target buyer, deal economics, sales-cycle requirements, available capacity, acquisition costs and evidence supporting the chosen motion.',
      },
      {
        question: 'How can a founder tell whether growth is a pipeline problem or a conversion problem?',
        answer:
          'Compare required pipeline with actual qualified pipeline, then examine stage conversion and win rate. If sufficient qualified opportunity exists but revenue is not converting, the constraint may be conversion rather than volume.',
      },
    ],
    relatedLinks: [
      { label: 'Revenue Engine Diagnostic', to: '/diagnostic' },
      { label: 'Calculators & Tools', to: '/calculators' },
    ],
  },

  reports: {
    slug: 'reports',
    path: '/reports',
    navLabel: 'Reports',
    breadcrumbLabel: 'Reports',
    metaTitle: 'B2B Revenue Benchmark Reports | RevXForge',
    metaDescription:
      'Research reports covering B2B pipeline, conversion, sales productivity, GTM performance and revenue economics, with transparent methodology.',
    keywordCluster: 'B2B benchmark reports; revenue benchmark report; sales productivity report',
    h1: 'B2B Revenue Trends, Benchmarks & Insights',
    hero:
      'A useful benchmark report identifies the population measured, defines every metric, explains the methodology, segments the data appropriately and shows how the findings can be applied without pretending that one average fits every company.',
    intro: [
      'Each report contains the research question, methodology, data sources, sample or population, definitions, segmentation, findings, limitations, charts, author/reviewer information, publication date, update history and a suggested citation.',
    ],
    contentAreasHeading: 'Report standards',
    contentAreas: [
      { title: 'Sufficient dataset first', description: 'An annual report is published only when a sufficient dataset exists.' },
      { title: 'Definitions and methodology', description: 'Shown clearly for every metric.' },
      { title: 'Segmentation and limitations', description: 'Made visible rather than buried.' },
      { title: 'Original charts', description: 'Provided where the underlying data supports them.' },
      { title: 'Citation and history', description: 'A suggested citation and publication/update history for every report.' },
    ],
    resourceList: {
      heading: 'Report library',
      items: [
        { title: 'Annual B2B Revenue Benchmark Report', description: 'A yearly view across pipeline, conversion, capacity and economics benchmarks.' },
        { title: 'Pipeline & Conversion Report', description: 'A focused look at pipeline coverage and stage-by-stage conversion.' },
        { title: 'Sales Capacity Report', description: 'Rep capacity, ramp and productivity benchmarks.' },
        { title: 'GTM Economics Report', description: 'CAC, payback and acquisition-efficiency benchmarks.' },
        { title: 'Industry-specific reports', description: 'Published only where evidence supports meaningful segmentation.' },
      ],
    },
    ctaPrimary: { label: 'See Methodology', to: '/methodology' },
    ctaSecondary: { label: 'Explore Benchmarks', to: '/benchmarks' },
    faqs: [
      {
        question: 'What makes a B2B benchmark report useful?',
        answer:
          'A useful report defines the population and metrics, explains methodology, segments the data appropriately, states limitations and shows how the findings can inform decisions without treating one average as universal.',
      },
      {
        question: 'What should an annual B2B revenue benchmark report contain?',
        answer:
          'It should include the research question, methodology, sources, population, metric definitions, segmentation, findings, limitations, charts, authorship, publication and update dates, plus a suggested citation.',
      },
      {
        question: 'How often should a revenue benchmark report be updated?',
        answer:
          'The update cadence follows the underlying data. A report should not imply freshness or a recurring research cycle unless the data collection and review process actually supports it.',
      },
      {
        question: 'Why are segmented benchmark reports better than one average?',
        answer:
          'Segmentation reduces misleading comparisons by accounting for differences such as industry, deal size, sales motion, buyer complexity and other variables that can materially affect revenue metrics.',
      },
      {
        question: 'When should RevXForge publish an annual benchmark report?',
        answer:
          'Only when a sufficiently robust and documented dataset exists to support meaningful analysis, segmentation and longitudinal comparison.',
      },
    ],
    relatedLinks: [
      { label: 'Sources', to: '/sources' },
      { label: 'Editorial Standards', to: '/editorial-standards' },
    ],
  },

  about: {
    slug: 'about',
    path: '/about',
    navLabel: 'About',
    breadcrumbLabel: 'About',
    metaTitle: 'About RevXForge | B2B Revenue Research & Diagnostics',
    metaDescription:
      'Learn how RevXForge researches, benchmarks and diagnoses B2B revenue performance as part of the MOTM Technologies ecosystem.',
    keywordCluster: 'about RevXForge; B2B revenue research platform; revenue diagnostics',
    h1: 'We Help B2B Companies Build Predictable Growth',
    hero:
      'RevXForge is a B2B revenue research, benchmarking and diagnostics platform within MOTM Technologies. It helps founders and revenue leaders understand performance, compare it with relevant evidence and identify the constraints worth addressing.',
    intro: [
      'RevXForge is intended to occupy a role between generic guidance and commercial execution: evidence, explanation, benchmarking and diagnosis.',
      "RevXForge is part of MOTM Technologies. We don't use the word 'independent' to imply separation from MOTM — our credibility proposition is transparency and evidence, not organizational independence.",
    ],
    contentAreasHeading: 'What defines RevXForge',
    contentAreas: [
      { title: 'Part of MOTM Technologies', description: 'RevXForge operates as a specialist property within the MOTM ecosystem.' },
      { title: 'Teach, benchmark, diagnose', description: 'Focused on teaching, benchmarking and diagnosing revenue performance.' },
      { title: 'Transparent sourcing', description: 'Transparent about sources and methodology in every piece of research.' },
      { title: 'Clear about limits', description: 'Clear about limitations and uncertainty rather than overstating precision.' },
      { title: 'Routes execution', description: 'Routes execution needs to the appropriate specialist property.' },
    ],
    resourceList: {
      heading: 'Transparency commitments',
      items: [
        { title: 'Source external benchmarks', description: 'Every external benchmark is attributed to its original source.' },
        { title: 'Disclose methodology', description: 'Proprietary-research methodology is disclosed, not hidden.' },
        { title: 'Label derived analysis', description: 'Analysis derived from other sources is clearly labeled as such.' },
        { title: 'State limitations', description: 'Limitations and uncertainty are stated alongside findings.' },
        { title: 'Maintain dates', description: 'Publication and update dates are maintained on every asset.' },
        { title: 'Correct errors transparently', description: 'Material errors are corrected transparently, with a visible history.' },
      ],
    },
    ctaPrimary: { label: 'Run the Diagnostic', to: '/diagnostic' },
    ctaSecondary: { label: 'Read Our Methodology', to: '/methodology' },
    faqs: [
      {
        question: 'What is RevXForge?',
        answer:
          'RevXForge is a B2B revenue research, benchmarking and diagnostics platform within MOTM Technologies. It helps revenue leaders understand performance, compare it with evidence and identify constraints worth addressing.',
      },
      {
        question: 'Is RevXForge an independent company?',
        answer:
          'RevXForge is part of MOTM Technologies. Its credibility proposition is transparency, evidence and clear methodology rather than organizational independence.',
      },
      {
        question: 'What does RevXForge do?',
        answer:
          'RevXForge teaches, benchmarks and diagnoses B2B revenue performance through research, benchmarks, calculators, diagnostics, frameworks and playbooks.',
      },
      {
        question: 'How is RevXForge different from a B2B sales agency?',
        answer:
          'RevXForge focuses on evidence, explanation, benchmarking and diagnosis. Hands-on execution and specialist commercial services are handled by other properties within the MOTM ecosystem.',
      },
      {
        question: 'How does RevXForge handle third-party benchmarks?',
        answer:
          "External benchmarks are attributed to their original sources, with the relevant definitions, time period, segmentation and limitations explained rather than presented as RevXForge's own research.",
      },
    ],
    relatedLinks: [
      { label: 'Methodology', to: '/methodology' },
      { label: 'Editorial Standards', to: '/editorial-standards' },
      { label: 'Contact', to: '/contact' },
    ],
  },

  topics: {
    slug: 'topics',
    path: '/topics',
    navLabel: 'Topics / Resource Hub',
    breadcrumbLabel: 'Topics / Resource Hub',
    metaTitle: 'B2B Revenue Topics: Pipeline, Conversion, Capacity & GTM | RevXForge',
    metaDescription:
      'Explore RevXForge resources by revenue problem: pipeline, conversion, capacity, economics, GTM, market and predictability.',
    keywordCluster: 'B2B revenue topics; pipeline resources; revenue resource hub',
    h1: 'Explore by Revenue Problem',
    hero:
      'Use the topic hubs to connect research, benchmarks, calculators, frameworks and playbooks around the same business problem.',
    intro: [],
    contentAreasHeading: '',
    contentAreas: [],
    resourceList: {
      heading: 'Topic hubs',
      items: [
        { title: 'Pipeline', description: 'Research, coverage benchmarks, the pipeline calculator, pipeline framework and pipeline playbook.' },
        { title: 'Conversion', description: 'Research, stage benchmarks, the conversion calculator and funnel diagnostics.' },
        { title: 'Capacity', description: 'Sales productivity research, capacity benchmarks, the sales capacity calculator and leadership education.' },
        { title: 'Economics', description: 'CAC research, payback benchmarks, the GTM Economics Calculator and revenue economics analysis.' },
        { title: 'Market & GTM', description: 'ICP research, GTM frameworks, benchmark studies and playbooks.' },
        { title: 'Predictability', description: 'Forecasting research, the revenue operating model and pipeline-to-forecast analysis.' },
      ],
    },
    ctaPrimary: { label: 'Run the Diagnostic', to: '/diagnostic' },
    ctaSecondary: { label: 'Explore Research', to: '/research' },
    faqs: [
      {
        question: 'Where can I find resources about one B2B revenue problem?',
        answer:
          'Use the topic hubs to connect research, benchmarks, calculators, frameworks and playbooks around the same business problem.',
      },
      {
        question: 'Where can I find pipeline benchmark resources?',
        answer:
          'The Pipeline topic hub connects pipeline research, coverage benchmarks, the pipeline calculator, pipeline framework and pipeline playbook.',
      },
      {
        question: 'Where can I find B2B conversion resources?',
        answer:
          'The Conversion hub connects stage-conversion research, relevant benchmarks, the conversion calculator and funnel diagnostics.',
      },
      {
        question: 'Where can I find sales capacity resources?',
        answer:
          'The Capacity hub connects sales productivity research, capacity benchmarks, the sales capacity calculator and relevant founder or leadership education.',
      },
      {
        question: 'Where can I find GTM economics resources?',
        answer:
          'The Economics hub connects CAC and payback research, relevant benchmarks, the GTM Economics Calculator and revenue-economics analysis.',
      },
    ],
    relatedLinks: [
      { label: 'Research Hub', to: '/research' },
      { label: 'Benchmarks', to: '/benchmarks' },
      { label: 'Calculators & Tools', to: '/calculators' },
    ],
  },

  methodology: {
    slug: 'methodology',
    path: '/methodology',
    navLabel: 'Methodology',
    breadcrumbLabel: 'Methodology',
    metaTitle: 'RevXForge Methodology | How B2B Revenue Benchmarks Are Built',
    metaDescription:
      'See how RevXForge defines metrics, evaluates sources, segments benchmarks and communicates limitations.',
    keywordCluster: 'B2B benchmark methodology; revenue benchmark methodology; research methodology',
    h1: 'How RevXForge Builds Revenue Evidence',
    hero:
      'Before comparing a B2B benchmark with your business, check the metric definition, source, population, time period, segmentation, methodology and limitations.',
    intro: [
      'When the evidence does not support an exact benchmark, we use a range or directional interpretation and explain why. We do not manufacture segmentation simply to make a page look more authoritative.',
    ],
    contentAreasHeading: 'What every benchmark record shows',
    contentAreas: [
      { title: 'Source and link', description: 'Where the evidence came from.' },
      { title: 'Data period', description: 'When the underlying data was collected.' },
      { title: 'Sample or population', description: 'Who or what was actually measured.' },
      { title: 'Metric definition', description: 'The exact numerator and denominator used.' },
      { title: 'Segmentation and method', description: 'How the data was segmented and calculated.' },
      { title: 'Limitations & review', description: 'Limitations, last reviewed date and author/reviewer.' },
    ],
    resourceList: {
      heading: 'Evidence hierarchy',
      ordered: true,
      items: [
        { title: 'Proprietary RevXForge dataset', description: 'With documented methodology.' },
        { title: 'First-party survey', description: 'Original data collected directly by RevXForge.' },
        { title: 'Research-partner dataset', description: 'Data shared through a research partnership.' },
        { title: 'High-quality public dataset or industry report', description: 'Well-documented external sources.' },
        { title: 'Published third-party analysis', description: 'Analysis performed and published by others.' },
        { title: 'Derived model or illustrative calculation', description: 'Used only when clearly labeled as directional.' },
      ],
    },
    ctaPrimary: { label: 'See Editorial Standards', to: '/editorial-standards' },
    ctaSecondary: { label: 'View Sources', to: '/sources' },
    faqs: [
      {
        question: 'How should a B2B benchmark be evaluated?',
        answer:
          'Evaluate the metric definition, source, population, time period, segmentation, methodology and limitations before comparing the benchmark with your business.',
      },
      {
        question: 'What methodology should a revenue benchmark use?',
        answer:
          'A benchmark should define the metric, document its data source and population, explain the calculation and segmentation, state the measurement period and disclose limitations.',
      },
      {
        question: 'What is the RevXForge evidence hierarchy?',
        answer:
          'The preferred hierarchy moves from documented proprietary data and first-party surveys through partner datasets and high-quality public sources to third-party analysis and finally derived or illustrative calculations.',
      },
      {
        question: 'Why does benchmark segmentation matter?',
        answer:
          'Segmentation matters because deal size, industry, sales motion, buyer complexity and other variables can materially change revenue outcomes. A mixed average can therefore mislead.',
      },
      {
        question: 'What is false precision in benchmarking?',
        answer:
          'False precision occurs when a benchmark is presented as more exact or universally applicable than the evidence supports. When evidence is limited, a range or directional interpretation is more appropriate.',
      },
    ],
    relatedLinks: [
      { label: 'Sources', to: '/sources' },
      { label: 'Editorial Standards', to: '/editorial-standards' },
      { label: 'Benchmarks', to: '/benchmarks' },
    ],
  },

  'editorial-standards': {
    slug: 'editorial-standards',
    path: '/editorial-standards',
    navLabel: 'Editorial Standards',
    breadcrumbLabel: 'Editorial Standards',
    metaTitle: 'RevXForge Editorial Standards | Research & Benchmarking',
    metaDescription:
      'See the standards RevXForge uses for research, benchmarking, sourcing, corrections, authorship and AI-assisted content.',
    keywordCluster: 'editorial standards; research standards; benchmark sourcing standards',
    h1: 'Editorial Standards',
    hero:
      'RevXForge puts evidence before assertion, defines every important metric, identifies sources and dates, discloses relevant relationships and corrects material errors transparently.',
    intro: [
      'Primary sources are preferred over secondary summaries when practical.',
      'AI-assisted drafting does not replace human fact-checking and source verification.',
    ],
    contentAreasHeading: 'Our standards',
    contentAreas: [
      { title: 'Evidence before assertion', description: 'Claims follow evidence, not the other way around.' },
      { title: 'Primary sources preferred', description: 'Primary sources are used before secondary summaries when practical.' },
      { title: 'Clear definitions', description: 'Every metric gets a clear, unambiguous definition.' },
      { title: 'Visible dates', description: 'Dates and update history are always visible.' },
      { title: 'Corrections', description: 'Material errors are corrected, not quietly edited.' },
      { title: 'Disclosure', description: 'Authors, reviewers and relevant commercial relationships are disclosed.' },
    ],
    ctaPrimary: { label: 'View Methodology', to: '/methodology' },
    ctaSecondary: { label: 'View Sources', to: '/sources' },
    faqs: [
      {
        question: "What are RevXForge's editorial standards?",
        answer:
          "RevXForge's standards emphasize evidence before assertion, primary sources where practical, clear metric definitions, visible dates, corrections, identified authors and reviewers, and disclosure of relevant commercial relationships.",
      },
      {
        question: 'How does RevXForge verify benchmark claims?',
        answer:
          'Important benchmark claims are checked against the underlying source, metric definition, population, time period, segmentation and limitations before publication.',
      },
      {
        question: 'Does RevXForge use AI to create content?',
        answer:
          'AI-assisted drafting may be used as part of content production, but it does not replace human fact-checking, source verification or editorial review.',
      },
      {
        question: 'How does RevXForge correct errors?',
        answer:
          'Material errors are corrected transparently, with the publication or update history maintained so readers can understand what changed.',
      },
      {
        question: 'How does RevXForge disclose commercial relationships?',
        answer:
          'Relevant commercial relationships are disclosed when they could affect how readers interpret the research, benchmark or analysis.',
      },
    ],
    relatedLinks: [
      { label: 'Methodology', to: '/methodology' },
      { label: 'About', to: '/about' },
    ],
  },

  sources: {
    slug: 'sources',
    path: '/sources',
    navLabel: 'Sources',
    breadcrumbLabel: 'Sources',
    metaTitle: 'RevXForge Sources & Benchmark References',
    metaDescription:
      'Explore the external benchmark sources and research references used throughout the RevXForge resource library.',
    keywordCluster: 'B2B benchmark sources; revenue research sources; benchmark references',
    h1: 'RevXForge Sources & Benchmark References',
    hero:
      'The Sources page provides a transparent index of external benchmark sources used throughout the site. Each benchmark also links to its source at the point of use.',
    intro: [
      'The Sources page is a discovery and transparency layer, not a replacement for inline attribution.',
      'Each source record captures enough context to identify what was measured, when it was measured and how RevXForge used the source.',
    ],
    contentAreasHeading: 'What each source record includes',
    contentAreas: [
      { title: 'Source name and link', description: 'A direct link to the original source.' },
      { title: 'Publication or data date', description: 'When the source data was published or collected.' },
      { title: 'Metric(s) used', description: 'Exactly which metric(s) RevXForge references.' },
      { title: 'Population or sample', description: 'Who or what the source actually measured.' },
      { title: 'Relevant segmentation', description: 'Segmentation applied by the original source.' },
      { title: 'How it is used', description: 'How the source is used in RevXForge content.' },
    ],
    callout: {
      label: 'Status',
      text: 'The source index is populated as research and benchmarks are published — every externally derived numerical claim on RevXForge links to a source at the point of use.',
    },
    ctaPrimary: { label: 'View Methodology', to: '/methodology' },
    ctaSecondary: { label: 'Explore Benchmarks', to: '/benchmarks' },
    faqs: [
      {
        question: 'Where does RevXForge get its benchmark sources?',
        answer:
          'RevXForge may use proprietary datasets, first-party surveys, research partners, public datasets, industry reports and published third-party analyses, with the source identified for each finding.',
      },
      {
        question: 'Why does RevXForge publish a sources page?',
        answer:
          'The Sources page gives readers a transparent index of external research used across the site, while individual pages still provide inline attribution.',
      },
      {
        question: 'Should every RevXForge benchmark cite a source?',
        answer:
          'Yes. Every externally derived numerical benchmark identifies its source and provides enough context to understand what the source actually measured.',
      },
      {
        question: 'How should I interpret a benchmark source?',
        answer:
          'Review the original metric definition, population, period, segmentation and methodology before deciding whether the finding applies to your business.',
      },
      {
        question: 'Can I use a RevXForge benchmark as a universal target?',
        answer:
          "No. A benchmark is a reference point, not automatically a target. It should be interpreted in the context of comparable businesses and the company's own historical performance.",
      },
    ],
    relatedLinks: [
      { label: 'Methodology', to: '/methodology' },
      { label: 'Editorial Standards', to: '/editorial-standards' },
    ],
  },
}

export const PAGE_LIST: PageContent[] = Object.values(PAGES)
