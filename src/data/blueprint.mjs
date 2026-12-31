// Strategy, architecture layers, happy-vs-real-world comparison, and delivery data.
// Plain data only: no imports, no fetching, no JSX, no mailto: or console calls.

export const pipelineLayers = [
  {
    id: 'ingest',
    step: '01',
    name: 'Ingestion',
    short: 'Messy inputs',
    inputs: 'WhatsApp photos, scanned PDFs, email attachments, spreadsheets, APIs, webhooks, event streams.',
    controls: 'Durable queues, backpressure, rate limits, deduplication, and idempotency keys.',
    recovery: 'Corrupt or duplicate files are quarantined and logged — never silently dropped.',
  },
  {
    id: 'data',
    step: '02',
    name: 'Data Foundation',
    short: 'Raw → curated',
    inputs: 'Unstructured pages, OCR/VLM outputs, and operational records from ERPs/CRMs.',
    controls: 'Bronze → Silver → Gold transforms, SQL/dbt checks, typed schemas, and lineage.',
    recovery: 'Schema drift stops at the boundary; source documents stay linked for replay.',
  },
  {
    id: 'intelligence',
    step: '03',
    name: 'Intelligence',
    short: 'Model routing',
    inputs: 'Normalized records, field-level provenance, and grounded internal evidence.',
    controls: 'Native PDF extraction → OCR → layout-aware VLM routing; business rules validate every figure.',
    recovery: 'Low-confidence fields or missing pages escalate instead of letting the LLM guess.',
  },
  {
    id: 'execute',
    step: '04',
    name: 'Execution',
    short: 'Real work done',
    inputs: 'Validated proposals, matched purchase orders, vendor records, and approval policies.',
    controls: 'Bounded agents, tool allowlists, draft creation (e.g. accounting entries), and permission gates.',
    recovery: 'Bounded retries with jitter and dead-letter queues; side effects are idempotent.',
  },
  {
    id: 'verify',
    step: '05',
    name: 'Verification',
    short: 'Verified outcome',
    inputs: 'Destination system state, evidence snippets, and reviewer decisions.',
    controls: 'Independent post-action verification, immutable audit trail, and cost-per-outcome tracking.',
    recovery: 'Human approval remains required for exceptions and irreversible financial actions.',
    isOutcome: true,
  },
];

export const contrastItems = [
  {
    label: 'Invoice arrives',
    happy: 'Extract invoice fields cleanly into JSON.',
    real: 'Multi-page scan with missing PO reference, duplicate upload, and mismatched tax line — matched, drafted, or routed with evidence.',
  },
  {
    label: 'API returns 200 OK',
    happy: 'Mark the workflow complete immediately.',
    real: 'Verify destination accounting state independently; never equate an API response with completed business work.',
  },
  {
    label: 'Provider outage or rate limit',
    happy: 'Retry blindly until it succeeds.',
    real: 'Bounded retries with jitter, per-provider concurrency limits, DLQ replay, and idempotency so nothing executes twice.',
  },
  {
    label: 'Low-confidence field',
    happy: 'Let the LLM fill in the most likely value.',
    real: 'Preserve provenance (page + region + snippet), halt automatic posting, and draft a clear client/human exception request.',
  },
];

export const responsibilityMatrix = [
  { tool: 'Python / SQL / dbt', role: 'Calculations, reconciliation, schemas, and deterministic business rules.' },
  { tool: 'OCR / VLM routing', role: 'Visual and layout understanding — native text first, specialized vision only when needed.' },
  { tool: 'LLM', role: 'Contextual interpretation, classification, and drafting exception explanations.' },
  { tool: 'RAG / Knowledge', role: 'Grounding decisions in vendor masters, policies, POs, and prior records.' },
  { tool: 'Bounded Agents', role: 'Investigating discrepancies and coordinating multi-step actions inside allowlists.' },
  { tool: 'Queues & APIs', role: 'Durable execution, retries, DLQs, and verified writes to destination software.' },
  { tool: 'Humans', role: 'Judgment, accounting policy, edge-case resolution, and final approvals.' },
];

export const solutions = [
  {
    slug: 'bookkeeping-ap-operations',
    title: 'Bookkeeping & AP operations (initial wedge)',
    problem:
      'Accounting teams collect, match, validate, and organize invoices, receipts, and bank statements across many client books.',
    outcome:
      'Prepare draft bills, attach source evidence, reconcile against POs and bank records, and route exceptions with clear reasons.',
  },
  {
    slug: 'document-to-outcome',
    title: 'Document-to-outcome automation',
    problem:
      'PDFs, WhatsApp photos, and email attachments arrive unstructured and stop at someone manually retyping fields.',
    outcome:
      'Carry each document from messy intake through cross-document validation to verified completion in existing business software.',
  },
  {
    slug: 'event-data-pipelines',
    title: 'End-to-end data pipelines',
    problem:
      'Events, spreadsheets, APIs, and databases arrive late, duplicated, or out of schema across disconnected tools.',
    outcome:
      'Bronze → Silver → Gold data foundations with deduplication, lineage, quality gates, and replayable queues.',
  },
  {
    slug: 'exception-investigation',
    title: 'Agentic exception resolution',
    problem:
      'Standard automation breaks the moment an invoice mismatches a PO, a vendor name changes, or a page is missing.',
    outcome:
      'Bounded investigation checks related records, explains the discrepancy, drafts follow-up requests, and escalates cleanly.',
  },
  {
    slug: 'unreliable-ai-recovery',
    title: 'Reliable production operations',
    problem:
      'Prototypes pass demos but fail under outages, duplicate uploads, rising model costs, and silent hallucinations.',
    outcome:
      'Cost-per-outcome dashboards, evaluation suites, bounded retries, DLQs, and independent post-action verification.',
  },
];

export const icpProfiles = [
  {
    icp: 'US bookkeeping & accounting firms',
    buyer: 'Practice Owner / Ops Manager',
    motivation: 'Initial vertical hypothesis: repeatable multi-client AP and month-end document volume.',
  },
  {
    icp: 'B2B service companies',
    buyer: 'Founder / COO',
    motivation: 'Eliminate manual coordination across email, WhatsApp, spreadsheets, and internal tools.',
  },
  {
    icp: 'Mid-market operations',
    buyer: 'Head of Operations',
    motivation: 'Replace brittle scripts with observable, recoverable multi-step workflows.',
  },
  {
    icp: 'Software & data teams',
    buyer: 'CTO / Head of Data',
    motivation: 'Pair governed data pipelines with bounded agentic execution and evaluation gates.',
  },
];

export const services = [
  {
    number: '01',
    slug: 'document-to-outcome',
    title: 'Document-to-Outcome Systems',
    summary:
      'End-to-end vertical workflows (built on LedgerOps patterns) that turn invoices, receipts, and PDFs into verified records.',
    includes: [
      'Multi-channel intake: email, Drive, batches, uploads',
      'Model routing: native PDF → OCR → layout-aware VLM',
      'Field-level provenance (page, region, snippet, validation)',
      'Cross-document matching, exception queues, and human sign-off',
    ],
  },
  {
    number: '02',
    slug: 'data-platform-foundation',
    title: 'Data & Ingestion Foundations',
    summary:
      'Boring, durable infrastructure that turns fragmented streams, files, and APIs into trustworthy business data.',
    includes: [
      'Bronze → Silver → Gold pipelines, SQL, and dbt checks',
      'Durable job queues, batching, backpressure, and rate limits',
      'Idempotency, deduplication, checkpoints, and DLQ replay',
      'Lineage, schema evolution, and cost/throughput visibility',
    ],
  },
  {
    number: '03',
    slug: 'agentic-execution',
    title: 'Agentic Execution & Integrations',
    summary:
      'Bounded agents that investigate discrepancies and perform verified work inside existing accounting, ERP, and CRM software.',
    includes: [
      'Tool allowlists, permission checks, and state machines',
      'Draft bill/record creation with attached source evidence',
      'Independent post-action state verification',
      'Human-approved client requests for missing documents',
    ],
  },
  {
    number: '04',
    slug: 'reliability-economics',
    title: 'Reliability, Evals & Unit Economics',
    summary:
      'Engineering controls that measure cost per verified business outcome — not just OCR accuracy.',
    includes: [
      'Failure simulations (outages, duplicates, corrupt files)',
      'Straight-through rate, rework rate, and recovery dashboards',
      'Evaluation datasets and CI regression gates',
      'Runbooks, SOPs, handover, and optional ongoing operations',
    ],
  },
];

export const processStages = [
  {
    step: '01',
    title: 'Discover the pain',
    detail:
      'Map the process, source systems, error costs, and failure modes. Freeze one concrete workflow and pilot acceptance criteria.',
  },
  {
    step: '02',
    title: 'Build the pipeline',
    detail:
      'Implement multi-format intake, extraction routing, provenance, deterministic validation, retries, and exception queues.',
  },
  {
    step: '03',
    title: 'Complete the real work',
    detail:
      'Wire cross-document matching, vendor/master checks, destination draft creation, evidence attachments, and state verification.',
  },
  {
    step: '04',
    title: 'Prove reliability & economics',
    detail:
      'Test corrupt files, duplicates, provider outages, and worker crashes. Measure cost per verified transaction and human minutes left.',
  },
  {
    step: '05',
    title: 'Deploy, hand over & operate',
    detail:
      'Ship with operating dashboard, documentation, runbooks, SOPs, and optional ongoing maintenance justified by real needs.',
  },
];

export const deliverables = [
  {
    code: 'A',
    title: 'Discovery & architecture',
    items: [
      'Workflow assessment & failure-mode map',
      'Requirements & pilot acceptance criteria',
      'System architecture & integration diagram',
      'Cost-per-outcome baseline hypothesis',
    ],
  },
  {
    code: 'B',
    title: 'Working system',
    items: [
      'Ingestion, queue, and processing pipelines',
      'Deterministic rules & provenance layer',
      'Bounded agentic execution & integrations',
      'Exception & human-approval UI',
    ],
  },
  {
    code: 'C',
    title: 'Quality & failure testing',
    items: [
      'Representative evaluation batch & tests',
      'Duplicate, corrupt-file, and outage simulations',
      'Idempotency & permission checks',
      'Unit economics report (cost per outcome)',
    ],
  },
  {
    code: 'D',
    title: 'Operations & dashboard',
    items: [
      'Document inbox & queue health view',
      'Exceptions, retries & dead-letter recovery',
      'Per-document cost & verification tracking',
      'Deployment config, CI/CD & runbooks',
    ],
  },
  {
    code: 'E',
    title: 'Handover & enablement',
    items: [
      'Technical, API & admin documentation',
      'Team SOPs & training walkthrough',
      'Optional support & optimization plan',
    ],
  },
];
