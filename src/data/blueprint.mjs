// B2B AI Engineering Strategy & Delivery Blueprint data.
// Plain data only: no imports, no fetching, no JSX, no mailto: or console calls.

export const solutions = [
  {
    slug: 'document-heavy-operations',
    title: 'Document-heavy operations',
    problem:
      'Teams manually read incoming PDFs, invoices, and claims, retype fields, and reconcile discrepancies across spreadsheets.',
    outcome:
      'Extract, classify, validate against deterministic rules, and route exceptions for human approval.',
  },
  {
    slug: 'knowledge-bottlenecks',
    title: 'Knowledge bottlenecks',
    problem:
      'Employees cannot efficiently find trustworthy answers across scattered policies, tickets, and internal documentation.',
    outcome:
      'Retrieve permission-filtered, citation-backed answers with source spans and faithfulness checks.',
  },
  {
    slug: 'repetitive-business-workflows',
    title: 'Repetitive business workflows',
    problem:
      'Multi-step operational requests require manual coordination across email, spreadsheets, and internal tools.',
    outcome:
      'Execute bounded multi-step workflows with state persistence, retry logic, and human approval gates.',
  },
  {
    slug: 'fragmented-business-systems',
    title: 'Fragmented business systems',
    problem:
      'CRMs, ERPs, ticketing tools, and databases do not share structured context or enforce consistent schemas.',
    outcome:
      'Connect existing software through typed APIs, idempotent writes, and validated data boundaries.',
  },
  {
    slug: 'unreliable-ai-deployments',
    title: 'Unreliable AI deployments',
    problem:
      'Existing LLM prototypes hallucinate figures, fail silently, or lack auditability and cost controls.',
    outcome:
      'Wrap probabilistic models in schema validation, evaluation gates, tracing, and deterministic fallbacks.',
  },
];

export const icpProfiles = [
  {
    icp: 'B2B service companies',
    buyer: 'Founder / COO',
    motivation: 'Eliminate manual operations and spreadsheet handoffs.',
  },
  {
    icp: 'Mid-market businesses',
    buyer: 'Head of Operations',
    motivation: 'Automate multi-step workflows across existing tools.',
  },
  {
    icp: 'Software companies',
    buyer: 'CTO / VP Engineering',
    motivation: 'Embed reliable AI capabilities into existing products.',
  },
  {
    icp: 'Professional services',
    buyer: 'Managing Partner / Ops Head',
    motivation: 'Reduce document-heavy review and reconciliation work.',
  },
  {
    icp: 'Data-heavy businesses',
    buyer: 'Head of Data / AI',
    motivation: 'Make scattered internal knowledge retrievable and auditable.',
  },
];

export const services = [
  {
    number: '01',
    slug: 'agentic-ai-systems',
    title: 'Agentic AI Systems',
    summary:
      'Multi-step AI systems that execute bounded business processes with explicit state and deterministic verification.',
    includes: [
      'Multi-agent orchestration and state graphs',
      'Schema-bound tool calling and permission checks',
      'Long-running task state and failure recovery',
      'Human-in-the-loop approval for irreversible actions',
    ],
  },
  {
    number: '02',
    slug: 'knowledge-document-intelligence',
    title: 'Knowledge & Document Intelligence',
    summary:
      'Extraction, hybrid retrieval, and grounded synthesis across unstructured documents and internal knowledge.',
    includes: [
      'OCR and structured schema-constrained extraction',
      'Hybrid search, metadata, and permission filtering',
      'Citation verification and source-span grounding',
      'Cross-document reconciliation and exception flagging',
    ],
  },
  {
    number: '03',
    slug: 'ai-product-integration',
    title: 'AI Product & Systems Integration',
    summary:
      'Connecting AI capabilities directly into your CRMs, ERPs, databases, and internal operational platforms.',
    includes: [
      'Typed API and webhook integrations',
      'Idempotent state-changing writes and audit logs',
      'Email-to-workflow and ticketing automation',
      'Clean UI surfaces for exception review and sign-off',
    ],
  },
  {
    number: '04',
    slug: 'ai-reliability-operations',
    title: 'AI Reliability & Operations',
    summary:
      'Evaluation, observability, governance, and production operations so systems stay dependable after launch.',
    includes: [
      'Automated evaluation datasets and CI regression gates',
      'Structured tracing, latency, and token cost monitoring',
      'Access control, tenant isolation, and prompt boundaries',
      'Runbooks, alerting, and ongoing system improvement',
    ],
  },
];

export const processStages = [
  {
    step: '01',
    title: 'Discovery',
    detail:
      'Map current business workflows, operational bottlenecks, existing systems of record, failure modes, and measurable objectives.',
  },
  {
    step: '02',
    title: 'Solution architecture',
    detail:
      'Define system boundaries, deterministic vs. model-facing responsibilities, API integrations, data schemas, and approval controls.',
  },
  {
    step: '03',
    title: 'Prototype & validation',
    detail:
      'Test the highest-risk extraction, retrieval, or orchestration assumptions against realistic data before full buildout.',
  },
  {
    step: '04',
    title: 'Production engineering',
    detail:
      'Build backend, frontend, integrations, automated test suites, CI evaluation gates, and deployment configuration.',
  },
  {
    step: '05',
    title: 'Operations & improvement',
    detail:
      'Monitor live traces, handle edge-case failures, and refine prompts, rules, and retrieval using evaluation results.',
  },
];

export const deliverables = [
  {
    code: 'A',
    title: 'Discovery & architecture',
    items: [
      'Business workflow assessment',
      'Requirements specification',
      'System architecture diagram',
      'Integration and dependency map',
      'Technical feasibility report',
    ],
  },
  {
    code: 'B',
    title: 'Engineering',
    items: [
      'Application source code (backend & frontend)',
      'AI orchestration implementation',
      'API and database integrations',
      'Configuration and environment templates',
    ],
  },
  {
    code: 'C',
    title: 'Quality & reliability',
    items: [
      'Evaluation dataset & automated test suite',
      'Accuracy and reliability report',
      'Failure handling and recovery design',
      'Security and permission tests',
    ],
  },
  {
    code: 'D',
    title: 'Production deployment',
    items: [
      'Deployment configuration & CI/CD pipeline',
      'Infrastructure documentation',
      'Monitoring, alerting, and backup procedures',
    ],
  },
  {
    code: 'E',
    title: 'Operations & handover',
    items: [
      'Technical, API, and user documentation',
      'Admin guide and maintenance plan',
      'Direct engineering knowledge transfer',
    ],
  },
];
