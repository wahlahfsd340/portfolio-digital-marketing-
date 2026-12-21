/**
 * All editorial content lives here so it can be swapped for verified personal
 * portfolio data without touching component code. Every figure, brand-like
 * name and testimonial marked `demo` is illustrative sample content — NOT a
 * verified client result. Project slots are intentionally empty and ready for
 * real work to be added.
 */

export const brand = {
  name: 'Wasif Wahlah',
  fullName: 'Wasif Wahlah',
  wordmark: 'WW.',
  role: 'Digital Marketing Expert',
  tagline: 'SEO · Paid Media · Conversion Growth',
  email: 'wasifwahlah@gmail.com',
  phone: '+92 300 1234567',
  location: 'Pakistan · Working worldwide',
  availability: 'Available for new projects',
} as const

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Toolkit', href: '#profile' },
  { label: 'Contact', href: '#contact' },
] as const

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'X / Twitter', href: 'https://x.com/' },
  { label: 'Gmail', href: 'mailto:wasifwahlah@gmail.com' },
] as const

export type Service = {
  number: string
  slug: string
  title: string
  eyebrow: string
  description: string
  deliverables: string[]
  outcome: string
  visual: 'orbit' | 'grid' | 'signal' | 'funnel'
}

export const services: Service[] = [
  {
    number: '01',
    slug: 'seo-organic-growth',
    title: 'SEO & ORGANIC GROWTH',
    eyebrow: 'Own the search landscape',
    description:
      'I build the technical and editorial foundations that make a brand easy to find, easy to trust and hard to displace — with content systems that compound over time.',
    deliverables: ['Technical SEO audit', 'Entity & topic architecture', 'Editorial content systems', 'Digital PR & link equity', 'Core Web Vitals optimisation'],
    outcome: 'Compounding, durable demand',
    visual: 'orbit',
  },
  {
    number: '02',
    slug: 'paid-media-performance',
    title: 'PAID MEDIA & PERFORMANCE',
    eyebrow: 'Buy attention. Keep the profit.',
    description:
      'Full-funnel acquisition built around contribution margin. Creative, media and measurement move as one system — not three disconnected departments.',
    deliverables: ['Media strategy & mix modelling', 'Creative testing sprints', 'Feed & search campaigns', 'Attribution architecture', 'Daily performance optimisation'],
    outcome: 'Profitable, scalable acquisition',
    visual: 'signal',
  },
  {
    number: '03',
    slug: 'creative-social',
    title: 'CREATIVE & SOCIAL MEDIA',
    eyebrow: 'Culture, captured',
    description:
      'I make brands worth following. Concept-led social worlds, motion-first creative and creator partnerships designed to travel far beyond the feed.',
    deliverables: ['Brand campaign concepts', 'Social content systems', 'Motion & art direction', 'Creator collaborations', 'Community playbooks'],
    outcome: 'Cultural relevance at scale',
    visual: 'grid',
  },
  {
    number: '04',
    slug: 'conversion-rate-optimisation',
    title: 'CONVERSION RATE OPTIMISATION',
    eyebrow: 'Turn traffic into revenue',
    description:
      'Behavioural research, disciplined experimentation and persuasive interface design. I remove friction where it costs money and amplify what already works.',
    deliverables: ['UX & behavioural research', 'Landing page systems', 'A/B testing roadmap', 'Analytics instrumentation', 'Funnel revenue modelling'],
    outcome: 'More revenue from existing traffic',
    visual: 'funnel',
  },
]

export type Project = {
  slug: string
  index: string
  title: string
  industry: string
  objective: string
  strategy: string
  execution: string
  results: string[]
  tags: string[]
  year: string
  image: string
  accent: string
  /** Add a verified live project URL here. Leave empty to show the placeholder state. */
  href: string
  kpis: { label: string; value: string }[]
  demo: true
}

/**
 * Project slots — replace each field with verified work and add a live `href`
 * to show a real "View project" link inside the case-study modal.
 */
export const projects: Project[] = [
  {
    slug: 'project-slot-01',
    index: '01',
    title: 'PROJECT SLOT 01',
    industry: 'Add your verified case study',
    objective: 'Describe the business problem you solved here.',
    strategy: 'Explain the thinking behind the work — the audience, insight and channel choices.',
    execution: 'List what you actually built, launched and optimised.',
    results: ['Add a verified result', 'Add a second verified result', 'Add a third verified result'],
    tags: ['SEO', 'GROWTH'],
    year: 'ADD YEAR',
    image: '/images/work-01.svg',
    accent: '#4F8CFF',
    href: '',
    kpis: [
      { label: 'Metric 01', value: '—' },
      { label: 'Metric 02', value: '—' },
      { label: 'Metric 03', value: '—' },
    ],
    demo: true,
  },
  {
    slug: 'project-slot-02',
    index: '02',
    title: 'PROJECT SLOT 02',
    industry: 'Add your verified case study',
    objective: 'Describe the business problem you solved here.',
    strategy: 'Explain the thinking behind the work — the audience, insight and channel choices.',
    execution: 'List what you actually built, launched and optimised.',
    results: ['Add a verified result', 'Add a second verified result', 'Add a third verified result'],
    tags: ['PAID MEDIA', 'GROWTH'],
    year: 'ADD YEAR',
    image: '/images/work-02.svg',
    accent: '#7C9CFF',
    href: '',
    kpis: [
      { label: 'Metric 01', value: '—' },
      { label: 'Metric 02', value: '—' },
      { label: 'Metric 03', value: '—' },
    ],
    demo: true,
  },
  {
    slug: 'project-slot-03',
    index: '03',
    title: 'PROJECT SLOT 03',
    industry: 'Add your verified case study',
    objective: 'Describe the business problem you solved here.',
    strategy: 'Explain the thinking behind the work — the audience, insight and channel choices.',
    execution: 'List what you actually built, launched and optimised.',
    results: ['Add a verified result', 'Add a second verified result', 'Add a third verified result'],
    tags: ['SOCIAL', 'BRANDING'],
    year: 'ADD YEAR',
    image: '/images/work-03.svg',
    accent: '#5FC8E8',
    href: '',
    kpis: [
      { label: 'Metric 01', value: '—' },
      { label: 'Metric 02', value: '—' },
      { label: 'Metric 03', value: '—' },
    ],
    demo: true,
  },
  {
    slug: 'project-slot-04',
    index: '04',
    title: 'PROJECT SLOT 04',
    industry: 'Add your verified case study',
    objective: 'Describe the business problem you solved here.',
    strategy: 'Explain the thinking behind the work — the audience, insight and channel choices.',
    execution: 'List what you actually built, launched and optimised.',
    results: ['Add a verified result', 'Add a second verified result', 'Add a third verified result'],
    tags: ['PAID MEDIA', 'SOCIAL'],
    year: 'ADD YEAR',
    image: '/images/work-04.svg',
    accent: '#94A3B8',
    href: '',
    kpis: [
      { label: 'Metric 01', value: '—' },
      { label: 'Metric 02', value: '—' },
      { label: 'Metric 03', value: '—' },
    ],
    demo: true,
  },
  {
    slug: 'project-slot-05',
    index: '05',
    title: 'PROJECT SLOT 05',
    industry: 'Add your verified case study',
    objective: 'Describe the business problem you solved here.',
    strategy: 'Explain the thinking behind the work — the audience, insight and channel choices.',
    execution: 'List what you actually built, launched and optimised.',
    results: ['Add a verified result', 'Add a second verified result', 'Add a third verified result'],
    tags: ['SEO', 'PAID MEDIA', 'GROWTH'],
    year: 'ADD YEAR',
    image: '/images/work-05.svg',
    accent: '#3B82F6',
    href: '',
    kpis: [
      { label: 'Metric 01', value: '—' },
      { label: 'Metric 02', value: '—' },
      { label: 'Metric 03', value: '—' },
    ],
    demo: true,
  },
  {
    slug: 'project-slot-06',
    index: '06',
    title: 'PROJECT SLOT 06',
    industry: 'Add your verified case study',
    objective: 'Describe the business problem you solved here.',
    strategy: 'Explain the thinking behind the work — the audience, insight and channel choices.',
    execution: 'List what you actually built, launched and optimised.',
    results: ['Add a verified result', 'Add a second verified result', 'Add a third verified result'],
    tags: ['BRANDING', 'SEO'],
    year: 'ADD YEAR',
    image: '/images/work-06.svg',
    accent: '#8FC7FF',
    href: '',
    kpis: [
      { label: 'Metric 01', value: '—' },
      { label: 'Metric 02', value: '—' },
      { label: 'Metric 03', value: '—' },
    ],
    demo: true,
  },
]

export const workFilters = ['ALL', 'BRANDING', 'SEO', 'PAID MEDIA', 'SOCIAL', 'GROWTH'] as const

export type ProcessStage = {
  number: string
  title: string
  description: string
  detail: string
  visual: 'discover' | 'strategize' | 'create' | 'execute' | 'scale'
}

export const processStages: ProcessStage[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description: 'Understanding your brand and market.',
    detail: 'Interviews, analytics forensics, competitive mapping and an honest audit of what is actually holding growth back.',
    visual: 'discover',
  },
  {
    number: '02',
    title: 'STRATEGIZE',
    description: 'Building a focused growth roadmap.',
    detail: 'A plan that connects audience, message, channel and measurement into one coherent operating system.',
    visual: 'strategize',
  },
  {
    number: '03',
    title: 'CREATE',
    description: 'Developing campaigns and creative systems.',
    detail: 'Concept, design, motion and copy produced as a modular system — built to be tested, adapted and scaled.',
    visual: 'create',
  },
  {
    number: '04',
    title: 'EXECUTE',
    description: 'Launching and optimising campaigns.',
    detail: 'Disciplined launch, daily optimisation and rapid creative iteration with clear decision rules at every step.',
    visual: 'execute',
  },
  {
    number: '05',
    title: 'SCALE',
    description: 'Improving performance and expanding reach.',
    detail: 'Find the ceiling, raise it, then repeat — expanding what works and retiring what does not.',
    visual: 'scale',
  },
]

export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
  industry: string
  initials: string
}

/** Fictional sample quotes — replace with permissioned client proof. */
export const testimonials: Testimonial[] = [
  {
    quote: 'He did not just run campaigns. He rebuilt the way we think about growth — and the numbers followed.',
    name: 'Elena Marsh',
    role: 'VP Marketing',
    company: 'Vela Goods',
    industry: 'E-Commerce',
    initials: 'EM',
  },
  {
    quote: 'The creative was genuinely different. For the first time our brand looked like the company we believed we were.',
    name: 'Julian Reed',
    role: 'Founder',
    company: 'Atlas Cloud',
    industry: 'B2B SaaS',
    initials: 'JR',
  },
  {
    quote: 'A rare mix of taste and rigour. Every decision had a reason, and every result had a next step.',
    name: 'Amara Okafor',
    role: 'Brand Director',
    company: 'Maison Noir',
    industry: 'Luxury Fashion',
    initials: 'AO',
  },
  {
    quote: 'Our acquisition became predictable. That changed how we plan, hire and invest as a business.',
    name: 'Noah Peters',
    role: 'Chief Growth Officer',
    company: 'Form / Fuel',
    industry: 'Health & Fitness',
    initials: 'NP',
  },
]

/** Sample sectors for the marquee — replace with verified client sectors. */
export const clients = [
  'E-COMMERCE', 'B2B SAAS', 'HEALTH & FITNESS', 'FINTECH', 'EDUCATION', 'REAL ESTATE', 'TRAVEL', 'PROFESSIONAL SERVICES',
] as const

export type ToolkitItem = {
  number: string
  title: string
  description: string
  detail: string
}

export const toolkit: ToolkitItem[] = [
  { number: '01', title: 'Strategy', description: 'Clear positioning, sharp offers and a roadmap that connects channels to revenue.', detail: 'Research · Positioning · Planning' },
  { number: '02', title: 'Execution', description: 'Campaigns built end to end — creative, media, landing pages and content operations.', detail: 'Creative · Media · Content' },
  { number: '03', title: 'Measurement', description: 'Dashboards and experiments that separate real growth from vanity metrics.', detail: 'Analytics · Attribution · Testing' },
  { number: '04', title: 'Communication', description: 'Plain-English reporting, honest recommendations and fast, focused iteration.', detail: 'Reporting · Reviews · Partnership' },
]

export const faqs = [
  {
    question: 'What services do you provide?',
    answer:
      'I work across SEO and organic growth, paid media and performance, creative and social, and conversion rate optimisation. Most projects combine two or more of these disciplines into one focused growth system.',
  },
  {
    question: 'How do you approach a new project?',
    answer:
      'I start with a short discovery sprint: stakeholder interviews, analytics review, competitive mapping and a clear diagnosis. You receive a prioritised roadmap before any major spend or production begins.',
  },
  {
    question: 'How long does a campaign take?',
    answer:
      'A focused launch typically takes four to six weeks from strategy to first live creative. Organic programmes are designed around three to six month horizons, while paid experiments can begin producing signals in days.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes. I work remotely across time zones and collaborate with teams in different regions. Collaboration is async by default, with scheduled live sessions where they matter.',
  },
  {
    question: 'How do you measure performance?',
    answer:
      'I agree with you on a small set of business-linked metrics before launch — revenue, contribution margin, qualified pipeline or retention — then build the instrumentation needed to report them honestly. Vanity metrics are not the goal.',
  },
  {
    question: 'What is your pricing structure?',
    answer:
      'Engagements are scoped around outcomes rather than hours. I offer project-based programmes and monthly retainers, with a clear statement of work, deliverables and review points. You will always receive a fixed proposal before work starts.',
  },
]

export type LabItem = {
  id: string
  title: string
  category: string
  image: string
  size: 'wide' | 'tall' | 'square'
  caption: string
}

export const labItems: LabItem[] = [
  { id: 'lab-01', title: 'Funnel Maps', category: 'GROWTH SYSTEMS', image: '/images/lab-01.svg', size: 'wide', caption: 'Visual experiments in turning attention into action.' },
  { id: 'lab-02', title: 'Channel Signals', category: 'MEDIA STUDIES', image: '/images/lab-02.svg', size: 'tall', caption: 'Abstract studies of how channels interact and compound.' },
  { id: 'lab-03', title: 'Creative Grids', category: 'SOCIAL CREATIVE', image: '/images/lab-03.svg', size: 'square', caption: 'A modular creative language for social-first brands.' },
  { id: 'lab-04', title: 'Attribution Fields', category: 'ANALYTICS', image: '/images/lab-04.svg', size: 'square', caption: 'Generative compositions exploring signal and density.' },
  { id: 'lab-05', title: 'Content Objects', category: 'EDITORIAL', image: '/images/lab-05.svg', size: 'tall', caption: 'Material exploration for a fictional content series.' },
  { id: 'lab-06', title: 'Type in Motion', category: 'ART DIRECTION', image: '/images/lab-06.svg', size: 'wide', caption: 'Editorial typography treated as performance.' },
]

export const manifesto = ['CLARITY FIRST.', 'TEST OFTEN.', 'CREATE WITH INTENT.', 'MEASURE EVERYTHING.']

export const heroMetrics = [
  { label: 'Years in marketing', value: '12+', demo: true },
  { label: 'Campaigns delivered', value: '240+', demo: true },
  { label: 'Avg. growth lift', value: '3.2×', demo: true },
] as const

export type AnalyticsRange = '7D' | '30D' | '90D'
export type AnalyticsCampaign = 'ALL CAMPAIGNS' | 'ORGANIC' | 'PAID MEDIA' | 'SOCIAL'

export const analyticsData: Record<AnalyticsCampaign, Record<AnalyticsRange, { revenue: number[]; traffic: number[]; conversion: number[]; labels: string[] }>> = {
  'ALL CAMPAIGNS': {
    '7D': { revenue: [32, 38, 35, 48, 44, 57, 68], traffic: [40, 46, 42, 51, 49, 61, 70], conversion: [30, 34, 33, 41, 39, 48, 55], labels: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] },
    '30D': { revenue: [28, 34, 31, 39, 45, 42, 51, 48, 56, 61, 58, 66], traffic: [35, 38, 36, 43, 47, 45, 52, 50, 57, 60, 59, 65], conversion: [26, 30, 29, 35, 38, 36, 42, 40, 46, 49, 48, 54], labels: ['W1', '', 'W2', '', 'W3', '', 'W4', '', 'W5', '', 'W6', ''] },
    '90D': { revenue: [22, 26, 31, 28, 36, 42, 39, 48, 53, 50, 61, 68], traffic: [30, 34, 39, 37, 44, 49, 46, 53, 58, 56, 63, 70], conversion: [24, 27, 31, 29, 35, 39, 37, 43, 47, 45, 52, 57], labels: ['JAN', '', 'FEB', '', 'MAR', '', 'APR', '', 'MAY', '', 'JUN', ''] },
  },
  ORGANIC: {
    '7D': { revenue: [22, 26, 24, 31, 30, 36, 42], traffic: [34, 38, 36, 44, 42, 49, 55], conversion: [24, 27, 26, 32, 31, 36, 41], labels: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] },
    '30D': { revenue: [20, 24, 23, 29, 33, 31, 38, 36, 42, 46, 44, 50], traffic: [30, 34, 33, 39, 43, 41, 47, 45, 51, 55, 53, 59], conversion: [22, 25, 24, 29, 32, 30, 35, 34, 39, 42, 40, 45], labels: ['W1', '', 'W2', '', 'W3', '', 'W4', '', 'W5', '', 'W6', ''] },
    '90D': { revenue: [18, 22, 26, 24, 31, 36, 34, 41, 46, 44, 52, 58], traffic: [28, 32, 36, 34, 41, 46, 44, 50, 55, 53, 60, 66], conversion: [20, 23, 27, 25, 31, 35, 33, 39, 43, 41, 47, 52], labels: ['JAN', '', 'FEB', '', 'MAR', '', 'APR', '', 'MAY', '', 'JUN', ''] },
  },
  'PAID MEDIA': {
    '7D': { revenue: [40, 45, 42, 52, 49, 61, 72], traffic: [44, 48, 45, 54, 51, 64, 73], conversion: [34, 38, 36, 44, 42, 51, 58], labels: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] },
    '30D': { revenue: [34, 39, 37, 45, 51, 48, 57, 54, 62, 67, 64, 72], traffic: [40, 44, 42, 50, 55, 52, 59, 57, 64, 68, 66, 73], conversion: [30, 34, 33, 40, 44, 42, 48, 46, 52, 56, 54, 60], labels: ['W1', '', 'W2', '', 'W3', '', 'W4', '', 'W5', '', 'W6', ''] },
    '90D': { revenue: [26, 32, 37, 34, 43, 49, 46, 55, 60, 58, 68, 75], traffic: [34, 39, 44, 41, 49, 55, 52, 60, 65, 63, 70, 77], conversion: [28, 33, 37, 34, 42, 47, 44, 51, 56, 54, 61, 66], labels: ['JAN', '', 'FEB', '', 'MAR', '', 'APR', '', 'MAY', '', 'JUN', ''] },
  },
  SOCIAL: {
    '7D': { revenue: [25, 29, 27, 34, 32, 39, 45], traffic: [38, 42, 40, 48, 46, 53, 60], conversion: [22, 25, 24, 29, 28, 33, 38], labels: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] },
    '30D': { revenue: [22, 26, 25, 30, 34, 32, 38, 36, 42, 45, 43, 49], traffic: [34, 38, 36, 42, 46, 44, 50, 48, 54, 57, 55, 61], conversion: [20, 23, 22, 27, 30, 28, 33, 31, 36, 39, 37, 42], labels: ['W1', '', 'W2', '', 'W3', '', 'W4', '', 'W5', '', 'W6', ''] },
    '90D': { revenue: [19, 23, 27, 25, 32, 37, 35, 42, 47, 45, 53, 59], traffic: [30, 34, 38, 36, 43, 48, 46, 52, 57, 55, 62, 68], conversion: [18, 21, 25, 23, 29, 33, 31, 37, 41, 39, 45, 50], labels: ['JAN', '', 'FEB', '', 'MAR', '', 'APR', '', 'MAY', '', 'JUN', ''] },
  },
}
