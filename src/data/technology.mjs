// Technology, grouped by the function it serves rather than by popularity.
//
// Only technologies that appear in the project repositories, in their ADRs,
// or in this site's own build are listed. Notes state scope and limits where
// they matter. No certification, managed-cloud qualification, or vendor
// partnership is implied by inclusion.

export const technologyGroups = [
  {
    slug: 'ai-orchestration',
    title: 'AI orchestration',
    summary:
      'Models used for interpretation and language, with their output treated as untrusted input.',
    items: [
      {
        name: 'LLM APIs',
        note: 'Extraction, classification, and language rendering. Figures always arrive from deterministic code, never from the model.',
        evidence: {
          label: 'FinSight ADR-007',
          url: 'https://github.com/Aparnap2/Finsight/blob/main/docs/adr/ADR-007-no-llm-calculations.md',
        },
      },
      {
        name: 'Schema-constrained outputs',
        note: 'Model responses are validated against a schema before use; unvalidated text never reaches a system of record.',
        evidence: {
          label: 'FinSight decision log',
          url: 'https://github.com/Aparnap2/Finsight/blob/main/docs/decisions.md',
        },
      },
      {
        name: 'Agentic workflows',
        note: 'Bounded tool loops with read-only evidence access and an explicit denied-tool inventory.',
        evidence: {
          label: 'ClaimOps ADR-008',
          url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/docs/adr/008-agent-mutation-boundary.md',
        },
      },
      {
        name: 'RAG patterns',
        note: 'Retrieval treated as an optional evidence source. FinSight ships with RAG disabled by default as a stated policy, not an oversight.',
        evidence: {
          label: 'FinSight ADR-015',
          url: 'https://github.com/Aparnap2/Finsight/blob/main/docs/adr/ADR-015-ai-trust-boundary.md',
        },
      },
      {
        name: 'Python',
        note: 'Deterministic engines, validation harnesses, and evaluation tooling. In ClaimOps, Python is kept to specs and harnesses.',
      },
    ],
  },
  {
    slug: 'backend-application',
    title: 'Backend & application',
    summary:
      'Typed services with an explicit mutation boundary and adapters at every external edge.',
    items: [
      {
        name: 'Go',
        note: 'ClaimOps authoritative edge backend; cross-language behaviour is pinned by golden fixtures.',
        evidence: {
          label: 'ClaimOps ADR-001',
          url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/docs/adr/001-go-first-edge.md',
        },
      },
      {
        name: 'Python services',
        note: 'Validation, rule evaluation, and orchestration around the deterministic core.',
      },
      {
        name: 'REST APIs and webhooks',
        note: 'Request/response integration and event intake, with idempotency keyed to business identifiers.',
      },
      {
        name: 'Ports and adapters',
        note: 'External systems sit behind interfaces so tests can substitute doubles and behaviour against real systems stays isolated to the boundary.',
        evidence: {
          label: 'ClaimOps ADR-004',
          url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/docs/adr/004-external-evidence-boundary.md',
        },
      },
      {
        name: 'Next.js, React, TypeScript',
        note: 'This site: server components with small client islands for interactive demos. No runtime data fetching and no client-side model calls.',
      },
    ],
  },
  {
    slug: 'data-infrastructure',
    title: 'Data & infrastructure',
    summary:
      'Exact money types, validated boundaries, and containers for repeatable test environments.',
    items: [
      {
        name: 'Decimal arithmetic',
        note: 'FinSight computes financial figures with Decimal throughout; no float arithmetic in finance paths.',
        evidence: {
          label: 'FinSight ADR-007',
          url: 'https://github.com/Aparnap2/Finsight/blob/main/docs/adr/ADR-007-no-llm-calculations.md',
        },
      },
      {
        name: 'Integer paise (int64)',
        note: 'ClaimOps carries money across its boundary as int64 paise so rounding never depends on a float.',
        evidence: {
          label: 'ClaimOps ADR-004',
          url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/docs/adr/004-external-evidence-boundary.md',
        },
      },
      {
        name: 'Pydantic',
        note: 'Schema validation for model output and configuration at the FinSight boundary.',
      },
      {
        name: 'PostgreSQL',
        note: 'ClaimOps persistence with row-level security, exercised at emulator and CI scope. Managed-cloud qualification is Blocked.',
      },
      {
        name: 'Docker',
        note: 'Local services and CI test environments, including HTTP doubles for external systems.',
      },
    ],
  },
  {
    slug: 'integrations',
    title: 'Integrations & delivery',
    summary:
      'Build-time verification, cross-language tests, and CI gates that fail closed.',
    items: [
      {
        name: 'GitHub Actions',
        note: 'Lint, type checking, unit and contract tests, secret scanning, and infrastructure validation on both projects.',
        evidence: {
          label: 'FinSight CI',
          url: 'https://github.com/Aparnap2/Finsight/blob/main/.github/workflows/ci.yml',
        },
      },
      {
        name: 'pytest',
        note: 'Unit and contract suites in Python, including boundary validation against recorded doubles.',
      },
      {
        name: 'go test',
        note: 'ClaimOps test suite, including a scoped race run and build-tag isolation in CI.',
        evidence: {
          label: 'ClaimOps CI',
          url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/.github/workflows/ci.yml',
        },
      },
      {
        name: 'Terraform validate',
        note: 'ClaimOps CI validates infrastructure configuration. No apply is performed from CI.',
        evidence: {
          label: 'ClaimOps CI',
          url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/.github/workflows/ci.yml',
        },
      },
      {
        name: 'Mockoon',
        note: 'HTTP doubles for external claims systems in tests, so integration behaviour is exercised without live third parties.',
        evidence: {
          label: 'ClaimOps ADR-004',
          url: 'https://github.com/Aparnap2/Claim_Ops/blob/main/docs/adr/004-external-evidence-boundary.md',
        },
      },
    ],
  },
];

export const technology = technologyGroups;
