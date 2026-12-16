// Case-study renderer for the seven published projects.
//
// Server component by design: no client boundary, no state, no effects. The
// route resolves the merged project record (`getProject`) and the narrative
// (`getCaseStudy`) and passes both in; this file only arranges what the data
// already says. Every claim therefore carries the maturity label and the limits
// that were authored with it — nothing here summarises, rounds, or invents.

import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const SITE_PATH_HOME = '/#work';
const SITE_PATH_CONTACT = '/#contact';

// Ordered so the strongest maturity label reads first when the chips are built
// from decisions and evidence. Any label outside this list keeps its insertion
// position after the known ones.
const MATURITY_RANK = new Map([
  ['Implemented', 0],
  ['Tested', 1],
  ['In qualification', 2],
  ['In progress', 3],
  ['Blocked', 4],
  ['Illustrative', 5],
]);

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function rankOf(label) {
  const rank = MATURITY_RANK.get(label);
  return typeof rank === 'number' ? rank : MATURITY_RANK.size;
}

function collectMaturityLabels(decisions, evidence) {
  const labels = new Set();

  for (const decision of decisions) {
    if (decision && decision.maturity) labels.add(decision.maturity);
  }

  for (const item of evidence) {
    if (item && item.maturity) labels.add(item.maturity);
  }

  return Array.from(labels).sort((left, right) => rankOf(left) - rankOf(right));
}

function mediaSection(heading, items) {
  if (items.length === 0) return null;

  return (
    <section className="case-study-section">
      <h2>{heading}</h2>
      <div className="case-media-grid">
        {items.map((item) => (
          <figure className="case-figure" key={item.src}>
            <Image
              className="case-figure-image"
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(max-width: 900px) 100vw, 640px"
            />
            {item.caption ? <figcaption>{item.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
    </section>
  );
}

function listSection(heading, items, ordered = false) {
  if (items.length === 0) return null;

  const ListTag = ordered ? 'ol' : 'ul';
  const list = items.map((item) => <li key={item}>{item}</li>);

  return (
    <section className="case-study-section">
      <h2>{heading}</h2>
      <ListTag>{list}</ListTag>
    </section>
  );
}

export function CaseStudy({ project, study }) {
  if (!project || !study) return null;

  const decisions = asArray(project.decisions);
  const evidence = asArray(project.evidence);
  const limitations = asArray(project.limitations);
  const citedIds = asArray(study.decisions);
  const citedDecisions = citedIds.length > 0
    ? decisions.filter((decision) => citedIds.includes(decision.id))
    : decisions;
  const maturityLabels = collectMaturityLabels(decisions, evidence);

  // The flow is a reading aid for the design list: at most seven steps, in the
  // order the narrative authored them, with no step that is not in the data.
  const flowSteps = asArray(study.design).slice(0, 7);

  const lede = project.tagline || study.tagline || study.problem;
  const repo = project.repo || study.repo;

  return (
    <article className="case-study">
      <header className="case-study-hero">
        <p className="case-study-kicker">Case study</p>
        <h1 className="case-study-title">{project.name}</h1>
        {lede ? <p className="case-study-lede">{lede}</p> : null}

        <ul className="case-study-meta">
          {maturityLabels.length > 0 ? (
            <li>
              <strong>Maturity</strong> <span>{maturityLabels.join(' / ')}</span>
            </li>
          ) : null}
          {project.sourceRef ? (
            <li>
              <strong>Source</strong>{' '}
              <span>
                {project.sourceRef}
                {project.syncedAt ? ` · synced ${project.syncedAt}` : ''}
              </span>
            </li>
          ) : null}
          {project.verifiedBy ? (
            <li>
              <strong>Verified by</strong> <span>{project.verifiedBy}</span>
            </li>
          ) : null}
          {repo ? (
            <li>
              <strong>Repository</strong>{' '}
              <a href={repo} target="_blank" rel="noopener noreferrer">
                View repository
              </a>
            </li>
          ) : null}
        </ul>

        <div className="case-study-actions">
          {repo ? (
            <a
              className="btn btn-primary"
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the repository
            </a>
          ) : null}
          <Link className="btn btn-secondary" href={SITE_PATH_HOME}>
            Back to selected work
          </Link>
        </div>
      </header>

      <div className="case-study-body">
        {study.overview ? (
          <section className="case-study-section">
            <h2>Overview</h2>
            <p>{study.overview}</p>
          </section>
        ) : null}

        {study.problem ? (
          <section className="case-study-section">
            <h2>The problem</h2>
            <p>{study.problem}</p>
          </section>
        ) : null}

        {mediaSection('Architecture diagrams', asArray(study.figures))}
        {mediaSection('Screens', asArray(study.screens))}

        {listSection('Workflow gap addressed', asArray(study.before))}

        {asArray(study.design).length > 0 ? (
          <section className="case-study-section">
            <h2>System design</h2>
            <ul>
              {asArray(study.design).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            {flowSteps.length > 0 ? (
              <div className="case-study-flow">
                {flowSteps.map((step, index) => (
                  <Fragment key={step}>
                    {index > 0 ? (
                      <span className="case-study-flow-arrow" aria-hidden="true">
                        →
                      </span>
                    ) : null}
                    <span className="case-study-flow-step">{step}</span>
                  </Fragment>
                ))}
              </div>
            ) : null}
          </section>
        ) : null}

        {listSection('Execution flow', asArray(study.execution), true)}
        {listSection('Failure handling', asArray(study.failure))}
        {listSection('Human-in-the-loop', asArray(study.human))}

        {asArray(study.demonstrates).length > 0 || asArray(study.notProven).length > 0 ? (
          <div className="case-study-grid">
            {asArray(study.demonstrates).length > 0 ? (
              <section className="case-study-section">
                <h2>What this demonstrates</h2>
                <ul>
                  {asArray(study.demonstrates).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {asArray(study.notProven).length > 0 ? (
              <section className="case-study-section">
                <h2>What it does not prove</h2>
                <ul>
                  {asArray(study.notProven).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        ) : null}

        {citedDecisions.length > 0 ? (
          <section className="case-study-section">
            <h2>Engineering decisions</h2>
            <ul>
              {citedDecisions.map((decision) => (
                <li key={decision.id}>
                  <h3>
                    {decision.sourceUrl ? (
                      <a
                        href={decision.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {decision.title}
                      </a>
                    ) : (
                      decision.title
                    )}
                  </h3>
                  {decision.summary ? <p>{decision.summary}</p> : null}
                  {decision.limits ? (
                    <p>
                      <strong>Limits:</strong> {decision.limits}
                    </p>
                  ) : null}
                  {decision.maturity || decision.status ? (
                    <p>
                      {decision.maturity ? (
                        <span>
                          <strong>Maturity:</strong> {decision.maturity}
                        </span>
                      ) : null}
                      {decision.maturity && decision.status ? ' · ' : null}
                      {decision.status ? (
                        <span>
                          <strong>Status:</strong> {decision.status}
                        </span>
                      ) : null}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {evidence.length > 0 || limitations.length > 0 ? (
          <section className="case-study-section">
            <h2>Evidence &amp; limits</h2>

            {evidence.length > 0 ? (
              <ul className="evidence-list">
                {evidence.map((item) => (
                  <li key={item.id}>
                    <p>
                      <strong>{item.id}</strong>
                      {item.maturity ? <span> · {item.maturity}</span> : null}
                    </p>
                    {item.scope ? <p>{item.scope}</p> : null}
                    {item.env ? <p>{item.env}</p> : null}
                    {item.limits ? <p>{item.limits}</p> : null}
                    {item.url ? (
                      <p>
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          View the source record
                        </a>
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}

            {limitations.length > 0 ? (
              <>
                <h3>Project limitations</h3>
                <ul className="limit-list">
                  {limitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}

            {project.historicalNote ? (
              <aside className="case-study-aside">
                <h3>Historical note</h3>
                <p>{project.historicalNote}</p>
              </aside>
            ) : null}
          </section>
        ) : null}

        {asArray(study.tech).length > 0 ? (
          <section className="case-study-section">
            <h2>Stack</h2>
            <ul className="tech-chips">
              {asArray(study.tech).map((tech) => (
                <li key={tech} className="tech-chip">
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      <footer className="case-study-cta">
        <h2>Discuss a similar workflow</h2>
        <p>
          If a process still depends on rekeying documents between systems, the useful first
          conversation is about where it breaks and who owns the exception.
        </p>
        <div className="case-study-actions">
          <Link className="btn btn-primary" href={SITE_PATH_CONTACT}>
            Discuss a similar workflow
          </Link>
          {repo ? (
            <a
              className="btn btn-secondary"
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the repository
            </a>
          ) : null}
        </div>
      </footer>
    </article>
  );
}

export default CaseStudy;
