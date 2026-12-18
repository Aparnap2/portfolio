'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { icpProfiles, solutions } from '../../../data/blueprint.mjs';

export default function Solutions({ showIcp = false, showPageLink = true }) {
  const [activeSlug, setActiveSlug] = useState(solutions[0].slug);
  const active = solutions.find((item) => item.slug === activeSlug) ?? solutions[0];

  return (
    <section id="solutions" className="section-shell" aria-labelledby="solutions-heading">
      <div className="section-head">
        <p className="section-kicker">Solutions</p>
        <h2 id="solutions-heading" className="section-heading">
          Business problems we engineer out of operations
        </h2>
        <p className="section-lede">
          Pick an operational bottleneck to see how bounded AI and deterministic controls solve it.
        </p>
      </div>

      <div className="interactive-explorer">
        <div className="interactive-tabs" role="tablist" aria-label="Operational problems">
          {solutions.map((item) => {
            const isActive = item.slug === active.slug;
            return (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`interactive-tab${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveSlug(item.slug)}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        <article className="blueprint-card" role="tabpanel">
          <h3 className="blueprint-card-title">{active.title}</h3>
          <dl className="capability-detail">
            <div>
              <dt className="capability-label">Operational problem</dt>
              <dd>{active.problem}</dd>
            </div>
            <div>
              <dt className="capability-label">Engineered outcome</dt>
              <dd>{active.outcome}</dd>
            </div>
          </dl>
        </article>
      </div>

      {showIcp ? (
        <details className="tech-details icp-block">
          <summary>Who this is built for (5 B2B buyer profiles)</summary>
          <div className="tech-body">
            <div className="icp-grid">
              {icpProfiles.map((row) => (
                <div className="icp-card" key={row.icp}>
                  <span className="section-overline">{row.buyer}</span>
                  <h4>{row.icp}</h4>
                  <p>{row.motivation}</p>
                </div>
              ))}
            </div>
          </div>
        </details>
      ) : null}

      {showPageLink ? (
        <div className="section-footer-link">
          <Link href="/solutions" className="btn btn-secondary btn-sm">
            Explore all B2B solutions &amp; ideal fit
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </section>
  );
}
