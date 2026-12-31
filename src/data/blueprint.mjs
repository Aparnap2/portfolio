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

export const executionStages = [
  {
    step: '01',
    id: 'intake',
    name: 'Messy input ingestion',
    maturity: 'Implemented',
    detail:
      'Accept PDFs, email attachments, Google Drive folders, WhatsApp photos, spreadsheets, and batch uploads through a durable queue.',
    control: 'Idempotency key, content-hash deduplication, object storage retention, and per-tenant isolation.',
    output: 'Queued intake envelope linked to the immutable raw file.',
  },
  {
    step: '02',
    id: 'routing',
    name: 'OCR / VLM routing',
    maturity: 'Conceptual',
    detail:
      'Route by document condition instead of sending every page to an expensive VLM: native text first, OCR for clean scans, layout-aware VLM only for complex tables or poor images.',
    control: 'Per-provider concurrency limits, cost ceiling per document, and image-quality gate.',
    output: 'Page-level layout and text representation tagged with processing path and cost.',
  },
  {
    step: '03',
    id: 'extraction',
    name: 'Structured extraction',
    maturity: 'Implemented',
    detail:
      'Extract schema-constrained fields where every value carries its type, source document, page number, bounding region, snippet, and confidence.',
    control: 'Pydantic strict schema validation and Decimal-only monetary representation.',
    output: 'Typed extraction record with field-level provenance.',
  },
  {
    step: '04',
    id: 'reconciliation',
    name: 'Cross-document reconciliation',
    maturity: 'Implemented',
    detail:
      'Match invoices against purchase orders, receipts, vendor master records, and bank transactions across multiple documents.',
    control: 'Exact key matching, tolerance rules, partial-shipment tracking, and duplicate-invoice checks.',
    output: 'Reconciled match set or structured discrepancy record.',
  },
  {
    step: '05',
    id: 'rules',
    name: 'Deterministic business rules',
    maturity: 'Implemented',
    detail:
      'Validate line-item sums, tax versus taxable amounts, currency consistency, date bounds, and accounting policy in plain code.',
    control: 'No LLM arithmetic; hard fails halt posting and soft fails degrade to review.',
    output: 'Pass/fail validation report with exact failing rules.',
  },
  {
    step: '06',
    id: 'agentic',
    name: 'Agentic decision-making',
    maturity: 'Conceptual',
    detail:
      'When a valid extraction fails to match, investigate: check alternate PO references, partial deliveries, legal entity aliases, and related emails.',
    control: 'Read-only tool allowlist, bounded step budget, and evidence-cited hypotheses only.',
    output: 'Resolution proposal or drafted missing-document request.',
  },
  {
    step: '07',
    id: 'execution',
    name: 'Controlled execution',
    maturity: 'Conceptual',
    detail:
      'Prepare draft bills in accounting software (e.g. QuickBooks Online), attach the original invoice and evidence, and route irreversible actions for human approval.',
    control: 'Human approval gate for posting/payments/outbound requests; idempotent write keys.',
    output: 'Draft external record + linked evidence package.',
  },
  {
    step: '08',
    id: 'verification',
    name: 'Verification & recovery',
    maturity: 'Implemented',
    detail:
      'Independently confirm the destination record exists in the expected state. Record the audit trail and recover failed jobs cleanly.',
    control: 'Bounded retries with jitter, dead-letter queue (DLQ), replay, and post-action state check.',
    output: 'Verified business outcome + exception report for anything still open.',
  },
];

export const failureScenarios = [
  {
    id: 'api-fail',
    label: 'External API fails',
    symptom: 'Upstream accounting or OCR API returns 503 / timeout mid-workflow.',
    response: 'Bounded exponential retry with jitter; per-provider circuit breaker pauses new calls without losing queued state.',
    outcome: 'Resumes from checkpoint on recovery or parks in DLQ with alert — zero dropped documents.',
  },
  {
    id: 'incomplete-doc',
    label: 'Document is incomplete',
    symptom: 'Missing page 2 of a PDF, cropped invoice total, or absent PO reference.',
    response: 'Extraction halts automatic preparation; preserves what was verified and flags exact missing fields.',
    outcome: 'Drafts a client follow-up request for human approval and tracks the pending response.',
  },
  {
    id: 'invalid-model',
    label: 'Model returns invalid output',
    symptom: 'LLM emits malformed JSON, invented tax figure, or field without source span.',
    response: 'Strict schema boundary and deterministic arithmetic check reject the payload immediately.',
    outcome: 'Single bounded re-render or escalation to review — never silently written to books.',
  },
  {
    id: 'queue-backup',
    label: 'Queue backs up',
    symptom: 'Month-end batch upload drops hundreds of multi-page PDFs at once.',
    response: 'Durable queue applies backpressure, prioritizes urgent items, and enforces per-provider concurrency caps.',
    outcome: 'Steady throughput with live queue-depth visibility and no cascading provider rate-limit failures.',
  },
  {
    id: 'write-fail',
    label: 'Accounting write fails',
    symptom: 'Draft bill request succeeds with 200 OK or times out before confirmation.',
    response: 'Never equate HTTP 200 with completed work; run an idempotent read-back verification against the destination system.',
    outcome: 'Confirms exact state or safely replays without creating duplicate bills.',
  },
];

export const routingStrategies = [
  { condition: 'Digital PDF with embedded text', strategy: 'Native text extraction (lowest cost, highest precision).' },
  { condition: 'Clean scanned invoice', strategy: 'Standard OCR + schema-constrained field validation.' },
  { condition: 'Complex multi-column tables', strategy: 'Layout-aware OCR or VLM reconstruction (e.g. Docling / PaddleOCR-VL).' },
  { condition: 'Handwritten notes or receipts', strategy: 'Specialized vision model + mandatory human review gate.' },
  { condition: 'Multi-page document packet', strategy: 'Page-level processing with document-level reconciliation context.' },
  { condition: 'Poor-quality / skewed scan', strategy: 'Image enhancement, alternate extraction pass, and escalation.' },
];

export const dashboardAreas = [
  { area: 'Document inbox', shows: 'Received, processing, pending review, completed' },
  { area: 'Processing health', shows: 'Queue depth, failures, latency, throughput' },
  { area: 'Extraction quality', shows: 'Missing or uncertain fields flagged before posting' },
  { area: 'Exceptions', shows: 'Exact rule or mismatch that stopped progression' },
  { area: 'Unit cost', shows: 'Model + OCR + infra cost per processed outcome' },
  { area: 'Recovery & DLQ', shows: 'Retried, recovered, and dead-lettered jobs' },
  { area: 'Human review', shows: 'Pending approvals and recorded reviewer decisions' },
  { area: 'Business output', shows: 'Draft bills prepared, reconciled items, open follow-ups' },
];

export const outcomeMetrics = [
  'Field-level extraction accuracy',
  'First-pass document success',
  'Straight-through processing rate',
  'Exception resolution rate',
  'Cost per verified transaction',
  'Human minutes remaining',
  'End-to-end processing time',
  'Rework & error rate',
  'Failure recovery rate',
  'Destination verification rate',
];

export const pilotRoadmap = [
  { phase: 'Days 1–14', title: 'Find buyer & freeze workflow', deliverable: 'One defined bookkeeping/AP workflow, redacted sample batch, and pilot acceptance spec.' },
  { phase: 'Days 15–35', title: 'Build document execution pipeline', deliverable: 'Intake, routing, provenance, deterministic validation, retries, and exception queue.' },
  { phase: 'Days 36–55', title: 'Complete actual business work', deliverable: 'PO matching, vendor checks, accounting drafts, attachments, and state verification.' },
  { phase: 'Days 56–70', title: 'Prove reliability & economics', deliverable: 'Fault-injection batch (outages, duplicates, corrupt PDFs) and cost-per-outcome report.' },
  { phase: 'Days 71–90', title: 'Pilot & productize', deliverable: 'Controlled deployment, operating dashboard, runbooks, handover, and measured case study.' },
];
