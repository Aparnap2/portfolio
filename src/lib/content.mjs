// Server-safe content model: merges the ingested project records with the
// curated overlay, and joins them to the case-study narrative.
//
// - No client-only imports, no runtime fetching, no environment access.
// - Import from a server component or from `generateStaticParams`.
// - JSON is imported statically so the bundler can inline it at build time.
// - Missing overlay or project data degrades to empty arrays instead of
//   throwing, because the build must stay green when a sync is skipped.

import finsightSource from '../../content/projects/finsight.json';
import claimopsSource from '../../content/projects/claimops.json';
import agencyopsSource from '../../content/projects/agencyops.json';
import ledgeropsSource from '../../content/projects/ledgerops.json';
import itsmSource from '../../content/projects/itsm.json';
import procureaiSource from '../../content/projects/procureai.json';
import flowbenchSource from '../../content/projects/flowbench.json';
import overlaySource from '../../content/overlay.json';
import { caseStudies } from '../data/caseStudies.mjs';

export const PROJECT_SLUGS = ['agencyops', 'ledgerops', 'itsm', 'finsight', 'procureai', 'claimops', 'flowbench'];

const SOURCES = {
  finsight: finsightSource,
  claimops: claimopsSource,
  agencyops: agencyopsSource,
  ledgerops: ledgeropsSource,
  itsm: itsmSource,
  procureai: procureaiSource,
  flowbench: flowbenchSource,
};

function asObject(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function asString(value, fallback = '') {
  return typeof value === 'string' && value.length > 0 ? value : fallback;
}

// Decision summaries live in two places: the ingested JSON (built from the ADR
// text) and the curated overlay. The overlay wins where it has an entry, and
// the nested `overlay.<project>.decisions.decisions` key (the FinSight decision
// log) is treated like any other decision id rather than being traversed as a
// container.
function mergeDecisions(sourceDecisions, overlayEntry) {
  const overrides = asObject(asObject(overlayEntry).decisions);

  return asArray(sourceDecisions).map((decision) => {
    const override = asObject(overrides[decision.id]);

    return {
      ...decision,
      maturity: asString(override.maturity, decision.maturity),
      summary: asString(override.summary, decision.summary),
      limits: asString(override.limits, decision.limits),
    };
  });
}

const FEATURED_SLUGS = new Set(['finsight', 'agencyops', 'ledgerops', 'itsm', 'procureai']);

function mergeProject(slug) {
  const source = asObject(SOURCES[slug]);
  const editorial = asObject(overlaySource[slug]);

  const project = asString(source.project, asString(editorial.project, slug));
  if (!source.project && !editorial.project) return null;

  const study = caseStudies[slug] ?? null;
  return {
    slug,
    project,
    name: project,
    repo: asString(source.repo, asString(editorial.repo, '')),
    tagline: asString(editorial.tagline, asString(source.tagline, asString(study?.tagline, ''))),
    shortTitle: asString(editorial.shortTitle, asString(study?.name, project)),
    problem: asString(editorial.problem, asString(study?.problem, '')),
    sourceRef: asString(source.sourceRef, ''),
    syncedAt: asString(source.syncedAt, ''),
    verifiedBy: asString(source.verifiedBy, ''),
    decisions: mergeDecisions(source.decisions, editorial),
    evidence: asArray(source.evidence),
    contributions: asArray(editorial.contributions).length
      ? asArray(editorial.contributions)
      : (study ? asArray(study.design) : []),
    limitations: asArray(editorial.limitations).length
      ? asArray(editorial.limitations)
      : (study ? asArray(study.limits) : asArray(source.limitations)),
    historicalNote: asString(editorial.historicalNote, asString(source.historicalNote, '')),
    caseStudy: study,
    featured: FEATURED_SLUGS.has(slug),
  };
}

export const projects = PROJECT_SLUGS.map(mergeProject).filter((project) => project !== null);

export function getProject(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}

export function getCaseStudy(slug) {
  return caseStudies[slug] ?? null;
}

export const allCaseStudies = PROJECT_SLUGS.map((slug) => caseStudies[slug]).filter(
  (study) => study !== undefined && study !== null,
);
