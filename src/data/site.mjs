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
  role: 'AI workflow systems engineer',
  studio: 'Independent AI engineering studio',
  siteUrl: 'https://aparnapradhanportfolio.netlify.app',
  description:
    'Independent AI engineering studio building workflow systems where deterministic controls, schemas, and human approval surround probabilistic AI.',
  location: 'Remote',
  workStyle: 'Remote-first',
  availability: {
    status: 'Currently accepting a small number of workflow engagements',
    detail:
      'Best fit: one document-heavy or exception-heavy process with a named human owner and an existing system of record. Scoping starts with the failure modes, not the model.',
  },
  positioning: {
    headline: 'Complex workflows. Intelligent systems. Less manual work.',
    lede: 'I design and build the layer between messy incoming work and the systems that have to stay correct: extraction, validation, rules, human approval, and audited execution.',
  },
};

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'About', href: '#about' },
];

export const navCta = { label: 'Discuss a Project', href: '#contact' };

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
