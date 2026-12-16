# IMPLEMENTATION_PLAN.md

_Last updated: 2026-12-16 · Source of truth for this rebuild · Status: phases 1–6 complete_

## Goal
Rebuild the portfolio as a workflow-focused AI engineering studio while preserving the evidence pipeline, honest labels, and interactive demos. Dark editorial ink identity, premium product composition, server-rendered content with client islands.

## Locked decisions
- Positioning: independent AI engineering studio, ICP-agnostic, workflow problems across industries.
- Projects: **five featured** (AgencyOps, LedgerOps, ITSM, FinSight, ProcureAI) plus **two secondary** (ClaimOps, FlowBench); dedicated case-study pages.
- Workflow explorer: six cross-industry workflows × seven stages.
- Visual direction: evolve dark editorial ink into a premium product experience.
- Preserve: ConceptLab, OntologyTracer, FinSight/ClaimOps walkthroughs, evidence labels, build-time GitHub ingestion.
- SupportPilot's current product is **ProcureAI** (B2B internal procurement platform), not a support workspace.
- Contact: LinkedIn only until a verified inquiry email is supplied. No invented email.
- Remove unverified certifications and unsupported claims.
- No fabricated metrics, customers, testimonials, deployments, or functionality.

## Architecture contract
- `/` is a **server component** composed of static sections.
- Client islands only: `SiteHeader` (nav/scroll-spy), `Flagships` (tabs + explorers + walkthroughs), `ConceptLab`, `OntologyTracer`, `WorkflowExplorer`.
- `/work/[slug]` uses `generateStaticParams()` + `generateMetadata()` for all seven published project slugs.
- Content remains `content/projects/*.json` + `content/overlay.json`; merge in `src/lib/content.js`.
- All project claims keep maturity labels and explicit limits/non-claims.
- No runtime external API calls, no LLM calls, no analytics additions.

## Phase 1 — Foundation & P0 security/metadata
- [x] Re-enable Netlify secret scanning; remove `SECRETS_SCAN_ENABLED=false`.
- [x] `layout.js`: real `metadata` + `viewport` (OG, Twitter, canonical, icons, manifest), skip link, exactly one `<main id="main-content">`, remove inert `next/head` and full-screen Suspense loader.
- [x] Fix fonts: `--font-sans` / `--font-mono` reference next/font variables; drop unused Space Grotesk.
- [x] `public/`: icon.svg, apple-touch-icon.png, site.webmanifest, og-image.png (1200×630).
- [x] `sitemap.js`, `robots.js`, `manifest.js`.
- [x] Clean `next.config.js` dead webpack alias; keep security headers; no static export.
- [x] Fix `tsconfig.json` stale includes; remove redundant jsconfig if safe.
- [x] Keep `.env` untracked; verify no `.env` in Git history; document rotation requirement.

## Phase 2 — Data & content model
- [x] `src/data/site.js` (identity, nav, contact, socials).
- [x] `src/data/capabilities.js` (5 workflow capabilities with problem/input/automated/output/human).
- [x] `src/data/workflows.js` (6 workflows × 7 stages + components/failures/recovery).
- [x] `src/data/engineering.js` (6 principles + architecture lanes).
- [x] `src/data/technology.js` (grouped, evidence-backed tech).
- [x] `src/data/caseStudies.mjs` (seven case-study narratives, limits, decisions).
- [x] `src/lib/content.js` (server-safe merge of project JSON + overlay).

## Phase 3 — Homepage & sections
- [x] `page.jsx` server composition.
- [x] `SiteHeader` client island with Work/Capabilities/Engineering/About + Discuss a Project; accessible mobile menu.
- [x] Hero: "Complex workflows. Intelligent systems. Less manual work." + workflow transformation visual + CTA pair.
- [x] Selected Work: seven project cards on the homepage (five featured: AgencyOps, LedgerOps, ITSM, FinSight, ProcureAI; two secondary: ClaimOps, FlowBench) + walkthrough tabs for FinSight/ClaimOps + case-study links for all seven.
- [x] Capabilities: 5 workflow categories.
- [x] Engineering: 6 principles + AI/deterministic architecture visual.
- [x] Concept Lab: preserve demos, reposition.
- [x] Technology: grouped by function.
- [x] About: concise studio/engineer positioning + compact education (verified only).
- [x] Contact: workflow inquiry heading + LinkedIn CTA + GitHub.
- [x] Footer.

## Phase 4 — Workflow explorer & case studies
- [x] `WorkflowExplorer` client island: 6 workflow selectors, 7 stages, diagram, input/output, components, failure/recovery.
- [x] `/work/<slug>` for all seven projects with overview, problem, before/after, design, execution, failure handling, HITL, evidence, decisions, limits.
- [x] Cross-links from homepage cards and nav.

## Phase 5 — Design system
- [x] Rewrite `globals.css`: keep tokens + shared demo classes; remove dead legacy blocks; add premium product sections; responsive; reduced motion.
- [x] Preserve `.demo-panel`, `.pill-btn`, `.tech-details`, `.explorer*`, `.sr-only`, `.btn*`.
- [x] Verify 390px and 1440px.

## Phase 6 — Cleanup, tests, QA
- [x] Reference analysis, then delete dead components/deps.
- [x] Remove broken chatbot jest test/config; add Node data tests + Playwright acceptance tests for demos/explorer/case studies.
- [x] Lint, clean production build, browser QA.
- [x] Update README / report limitations.

## Acceptance criteria
- `pnpm run build` green from clean `.next`.
- `pnpm run lint` clean (no errors).
- No duplicate IDs, one main landmark, skip link works.
- FinSight 7-stage walkthrough: focus moves, gate blocks Next, approve/reject/reset all work.
- ClaimOps 6-stage: confidence 0.85 quarantine, validation failures, read-only actions, reset.
- Workflow explorer: all 6 workflows selectable, all 7 stages reachable, state resets cleanly.
- Case-study routes render for all seven slugs; metadata present; no fabricated claims.
- 390px no horizontal overflow; 1440px composition intact.
- LinkedIn canonical; no email invented.

## Known risks
- `prebuild` fetches GitHub; last-good fallback keeps build green offline.
- CSS specificity: remove inline styles when migrating to classes.
- Existing walkthroughs use inline styles; preserve behavior, adjust only a11y issues.
- `react/no-unescaped-entities` and money-format lint rules must stay green.

## Verification results (2026-12-16)
- `pnpm run build`: green from a clean `.next` (15/15 static pages; 7 case-study paths).
- `pnpm run lint`: 0 errors, 0 warnings.
- `pnpm test` (Node): 6/6 data-contract tests pass.
- `pnpm run test:e2e` (Playwright, desktop 1440px + mobile 390px): 8/8 pass (anchors, 6×7 explorer, 7 case-study routes, no horizontal overflow).
- Browser QA: screenshots inspected at 1440px and 390px.

## Remaining limitations
- Project case-study narratives are curated records; maturity labels are conservative where upstream artifacts were not re-verified in this session.
- SupportPilot repository currently ships the ProcureAI procurement product; no support-workspace claims are made.
- FlowBench is pre-alpha scaffolding with no benchmark results.
