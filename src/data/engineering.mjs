// Engineering principles and the AI / control lane split.
//
// Every `evidence` link points at a published ADR in the FinSight or ClaimOps
// repository. `null` means the principle is stated as an approach, with no
// artefact to point at. Nothing here claims a certification, an audit, or a
// compliance attestation.

export const principles = [
  {
    title: 'Deterministic controls around probabilistic AI',
    summary:
      'The model may interpret. Only code may compute, and only rules may permit.',
    detail:
      'Arithmetic, comparisons, and policy evaluation run in typed code with exact decimal or integer money types. Model output is treated as a proposal that must pass schema validation, cross-checks, and rule evaluation before it influences anything. A figure that cannot be traced to a deterministic source is not published.',
    evidence: {
      label: 'FinSight ADR-007 — no LLM calculations, deterministic code owns all math',
      url: 'https://github.com/Aparnap2/Finsight/blob/main/docs/adr/ADR-007-no-llm-calculations.md',
    },
  },
  {
    title: 'Structured data and schemas',
    summary:
      'Every boundary has a schema, and nothing crosses it unvalidated.',
    detail:
      'Model responses are constrained to a schema and re-validated on arrival. Extracted fields carry the source region they were read from, so a value can always be traced back to the document. A response that fails validation is rejected rather than repaired by guesswork, and free text is not parsed with brittle patterns when a typed field can be produced instead.',
    evidence: {
      label: 'FinSight decision log — Pydantic validation and structured outputs',
      url: 'https://github.com/Aparnap2/Finsight/blob/main/docs/decisions.md',
    },
  },
  {
    title: 'Human-in-the-loop by design',
    summary:
      'The human holds the irreversible action, and the system is built so that stays true.',
    detail:
      'Approval gates live in the state machine, not in a prompt. Agents receive read-only tools plus an explicit inventory of denied tools, and approvals bind to a record version so a stale approval cannot execute. Weak or low-confidence evidence routes to a person instead of being smoothed over by another model call.',
    evidence: {
      label: 'ClaimOps ADR-009 — OCR confidence semantics and low-evidence HITL gate',
      url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/docs/adr/009-ocr-confidence-hitl.md',
    },
  },
  {
    title: 'Reliability and recovery',
    summary:
      'Assume each step fails, then make the failure visible, bounded, and recoverable.',
    detail:
      'External calls have timeouts and a hard retry cap with backoff. Writes are idempotent on a business key, so a redelivery cannot duplicate a record. Each stage declares its failure mode and the state an item returns to, and a circuit breaker stops downstream work when upstream validation could not be completed.',
    evidence: {
      label: 'FinSight ADR-009 — seven-stage validation harness and circuit breaker',
      url: 'https://github.com/Aparnap2/Finsight/blob/main/docs/adr/ADR-009-validation-harness.md',
    },
  },
  {
    title: 'Observability and audit',
    summary: 'If it is not recorded, it did not happen.',
    detail:
      'Every transition, rule evaluation, approval, and integration outcome is written to an audit record carrying the actor, the version acted on, and the identifiers needed to reconstruct the decision. Audit writes are ordered before the AI-facing step they describe, so a missing audit entry blocks promotion instead of being backfilled later.',
    evidence: {
      label: 'FinSight ADR-015 — trust boundary and audit-before-AI ordering',
      url: 'https://github.com/Aparnap2/Finsight/blob/main/docs/adr/ADR-015-ai-trust-boundary.md',
    },
  },
  {
    title: 'Security and access control',
    summary:
      'Least privilege at the boundary, and a mutation boundary the agent cannot cross.',
    detail:
      'Secrets stay out of the repository and are scanned for in CI, and credentials are scoped to the calls the workflow actually makes. Agents run with a tool allowlist and no authority to approve, deny, pay, or delete. Enforcement lives in code and configuration, not in prompt text that a future edit can weaken.',
    evidence: {
      label: 'ClaimOps ADR-008 — agent authoritative mutation boundary',
      url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/docs/adr/008-agent-mutation-boundary.md',
    },
  },
];

export const lanes = {
  ai: [
    'Interpret unstructured input: documents, email, and free text',
    'Classify document and exception types against a taxonomy',
    'Extract candidate fields and cite the region they came from',
    'Retrieve and compare evidence across sources',
    'Draft an explanation or a proposal for a human to review',
  ],
  control: [
    'Validate schemas, types, and required fields',
    'Compute all arithmetic in exact decimal or integer money types',
    'Apply business rules and policy checks',
    'Enforce permissions on tools, data, and mutations',
    'Require and record human approval for irreversible actions',
    'Execute integrations with idempotency and bounded retries',
    'Write the audit record before the action is promoted',
  ],
};
