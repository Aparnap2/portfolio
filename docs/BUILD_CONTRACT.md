# Build contract (frozen for delegated work)

## Non-negotiables
- Do not fabricate metrics, customers, logos, testimonials, deployments, certifications, or project functionality.
- Keep maturity vocabulary: `Implemented`, `Tested`, `In qualification`, `In progress`, `Blocked`, `Illustrative`.
- Five featured projects: AgencyOps, LedgerOps, ITSM, FinSight, ProcureAI. Secondary: ClaimOps, FlowBench. FS-231 figures remain omitted.
- LinkedIn: `https://www.linkedin.com/in/aparna-pradhan-06b882215/`
- GitHub: `https://github.com/Aparnap2`
- Site URL: `https://aparnapradhanportfolio.netlify.app`
- No runtime fetch/LLM calls. Content ingestion stays build-time.
- No `output: 'export'`.

## File ownership (avoid conflicts)
- Foundation: `src/app/layout.js`, `src/app/fonts.js`, `src/app/sitemap.js`, `src/app/robots.js`, `src/app/manifest.js`, `public/*`, `next.config.js`, `netlify.toml`, `tsconfig.json`.
- Data: `src/data/*`, `src/lib/content.js`, `content/*` (only if additive).
- Homepage: `src/app/page.jsx`, `src/app/component/layout/*`, `src/app/component/sections/*`, `src/app/component/footer.jsx`.
- Work/case studies: `src/app/component/workflow/*`, `src/app/component/work/*`, `src/app/work/*`.
- Flagships/demos: `src/app/component/Flagships.jsx`, `src/app/component/storybook/*`.
- CSS: `src/app/globals.css` (single owner).
- Tests: `tests/*`, `playwright.config.*`, `package.json` scripts.

## Routes / IDs
- `/` sections: `#work`, `#capabilities`, `#engineering`, `#lab`, `#about`, `#contact`.
- Project cards: `#flagship-finsight`, `#flagship-claimops` (no duplicate `#work`).
- Case studies: `/work/<slug>` for every published project (`agencyops`, `ledgerops`, `itsm`, `finsight`, `procureai`, `claimops`, `flowbench`).

## Class contract for new UI (CSS owner implements these)
Layout: `.site-header`, `.site-nav`, `.site-nav-links`, `.site-nav-cta`, `.site-nav-toggle`, `.site-mobile-menu`, `.site-mobile-link`, `.skip-link`
Shell: `.page-shell`, `.section-shell`, `.section-head`, `.section-kicker`, `.section-heading`, `.section-lede`, `.surface`, `.surface-raised`, `.hairline`
Hero: `.hero-product`, `.hero-copy`, `.hero-eyebrow`, `.hero-headline`, `.hero-lede`, `.hero-actions`, `.hero-proof`, `.hero-visual`, `.hero-flow`, `.hero-flow-node`, `.hero-flow-arrow`, `.hero-flow-output`, `.hero-metric`
Work: `.work-grid`, `.work-card`, `.work-card-head`, `.work-card-title`, `.work-card-problem`, `.work-card-meta`, `.work-card-tech`, `.work-card-actions`, `.work-preview`, `.work-preview-bar`, `.work-preview-stage`
Capabilities: `.capability-grid`, `.capability-card`, `.capability-icon`, `.capability-title`, `.capability-list`, `.capability-detail`, `.capability-label`
Workflow explorer: `.workflow-explorer`, `.workflow-tabs`, `.workflow-tab`, `.workflow-layout`, `.workflow-diagram`, `.workflow-node`, `.workflow-node.is-active`, `.workflow-connector`, `.workflow-detail`, `.workflow-detail-head`, `.workflow-meta-grid`, `.workflow-meta-label`, `.workflow-failure`
Engineering: `.engineering-grid`, `.principle-card`, `.principle-icon`, `.principle-title`, `.principle-body`, `.arch-map`, `.arch-lane`, `.arch-lane-label`, `.arch-node`, `.arch-node-ai`, `.arch-node-control`, `.arch-flow`
Lab: `.lab-grid`, `.lab-card`, `.lab-card-head`
Technology: `.tech-groups`, `.tech-group`, `.tech-group-title`, `.tech-chips`, `.tech-chip`
About: `.about-grid`, `.about-copy`, `.about-facts`, `.about-fact`, `.about-education`
Contact: `.contact-panel`, `.contact-heading`, `.contact-copy`, `.contact-actions`, `.contact-links`
Footer: `.site-footer`, `.site-footer-inner`, `.site-footer-links`
Case study: `.case-study`, `.case-study-hero`, `.case-study-kicker`, `.case-study-title`, `.case-study-lede`, `.case-study-meta`, `.case-study-body`, `.case-study-section`, `.case-study-grid`, `.case-study-aside`, `.case-study-flow`, `.case-study-flow-step`, `.evidence-list`, `.limit-list`, `.case-study-cta`
Shared: `.pill-btn`, `.demo-panel`, `.tech-details`, `.tech-body`, `.explorer`, `.explorer-map`, `.explorer-h`, `.explorer-v`, `.explorer-mirror`, `.sr-only`, `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-sm`, `.btn-lg`

## Data shapes
`workflows`: `{ slug, name, industry, summary, input, output, human, stages: [{ name, detail, system, failure, recovery }] }` × 6.
`capabilities`: `{ slug, title, summary, industries[], problem, input, automated, output, human }` × 5.
`caseStudies`: `{ slug, name, repo, tagline, problem, overview, before[], design[], execution[], failure[], human[], demonstrates[], notProven[], tech[], decisions[], limits[] }`.
`engineering`: `{ principles: [{ title, summary, detail }] × 6, lanes: { ai[], control[] } }`.

## QA gates
- `pnpm run build` clean.
- `pnpm run lint` no errors.
- No duplicate IDs; one `<main>`.
- FinSight/ClaimOps demo behavior preserved; the other five projects expose case-study data without invented walkthroughs.
- Workflow explorer all 6 × 7 reachable.
- 390px no horizontal overflow.
