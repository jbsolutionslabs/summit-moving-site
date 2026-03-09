export type FormMode = 'mailto' | 'external'

export const siteConfig = {
  companyName: 'imovethings',
  email: 'Dave@imovethings.com',
  ownerExperienceYears: 20,
  primaryArea: 'greater Los Angeles area',
  form: {
    mode: 'mailto' as FormMode,
    externalEndpoint: '',
  },
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Demo Features', href: '#smart-tools' },
    { label: 'About', href: '#about' },
    { label: 'Service Area', href: '#service-area' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Quote', href: '#quote' },
  ],
  services: [
    {
      title: 'Light local moves',
      description:
        'Thoughtful support for lighter local moves with careful handling and efficient planning.',
    },
    {
      title: 'Local deliveries',
      description:
        'Reliable local delivery help for items that need attention and clear communication.',
    },
    {
      title: 'Larger local moves',
      description:
        'Can coordinate larger local moves with a setup matched to the scope of the job.',
    },
    {
      title: 'Cross-country moves',
      description:
        'Also available for larger cross-country moves when your project extends beyond local routes.',
    },
    {
      title: 'Solo or small-crew help',
      description:
        'Available solo for streamlined jobs or with a small crew when extra hands are needed.',
    },
  ],
  faqs: [
    {
      q: 'What kinds of moves do you handle?',
      a: 'imovethings specializes in light local moves and can also support larger local and cross-country jobs.',
    },
    {
      q: 'Do you offer local delivery help?',
      a: 'Yes. Local deliveries are one of the core services.',
    },
    {
      q: 'Do you work solo or with a crew?',
      a: 'Both options are available: solo for certain jobs, or with a small crew depending on scope.',
    },
    {
      q: 'How does pricing work?',
      a: 'Smaller local jobs are billed hourly. Larger jobs can be quoted at a flat rate after reviewing details.',
    },
    {
      q: 'Do you handle larger moves and cross-country moves?',
      a: 'Yes. imovethings can handle larger local moves and cross-country moves. Email your details for project-specific planning.',
    },
  ],
} as const
