# Aparna Pradhan — Portfolio

Independent AI engineering studio. I build workflow systems that turn unstructured inputs and fragmented business processes into controlled, auditable workflows.

## Featured projects

1. **DomainKit — AgencyOps Intelligence (v0.1 MVP)** — event-driven ingestion, deterministic operational KPIs, bounded read-only business analyst, feedback and evaluation export.
2. **LedgerOps** — multi-client document workflow orchestration for accounting firms: intake, OCR and parsing, evidence-backed extraction, deterministic validation, duplicate and exception handling, mandatory human approval, and an append-only audit trail.
3. **Event-Driven, Evidence-First Agentic Security Audit System** — durable event ingestion, deterministic detection and policy evaluation, bounded agentic investigation, and append-only human review.
4. **FinSight** — deterministic financial reconciliation, evidence-backed discrepancy investigation, typed resolution proposals, policy gates, human-approved controlled execution, and independent post-action verification.
5. **ProcureAI — B2B Internal Procurement Platform** — natural-language interaction with structured GenUI across purchase requests, manager approvals, budget tracking, and procurement support.

Secondary engineering archive:

- **ClaimOps AI** — governed health-insurance claims investigation.
- **FlowBench** — open-source benchmark (pre-alpha scaffolding; no benchmark results yet).

## Architecture

The site is static-first: server-rendered pages, with client islands only where interaction is required.

```mermaid
flowchart TD
  U[Upstream repository files] -->|Allowlisted paths only| S[sync-content at build time]
  S --> V[Validate structure and scan for secrets]
  V -->|Valid| M[Merge with curated overlay]
  V -->|Invalid| L[Keep last-good JSON]
  L --> M
  M --> P[Static project records]
  P --> R[Server-rendered pages and client islands]
```

The workflow pattern the projects share, shown as the FinSight resolution loop:

```mermaid
flowchart LR
  A[Detect and reconcile] --> B[Investigate and propose]
  B --> C{Policy and approval}
  C -->|Auto| D[Execute and verify]
  C -->|Human approves| D
  D -->|Not verified| B
  D --> E[Close situation]
```

Diagram sources live in `docs/diagrams/`.

## What the site demonstrates

- Five featured projects, each with a dedicated case study page.
- Two secondary projects in the archive.
- Reused workflow patterns: document intelligence, event-driven automation, deterministic decision systems, bounded agentic workflows, human approval and audit, enterprise integrations.
- Interactive workflow explorer (6 cross-industry workflows, 7 stages each).
- Preserved interactive demos for FinSight and ClaimOps, with honest labels and explicit limits.
- Static metadata: Open Graph, sitemap, robots, manifest.

## Tech Stack

- **Framework**: Next.js 14, React 18
- **Styling**: CSS custom properties, hand-written design system (legacy Tailwind tokens are still available)
- **Animations**: Framer Motion (only where used)
- **Icons**: Lucide React
- **Deployment**: Netlify

## Getting Started

1. Clone the repository.
2. Install dependencies: `pnpm install`.
3. Build: `pnpm run build` (runs the content sync first).
4. Start: `pnpm start`, then open the printed URL.

## Content ingestion

`scripts/sync-content.mjs` fetches only allowlisted repository paths at build time, validates them, and falls back to the last good copy on failure. The curated overlay and per-project case studies provide the published narrative.

## Meta assets

Canonical SVG sources live in `public/` (`icon.svg`, `apple-touch-icon.svg`, `og-image.svg`). The matching PNGs (`og-image.png` 1200×630, `apple-touch-icon.png` 180×180) are rendered from those sources with the already-installed `sharp` dependency.

## Social Links

- GitHub: https://github.com/Aparnap2
- LinkedIn: https://www.linkedin.com/in/aparnapradhan-06b882215/

No email is published; use LinkedIn for project inquiries until a verified address is provided.
