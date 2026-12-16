// Case-study narrative for the featured and secondary projects.
//
// Derived strictly from content/projects/*.json and the published ADRs. The
// `notProven` and `limits` arrays are part of the contract: every claim carries
// its maturity label and its boundary. No client, metric, outcome, or
// deployment is asserted anywhere in this file.

export const caseStudies = {
  finsight: {
    slug: "finsight",
    name: "FinSight",
    repo: "https://github.com/Aparnap2/Finsight",
    tagline:
      "Financial discrepancy resolution for a B2B commerce finance team: deterministic reconciliation, evidence-backed investigation, typed proposals, policy-gated human approval, controlled execution, and independent verification.",
    problem:
      "Resolving a settlement discrepancy means gathering evidence from several systems, explaining competing causes, proposing a correction, getting the right authorization, and proving the action worked. The reasoning is hard to trust if a model touches the numbers, and the loop is hard to close when approval and verification are informal.",
    overview:
      "FinSight is a single-company internal system built around the Meridian Commerce scenario: a B2B commerce business reconciling Razorpay test-mode settlements against accounting records. The central object is a FinancialSituation, not a transaction. Deterministic engines own every number; the agent gathers evidence and drafts proposals only. A case follows one explicit lifecycle: detect, reconcile, investigate, explain, propose, policy and approval, controlled execution, independent verification, close. Authoritative systems own facts; FinSight owns reasoning state. The scenario is a defined demonstration environment, not a customer deployment.",
    figures: [
      {
        src: '/work/finsight/resolution-loop.webp',
        width: 1600,
        height: 379,
        alt: 'Resolution loop: detect and reconcile, investigate and propose, policy and approval, execute and verify, close; unverified results return to investigation',
        caption:
          'The controlled resolution loop: the agent investigates and proposes, policy and a human authorize, execution is idempotent, and the situation closes only after verification.',
      },
    ],
    before: [
      "Settlement discrepancies were found by lining up provider, accounting, and expected records by hand.",
      "Evidence for an explanation lived in several systems, so each case started over.",
      "A proposed correction had no traceable link to the evidence behind it.",
      "Authorization was a conversation, not a recorded policy decision bound to a specific proposal.",
      "Nothing re-read authoritative state after an action, so closed meant someone believed it was done.",
      "A model could explain a variance, but nothing could prove the numbers inside the explanation were real.",
    ],
    design: [
      "The resolution lifecycle is explicit: detect, reconcile, investigate, explain, propose, policy/approval, execute, verify, close.",
      "Deterministic finance engines own all math in Decimal; the model is never given arithmetic to perform (ADR-001, ADR-007).",
      "A typed assertion pipeline carries verified figures to the renderer, so the model receives facts rather than data to calculate over (ADR-015).",
      "A seven-stage validation harness runs in order with no stage skippable, ending in an executive-summary circuit breaker (ADR-009).",
      "A hard trust boundary: verified assertions in, language out. Retrieval is disabled by default (ADR-015).",
      "Audit-before-AI ordering, so the audit record precedes the AI-facing step it describes (ADR-015).",
      "Policy thresholds are deterministic Meridian business rules: auto below the low threshold only with complete evidence, Finance Manager for the middle band, Director above it.",
      "Execution is idempotent and bound to the approved proposal; a closed accounting period is never modified.",
      "Every close is post-verified by independently re-reading authoritative state.",
    ],
    execution: [
      "Settlement, accounting, and expected records are reconciled deterministically into a durable FinancialSituation.",
      "Investigation collects hash-verified evidence and tests competing hypotheses.",
      "A typed resolution proposal is bound to the evidence behind it.",
      "Deterministic policy selects auto, manager, or director authorization, and a human approves where policy requires it.",
      "Execution runs through an idempotent boundary inside the permitted test environment.",
      "Authoritative state is re-read independently, and the case closes only after verification.",
    ],
    failure: [
      "A closed accounting period is a hard block: the situation cannot move into execution.",
      "A duplicate action is rejected by idempotency before it can run twice.",
      "Policy fails closed: missing authorization or an out-of-policy amount does not execute.",
      "A case that cannot be verified does not close.",
      "Stage failures in the validation harness are classified hard or soft, and a hard failure stops the pipeline.",
      "A post-render arithmetic mismatch discards the generated text rather than shipping it with a caveat.",
      "Missing evidence is reported as missing; no fallback path fabricates a figure.",
    ],
    human: [
      "A human approves every consequential action; auto-approval is limited to the lowest threshold with complete evidence.",
      "Slack is the approval channel, never the authority; the policy engine is the authority.",
      "Approval is bound to the specific proposal it approved.",
      "The model never approves and never executes.",
      "Reviewers work from the failing rule and the source figures, not from a model narrative.",
    ],
    demonstrates: [
      "A controlled financial-resolution loop with an explicit lifecycle and verification before close.",
      "Deterministic money math with a language model confined to evidence gathering and narrative.",
      "Policy-gated human approval bound to a typed proposal.",
      "Idempotent execution and independent post-action verification.",
      "A trust boundary enforced by pipeline shape rather than prompt instruction.",
    ],
    notProven: [
      "Live-model evaluation is In progress: the manual eval gate has not produced recorded results.",
      "FS-231 figures are omitted because the cited golden path, units, and arithmetic could not be verified.",
      "Emulator and ministack integration is Tested at most, never live third-party proof.",
      "No production deployment, business outcome, or performance claim is supported by the records.",
      "Per-module enforcement of the LLM-free finance layer still needs a code-level audit before it can be called enforced.",
      "The Meridian Commerce scenario is a defined demonstration environment using Razorpay test mode; it is not a customer deployment or a measured business outcome.",
    ],
    tech: [
      "Python",
      "Pydantic",
      "Decimal arithmetic",
      "Structured outputs",
      "LLM APIs",
      "pytest",
      "mypy",
      "ruff",
      "GitHub Actions",
      "Docker",
    ],
    decisions: ["ADR-001", "ADR-007", "ADR-009", "ADR-015"],
    limits: [
      "Live-model evaluation is In progress (manual gate, never CI) — do not present FinSight as model-qualified.",
      "FS-231 financial figures are omitted from v1: the cited golden path was not found in tests/, and units, arithmetic, and dated results are unverified.",
      "Emulator and ministack integration are Tested at most — never present as live third-party proof.",
      "No production deployment, business-outcome, or performance claims are supported by these records.",
    ],
  },

  claimops: {
    slug: 'claimops',
    name: 'ClaimOps AI',
    repo: 'https://github.com/Aparnap2/Claim_Ops',
    tagline:
      'Health-insurance claims investigation with bounded AI reasoning and human oversight. The AI investigates; it never approves, denies, or pays.',
    problem:
      'Health-insurance claims need evidence-weighing and exception handling where the AI must never approve, deny, or pay.',
    overview:
      'ClaimOps AI is a claims investigation system with an explicitly bounded agent. Go is the authoritative edge and Python is kept to specification and harness artifacts. Evidence from external claims systems enters through ports and adapters with doubles in tests, money crosses the boundary as integer paise, and investigation agents hold read-only tools with a documented denied-tool inventory. A confidence gate routes weak OCR to a person before investigation begins.',
    before: [
      'Claim evidence was spread across scanned documents, policy terms, and prior claims, with no single assembled case file.',
      'OCR output was treated as readable text even when confidence was low, so unreadable pages became confident-looking fields.',
      'Investigation notes lived outside the claims system, with no record of which source supported which statement.',
      'Any automation with write access carried the risk of approving, denying, or paying a claim it had misread.',
      'Cross-language behaviour drifted, so the Go service and the Python harness could disagree about the same case.',
    ],
    design: [
      'Go owns the system edge; Python is kept as specification and harness artifacts, with cross-language behaviour pinned by golden fixtures (ADR-001).',
      'External evidence enters through ports and adapters, with Mockoon doubles standing in for third-party systems in tests (ADR-004).',
      'Money crosses the boundary as int64 paise, so rounding never depends on a float (ADR-004).',
      'Investigation agents are read-only: no approve, deny, or pay authority, with denied tool T11 documenting the mutation boundary (ADR-008).',
      'An OCRConfidence value object gates low-confidence documents to human review at an inclusive IsLow(0.85) threshold (ADR-009).',
      'A placeholder confidence of 1.0 is never treated as evidence of quality (ADR-009).',
    ],
    execution: [
      'Golden cases pin expected behaviour across the Go service and the Python harness.',
      'CI runs gofmt, go vet, live-secret guards, build-tag isolation, go test with a scoped race run, pytest, ruff, mypy strict, and terraform validate.',
      'A live parser smoke test is a hard failure in CI rather than a skippable step.',
      'Low-confidence documents are quarantined for review before any investigation runs on them.',
      'Tool calls outside the allowlist fail closed and are recorded.',
    ],
    failure: [
      'Confidence at or below the inclusive threshold sends the document to a human instead of being parsed anyway.',
      'A denied tool call fails and is logged; there is no silent substitution of a different tool.',
      'An adapter timeout surfaces as an explicit, retryable error at the boundary rather than an empty evidence set.',
      'A missing policy document produces an evidence set the reviewer sees as incomplete.',
      'No failure path leads to an automatic decision on the claim.',
    ],
    human: [
      'A human reviewer weighs the evidence and makes the decision in the claims system.',
      'Low-confidence documents are read by a person before investigation continues.',
      'The AI has no authority to approve, deny, or pay, so the decision cannot be delegated to it by accident.',
      'Overrides are recorded with a reason and attributed to the reviewer who made them.',
      'The reviewer sees the rules findings beside the override, so the reason for a decision stays recoverable.',
    ],
    demonstrates: [
      'Bounded agent authority expressed as a tool inventory rather than a prompt instruction.',
      'An evidence boundary where external systems sit behind adapters with test doubles.',
      'Confidence semantics that route weak evidence to people.',
      'Integer money handling across a language boundary.',
      'A CI suite spanning two languages plus infrastructure validation.',
    ],
    notProven: [
      'Groq qwen3 live-model qualification is In progress through a manual gate, not CI.',
      'Parser corpus figures are Tested at most until the v1 evaluation report and dated runs are verified.',
      'Postgres and row-level security are exercised at emulator and CI scope, not managed cloud.',
      'Managed-cloud qualification is Blocked pending project and billing decisions.',
      'No production deployment, business outcome, or performance claim is supported by the records.',
    ],
    tech: [
      'Go',
      'Python',
      'PostgreSQL',
      'Mockoon',
      'pytest',
      'go test',
      'Terraform validate',
      'GitHub Actions',
      'Docker',
      'JSON golden fixtures',
    ],
    decisions: ['ADR-001', 'ADR-004', 'ADR-008', 'ADR-009'],
    limits: [
      'Groq qwen3 live-model qualification is In progress (manual gate, not CI) — do not present as qualified.',
      'Parser corpus figures are Tested at most until the v1 evaluation report and dated runs are verified.',
      'Postgres, row-level security, and Mockoon contracts are emulator and CI-scoped; managed-cloud qualification is Blocked pending project and billing decisions.',
      'No production deployment, business-outcome, or performance claims are supported by these records.',
      'Claim cases and the parser corpus are synthetic fixtures, not real claim records.',
    ],
  },
  "agencyops": {
  "slug": "agencyops",
  "name": "DomainKit — AgencyOps Intelligence (v0.1 MVP)",
  "repo": "https://github.com/Aparnap2/agencyops",
  "tagline": "Event-driven operational intelligence for digital agencies and software studios: durable ingestion, deterministic KPIs and rule findings, a bounded read-only business analyst, and feedback/evaluation export.",
  "problem": "Agencies need operational visibility from fragmented events without every metric being model-guessed.",
  "overview": "DomainKit ingests operational events into a durable inbox, processes them asynchronously, computes deterministic KPIs and rule findings, and runs a bounded read-only business analyst with DB-verified evidence. Human feedback and evaluation exports close the loop.",
  "screens": [
    {
      "src": "/work/agencyops/business-overview.webp",
      "width": 1280,
      "height": 853,
      "alt": "AgencyOps business overview dashboard with KPI cards, a monthly revenue-versus-expenses chart, and pipeline health metrics",
      "caption": "Business overview: deterministic KPIs, budget consumption, and receivables aging on the synthetic demo agency."
    },
    {
      "src": "/work/agencyops/business-analyst.webp",
      "width": 1280,
      "height": 853,
      "alt": "AgencyOps weekly business analyst report separating verified facts, calculated metrics, and interpretations, with inline feedback",
      "caption": "Bounded business-analyst output: verified facts, calculated metrics, interpretations, and inline feedback."
    }
  ],
  "before": [
    "Operational events arrive as separate webhook and system records with no durable, deduplicated intake.",
    "Metrics were computed ad hoc or guessed from surface data.",
    "The analyst could not prove which findings were supported by data.",
    "Observability was not part of the analysis loop."
  ],
  "design": [
    "Event inbox deduplicates on event_id and retries are bounded.",
    "KPIs and rule findings are deterministic, not model output.",
    "The business analyst holds at most 5 read-only tools and falls back to deterministic behavior when the model is unavailable.",
    "Evidence is DB-verified before a finding is reported; feedback and evaluation cases are persisted."
  ],
  "execution": [
    "Ingestion validates, deduplicates, and stores events.",
    "The worker claims pending events, applies state transitions, and records outcomes.",
    "KPIs and findings are computed from stored business data.",
    "The analyst produces a verified report with feedback captured."
  ],
  "failure": [
    "A duplicate event is dropped, not reprocessed.",
    "A failed event is retried up to a bounded limit, then marked failed.",
    "A low-confidence LLM run falls back to deterministic output rather than emitting unverified text.",
    "Missing evidence for a finding is surfaced instead of assumed."
  ],
  "human": [
    "Human feedback is recorded for analyst outputs.",
    "Evaluation cases are exported for later measurement.",
    "The system does not claim paying customers or ROI."
  ],
  "demonstrates": [
    "Durable event ingestion with idempotent deduplication.",
    "Deterministic metrics and rules.",
    "Bounded read-only AI with DB-verified evidence.",
    "Feedback and evaluation export."
  ],
  "notProven": [
    "Synthetic demo agency; no paying customers.",
    "OpenRouter and Phoenix are optional; the core runs without them.",
    "No production deployment or business-outcome claims."
  ],
  "tech": [
    "Python",
    "FastAPI",
    "SQLite",
    "Streamlit",
    "PydanticAI",
    "OpenRouter",
    "Arize Phoenix",
    "pytest",
    "mypy"
  ],
  "decisions": [
    "file-0",
    "file-1"
  ],
  "limits": [
    "Uses a synthetic demo agency.",
    "LLM mode is optional; deterministic fallback is the default-safe path.",
    "No production deployment or customer outcome is claimed."
  ]
},
  "ledgerops": {
  "slug": "ledgerops",
  "name": "LedgerOps",
  "repo": "https://github.com/Aparnap2/ledgerops",
  "tagline": "Multi-client document workflow orchestration for accounting firms: intake, OCR and parsing, evidence-backed extraction, deterministic validation, duplicate and exception handling, mandatory human approval, and an append-only audit trail.",
  "problem": "Accounting firms need document workflows with evidence, human approval, and an append-only audit trail.",
  "overview": "LedgerOps is a multi-client document workflow orchestration system. It ingests documents, parses and OCRs them, extracts structured fields with provenance, validates deterministically, detects duplicates and exceptions, and routes every financial decision to a mandatory human approval with immutable audit records.",
  "figures": [
    {
      "src": "/work/ledgerops/workflow.webp",
      "width": 1280,
      "height": 720,
      "alt": "LedgerOps purchase-invoice workflow diagram: intake, extraction, deterministic validation, human review, approval, export",
      "caption": "The purchase-invoice workflow: intake, extraction, deterministic validation, human review, approval, and export. Validation exceptions route back to review."
    }
  ],
  "screens": [
    {
      "src": "/work/ledgerops/upload-inbox.webp",
      "width": 1280,
      "height": 720,
      "alt": "Upload inbox dialog with a newly received document row",
      "caption": "Upload inbox: a document uploaded through the inbox dialog appears as RECEIVED."
    },
    {
      "src": "/work/ledgerops/review-fields.webp",
      "width": 1280,
      "height": 720,
      "alt": "Review workspace showing extracted invoice fields, confidence, evidence pages, and validation results",
      "caption": "Review workspace: extracted fields, confidence, evidence pages, and validation results."
    }
  ],
  "before": [
    "Documents arrived as loose files with no client-scoped workflow.",
    "Extraction had no evidence for each field.",
    "Validation failures were not recorded against the specific document.",
    "Approvals were not snapshotted or immutable."
  ],
  "design": [
    "Documents are client-scoped and idempotency-keyed.",
    "Extraction results carry source provenance.",
    "Validation rules are deterministic and fail closed.",
    "Human approval is mandatory; approval snapshots and audit rows are immutable."
  ],
  "execution": [
    "Upload intake registers documents and client scope.",
    "Parsing and extraction produce fields with provenance.",
    "Validation checks structure, totals, duplicates, and exceptions.",
    "Reviewers approve or reject; approved actions are snapshotted and audited."
  ],
  "failure": [
    "A missing required field blocks the document from proceeding.",
    "A total mismatch is recorded as an exception, not silently accepted.",
    "A duplicate is detected and linked to the original.",
    "A validation failure stops downstream processing for that document."
  ],
  "human": [
    "Every financial decision needs a human reviewer.",
    "Approved actions are snapshotted for audit.",
    "Overrides are recorded with reason and reviewer."
  ],
  "demonstrates": [
    "Multi-client document intake.",
    "Evidence-backed extraction.",
    "Deterministic validation.",
    "Mandatory human approval and audit."
  ],
  "notProven": [
    "Real-document extraction accuracy is unproven.",
    "Synthetic demo only; no real customer documents.",
    "Not production-ready."
  ],
  "tech": [
    "Python",
    "FastAPI",
    "SQLAlchemy",
    "Celery",
    "Redis",
    "PostgreSQL",
    "Next.js",
    "TypeScript",
    "Tailwind",
    "Ruff",
    "mypy",
    "pytest",
    "Terraform validate"
  ],
  "decisions": [
    "file-0",
    "file-1"
  ],
  "limits": [
    "Real-document extraction accuracy is unproven; only synthetic plumbing corpus exists.",
    "Product is a pilot-scope workflow, not production-ready.",
    "Commercial pilots are defined by a plan, not claimed as delivered."
  ]
},
  "itsm": {
  "slug": "itsm",
  "name": "Event-Driven, Evidence-First Agentic Security Audit System",
  "repo": "https://github.com/Aparnap2/ITSM-Self-Healing-Platform",
  "tagline": "Ingests security events from AWS CloudTrail, pgAudit, GitHub, and identity or approval sources; preserves immutable evidence; runs deterministic detection and policy evaluation; selectively invokes bounded agentic investigation; and produces an auditable evidence bundle for a human reviewer.",
  "problem": "Security audit investigations need durable, evidence-first processing where the LLM proposes and policy code authorizes.",
  "overview": "ITSM ingests security events from multiple sources into a PostgreSQL inbox/outbox, processes them through NATS JetStream, performs deterministic detection and policy evaluation, and runs bounded agentic investigation with read-only tools. A reviewer then records append-only decisions on an evidence bundle.",
  "screens": [
    {
      "src": "/work/itsm/findings-list.webp",
      "width": 1280,
      "height": 978,
      "alt": "Findings list captured during the h6 staging evidence run",
      "caption": "Findings list from the h6 staging evidence run (simulator-issued identity and Mockoon stand-ins)."
    }
  ],
  "before": [
    "Events were processed in flight with no durable canonical record.",
    "Detection results had no evidence trail.",
    "Agentic investigation had no bounded authority.",
    "Reviewer decisions were not persisted append-only."
  ],
  "design": [
    "PostgreSQL stores inbox, source events, and outbox atomically.",
    "The consumer is idempotent and re-validates tenant on each message.",
    "Detection and policy evaluation are deterministic; the agent only investigates.",
    "The agent holds read-only, bounded tools; policy controls actions."
  ],
  "execution": [
    "Ingest writes a receipt and canonical event in one transaction.",
    "The relay publishes to NATS JetStream with durable inbox.",
    "Detection runs against the canonical event and records findings with evidence.",
    "A bounded agent investigates; the reviewer sees the evidence bundle and records a decision."
  ],
  "failure": [
    "A duplicate is rejected as duplicate and not republished.",
    "A message from the wrong tenant is dead-lettered.",
    "Bounded redelivery is exhausted and the message is dead-lettered.",
    "An invalid event is rejected at the consumer."
  ],
  "human": [
    "A reviewer records append-only decisions on the evidence bundle.",
    "The agent cannot approve or execute anything.",
    "Legal holds and retention are enforced."
  ],
  "demonstrates": [
    "Durable event processing with atomic inbox/outbox.",
    "Deterministic detection with tenant isolation.",
    "Bounded agentic investigation with read-only authority.",
    "Append-only human review."
  ],
  "notProven": [
    "Working vertical slice, not production ready.",
    "No exactly-once delivery claim.",
    "No certification or independent human verification claim."
  ],
  "tech": [
    "Python",
    "PostgreSQL",
    "NATS JetStream",
    "FastAPI",
    "Pydantic",
    "pytest"
  ],
  "decisions": [
    "file-0",
    "file-1",
    "file-2",
    "file-3",
    "file-4"
  ],
  "limits": [
    "Working vertical slice, not production ready.",
    "No exactly-once delivery claim.",
    "No certification or independent human verification claim.",
    "The demo environment uses simulator-issued identity and Mockoon stand-ins; it is not a production deployment."
  ]
},
  "procureai": {
  "slug": "procureai",
  "name": "ProcureAI — B2B Internal Procurement Platform",
  "repo": "https://github.com/Aparnap2/SupportPilot",
  "tagline": "B2B internal procurement platform: AI agents handle purchase requests, manager approvals, budget tracking, and procurement support via natural language and Generative UI components.",
  "problem": "Procurement needs natural-language interaction with structured GenUI across purchase requests, approvals, and budgets.",
  "overview": "ProcureAI is a B2B internal procurement platform. A LangGraph supervisor routes natural-language requests to specialized agents, while GenUI and MCP tools expose structured actions. Purchase requests, manager approvals, and budget tracking are explicit; idempotency and audit trail are built in.",
  "screens": [
    {
      "src": "/work/procureai/evidence.webp",
      "width": 1280,
      "height": 721,
      "alt": "Tenant-scoped evidence view showing an answer with its retrieved source",
      "caption": "Repository demo (support-case scenario): tenant-scoped evidence with the retrieved source shown."
    },
    {
      "src": "/work/procureai/approval-paused.webp",
      "width": 1280,
      "height": 721,
      "alt": "Approval card pausing execution until a human decides",
      "caption": "Human-in-the-loop approval: execution pauses until a person approves."
    },
    {
      "src": "/work/procureai/audit-executed.webp",
      "width": 1280,
      "height": 721,
      "alt": "Audit trail showing exactly one executed event after approval",
      "caption": "Auditable single execution: exactly one EXECUTED event; resuming twice cannot re-dispatch."
    }
  ],
  "before": [
    "Procurement work happened through multiple screens with no conversational entry point.",
    "Approvals and budget checks were separate from the request conversation.",
    "Tools lacked structured exposure, forcing ad-hoc API calls."
  ],
  "design": [
    "A LangGraph supervisor routes intents to bounded agents.",
    "GenUI components render structured results and confirmations.",
    "Idempotency keys guard every mutation.",
    "Observability is enabled by default with tracing."
  ],
  "execution": [
    "A user describes a procurement need in natural language.",
    "The supervisor routes to the right agent.",
    "The agent proposes structured actions; a human approves consequential ones.",
    "Actions are idempotent and audited."
  ],
  "failure": [
    "An invalid tool call is rejected by guardrails.",
    "A duplicate action is detected via idempotency.",
    "A tool error surfaces as a structured failure.",
    "No action executes without the required approval."
  ],
  "human": [
    "Manager approval is required for consequential actions.",
    "The human sees structured GenUI output.",
    "Audit trail records decisions."
  ],
  "demonstrates": [
    "Natural-language interface to structured procurement actions.",
    "GenUI for approvals and confirmations.",
    "Idempotent, audited mutations.",
    "RAG-backed procurement support."
  ],
  "notProven": [
    "Internal B2B platform; not a multi-tenant product.",
    "No public pricing, customer, or deployment claims."
  ],
  "tech": [
    "Next.js",
    "React",
    "LangGraph",
    "GenUI",
    "MCP",
    "Prisma",
    "PostgreSQL",
    "Redis",
    "Langfuse"
  ],
  "decisions": [
    "file-0",
    "file-1",
    "file-2",
    "file-3",
    "file-4"
  ],
  "limits": [
    "Internal B2B platform; not a multi-tenant product.",
    "No public pricing, customer, or deployment claims.",
    "Demo data is seeded sample data (for example a 20-product seed database)."
  ]
},
  "flowbench": {
  "slug": "flowbench",
  "name": "FlowBench",
  "repo": "https://github.com/Aparnap2/flowbench",
  "tagline": "Open-source benchmark that compares visual workflow automation (n8n) against custom-coded automation (Python) on the same business workflow, measuring cost per independently verified business outcome.",
  "problem": "Teams need a common economic measure for automation choices.",
  "overview": "FlowBench is pre-alpha scaffolding. The measurement engine is under construction. A shared workload and domain rules are planned, with two implementations and an independent verifier.",
  "before": [
    "Automation comparisons were anecdotal or count-based.",
    "There was no shared business workflow to compare.",
    "Reliability and fault behavior were not measured on the same dataset."
  ],
  "design": [
    "A shared workload and domain rules are generated once.",
    "Two implementations are built against the same dataset and services.",
    "A verifier checks the final business state independently.",
    "Fault scenarios are applied to measure recovery and reliability."
  ],
  "execution": [
    "Generate a common dataset and domain catalogue.",
    "Run n8n and Python implementations against the same services.",
    "Apply fault scenarios.",
    "Verify independently the business outcome."
  ],
  "failure": [
    "A fault causes a run to end incomplete; no outcome is counted.",
    "The verifier detects mismatch or duplicates.",
    "No benchmark result is claimed."
  ],
  "human": [
    "There is no human role in the benchmark; the verifier is the independent check."
  ],
  "demonstrates": [
    "A common business workflow for comparison.",
    "Fault scenarios for reliability.",
    "An independent verifier for business outcomes."
  ],
  "notProven": [
    "Pre-alpha; no benchmark results.",
    "Does not claim n8n is cheaper or more reliable."
  ],
  "tech": [
    "Python",
    "Node.js",
    "PostgreSQL",
    "Redis",
    "n8n",
    "Mockoon",
    "pytest",
    "FastAPI"
  ],
  "decisions": [
    "file-0",
    "file-1"
  ],
  "limits": [
    "Pre-alpha; no benchmark results.",
    "Does not claim n8n is cheaper or more reliable.",
    "The benchmark workload is synthetic."
  ]
}
};

export const caseStudySlugs = ['agencyops', 'ledgerops', 'itsm', 'finsight', 'procureai', 'claimops', 'flowbench'];
