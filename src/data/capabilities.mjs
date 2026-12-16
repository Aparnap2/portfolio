// Five capability categories.
//
// `industries` lists where the capability applies. It is not a client list:
// no company, sector engagement, or delivered outcome is claimed anywhere in
// this file. `evidence` points only at published ADRs from the FinSight and
// ClaimOps repositories.

export const capabilities = [
  {
    slug: 'document-intelligence',
    title: 'Document intelligence',
    summary:
      'Turn scans, PDFs, and email attachments into structured records, with the source of every field kept attached.',
    industries: [
      'Insurance',
      'Legal & contracts',
      'Finance & FP&A',
      'Procurement',
      'Healthcare administration',
      'Professional services',
    ],
    problem:
      'The meaning of a business document lives in its layout: a total inside a table, an exclusion in a footnote, a signature on page nine. Text extraction alone loses the structure that makes the document readable to a reviewer.',
    input:
      'Mixed formats: scanned PDFs, digital PDFs, phone photos, and email bodies with attachments, often several per case and often duplicated.',
    automated:
      'Format detection, page assembly, OCR for scanned pages, field extraction with a source span per field, and classification into document types.',
    output:
      'One structured record per document, plus the page and region each field was read from.',
    human:
      'Pages below the OCR confidence threshold, and fields with no source span, go to a reviewer who corrects or rejects them before any downstream step runs.',
    evidence: [
      {
        label: 'ClaimOps ADR-009 — OCR confidence semantics and low-evidence HITL gate',
        url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/docs/adr/009-ocr-confidence-hitl.md',
      },
    ],
  },
  {
    slug: 'data-extraction-reconciliation',
    title: 'Data extraction & reconciliation',
    summary:
      'Match records across systems, show the arithmetic, and route only the real exceptions to a person.',
    industries: [
      'Finance & FP&A',
      'Insurance',
      'Procurement',
      'Logistics & supply chain',
      'SaaS & technology',
      'Professional services',
    ],
    problem:
      'Two systems describe the same transaction differently, and the difference only becomes visible when someone lines the rows up by hand. When a model is asked to do that arithmetic, the explanation stops being trustworthy.',
    input:
      'Statements, ledgers, invoice lines, claim lines, and exports from systems that do not share an identifier.',
    automated:
      'Field extraction, normalization, key matching, arithmetic checks in exact decimal types, and a ranked exception list.',
    output:
      'Matched records, a variance report with the computed figures and their derivation, and an exception queue ordered by materiality.',
    human:
      'The owner of the numbers reviews unresolved variances and approves the explanation that leaves the building.',
    evidence: [
      {
        label: 'FinSight ADR-007 — deterministic code owns all math',
        url: 'https://github.com/Aparnap2/Finsight/blob/main/docs/adr/ADR-007-no-llm-calculations.md',
      },
    ],
  },
  {
    slug: 'operational-workflow-automation',
    title: 'Operational workflow automation',
    summary:
      'Replace the shared inbox and the runbook with explicit states, retries that stop, and an owner per state.',
    industries: [
      'Financial services',
      'Insurance',
      'Logistics & supply chain',
      'Professional services',
      'Retail & e-commerce',
      'Public sector administration',
    ],
    problem:
      'A process works, but it lives in a runbook, a shared inbox, and one person’s memory of what to do when the normal path breaks. Nobody can say how many items are stuck, or where.',
    input:
      'Queues, inboxes, forms, and scheduled jobs that currently depend on a person watching them.',
    automated:
      'Intake, deduplication, routing, bounded retries, state transitions, timeouts, and notifications to the current owner.',
    output:
      'A workflow with explicit states, a named owner per state, and a transition record for every item.',
    human:
      'Approvals, exceptions, and any irreversible action stay with a person; the system may escalate but never decides on its own.',
    evidence: [],
  },
  {
    slug: 'agentic-systems',
    title: 'Agentic systems',
    summary:
      'Give a model bounded tools, read-only evidence access, and a proposal format a human can audit.',
    industries: [
      'Insurance',
      'Financial services',
      'Legal & contracts',
      'Customer operations',
      'Healthcare administration',
      'Software delivery',
    ],
    problem:
      'A task needs judgement across several sources, but handing a model write access to the systems of record is not an acceptable trade for the time it would save.',
    input:
      'A case file or a question, plus the set of sources that are allowed to answer it.',
    automated:
      'Bounded tool use: retrieval, comparison across sources, summarisation, and a proposed next step with the evidence that supports it.',
    output:
      'An evidence summary and a proposal, each traceable to the sources that produced it, with the tools that were refused recorded.',
    human:
      'The person makes the decision and performs the mutation. The agent’s tool inventory excludes approve, deny, pay, and delete by design.',
    evidence: [
      {
        label: 'ClaimOps ADR-008 — agent authoritative mutation boundary',
        url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/docs/adr/008-agent-mutation-boundary.md',
      },
    ],
  },
  {
    slug: 'business-systems-integration',
    title: 'Business systems integration',
    summary:
      'Connect the workflow to the systems that already own the data, without letting a retry write twice.',
    industries: [
      'Financial services',
      'Insurance',
      'Manufacturing & distribution',
      'Professional services',
      'Retail & e-commerce',
      'Logistics & supply chain',
    ],
    problem:
      'A workflow is only useful if it can read from and write to the systems that already own the data. Those systems have uneven contracts, partial failures, and their own ideas about idempotency.',
    input:
      'REST APIs, webhooks, scheduled file drops, and databases with inconsistent schemas.',
    automated:
      'Adapters at the boundary, idempotent writes keyed to business identifiers, retry with backoff and a hard attempt cap, schema checks, and mapping into the target model.',
    output:
      'Records created or updated in the system of record, with the request, response, and correlation identifier retained.',
    human:
      'Integration owners approve credentials, scopes, and any write that changes financial or externally visible state.',
    evidence: [
      {
        label: 'ClaimOps ADR-004 — external claims-system integration and evidence boundary',
        url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/docs/adr/004-external-evidence-boundary.md',
      },
    ],
  },
];
