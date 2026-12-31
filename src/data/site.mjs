// Site identity, navigation, socials, and contact copy.
// Plain data only: no imports, no fetching, no JSX, no mailto: or console calls.

export const site = {
  name: 'Aparna Pradhan',
  shortName: 'Aparna',
  role: 'Document-to-Outcome & Agentic Data Systems Engineer',
  studio: 'Field-Notes Engineering Studio',
  siteUrl: 'https://aparnapradhanportfolio.netlify.app',
  description:
    'End-to-end intelligent business systems that turn messy inputs — documents, emails, WhatsApp photos, spreadsheets, APIs, and events — into verified, completed business outcomes.',
  location: 'Remote',
  workStyle: 'Remote-first',
  availability: {
    status: 'Open for select pilot builds',
    detail:
      'Best fit: a repetitive, information-heavy process with real volume, existing business software, and an owner ready to measure cost per verified outcome.',
  },
  positioning: {
    headline: 'Turn messy business inputs into completed, verified work.',
    lede: 'Data engineering is the foundation. Applied AI is the capability. Completed business operations are the product — documents are simply the sharpest entry point.',
  },
};

export const nav = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/#work' },
  { label: 'Repos', href: '/repos' },
  { label: 'Engineering', href: '/#engineering' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/#about' },
];

export const navCta = { label: 'Discuss a workflow', href: '/#contact' };

export const socials = [
  {
    label: 'GitHub',
    handle: 'Aparnap2',
    href: 'https://github.com/Aparnap2',
  },
  {
    label: 'LinkedIn',
    handle: 'Aparna Pradhan',
    href: 'https://www.linkedin.com/in/aparna-pradhan-06b882215/',
  },
];

export const contact = {
  kicker: 'Start a conversation',
  heading: 'Have a messy process that still ends in manual work?',
  copy: [
    'Send the workflow: WhatsApp photos, PDFs, emails, spreadsheets, or disconnected APIs. I will map what should be deterministic, where AI earns its place, and where human approval stays.',
  ],
  primary: {
    label: 'Start a conversation on LinkedIn',
    href: 'https://www.linkedin.com/in/aparna-pradhan-06b882215/',
  },
  secondary: {
    label: 'Review the code on GitHub',
    href: 'https://github.com/Aparnap2',
  },
  note: 'Direct email available on request.',
};
