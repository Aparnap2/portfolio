// Site identity, navigation, socials, and contact copy.
//
// Plain data only: no imports, no fetching, no JSX. Safe to import from a
// server component or from a Node test runner.
//
// Rules honoured here:
// - LinkedIn and GitHub are the only contact channels. There is no email
//   address anywhere in this file, and none should be invented.
// - Availability copy describes taking on work, never a job search.

export const site = {
  name: 'Aparna Pradhan',
  shortName: 'Aparna',
  role: 'AI Systems Engineering & Automation Partner',
  studio: 'AI Systems Engineering Studio',
  siteUrl: 'https://aparnapradhanportfolio.netlify.app',
  description:
    'We engineer production-ready AI systems that understand business context, execute complex workflows, integrate with existing software, and operate reliably in production.',
  location: 'Remote',
  workStyle: 'Remote-first',
  availability: {
    status: 'Currently accepting select B2B workflow engineering engagements',
    detail:
      'Best fit: organizations with an identifiable manual workflow, existing digital systems, and an internal owner ready to sponsor a production build.',
  },
  positioning: {
    headline: 'Make your business workflows intelligent. Not just automated.',
    lede: 'We engineer production-ready AI systems that connect your data, applications, and business processes to execute complex work with reliability and control.',
  },
};

export const nav = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'Services', href: '/services' },
  { label: 'Work', href: '/#work' },
  { label: 'Engineering', href: '/#engineering' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/#about' },
];

export const navCta = { label: 'Discuss your AI project', href: '/#contact' };

// No email key exists on purpose. Add one only when a verified address is
// supplied by the site owner.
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
  kicker: 'Contact',
  heading: 'Have a workflow that is still running on manual effort?',
  copy: [
    'Most workflow problems start the same way: a document arrives, someone retypes fields into another system, and the exceptions collect in a spreadsheet nobody owns.',
    'Send me the process that still depends on that manual step. I will tell you which parts can be deterministic, which parts need a model, and where a human has to stay in the loop.',
  ],
  primary: {
    label: 'Start a conversation on LinkedIn',
    href: 'https://www.linkedin.com/in/aparna-pradhan-06b882215/',
  },
  secondary: {
    label: 'Review the code on GitHub',
    href: 'https://github.com/Aparnap2',
  },
  note: 'Email available on request.',
};
