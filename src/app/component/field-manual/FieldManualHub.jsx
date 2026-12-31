'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { engineeringFaq, manualDomains, problemBreakdowns } from '../../../data/fieldManual.mjs';
import HonestLabel from '../storybook/HonestLabel';

export default function FieldManualHub() {
  const [domain, setDomain] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return problemBreakdowns.filter((item) => {
      if (domain !== 'all' && item.domain !== domain) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.problem.toLowerCase().includes(q) ||
        item.solution.toLowerCase().includes(q) ||
        item.series.toLowerCase().includes(q)
      );
    });
  }, [domain, query]);

  return (
    <div className="manual-hub">
      <div className="manual-controls">
        <div className="manual-search-wrap">
          <Search size={15} strokeWidth={2} aria-hidden="true" />
          <input
            type="search"
            className="manual-search"
            placeholder="Search failures, OCR, queues, idempotency, costs…"
            aria-label="Search Field Manual"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="interactive-tabs manual-domain-tabs" role="tablist" aria-label="Filter by domain">
          {manualDomains.map((d) => {
            const isActive = domain === d.id;
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`interactive-tab${isActive ? ' is-active' : ''}`}
                onClick={() => setDomain(d.id)}
              >
                {d.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="manual-result-count">
        Showing {filtered.length} of {problemBreakdowns.length} engineering breakdowns
      </p>

      <div className="manual-grid">
        {filtered.map((item) => (
          <article className="manual-card" key={item.id}>
            <div className="manual-card-top">
              <span className="manual-series">{item.series}</span>
              <HonestLabel
                kind={item.maturity}
                note={
                  item.maturity === 'Implemented'
                    ? 'Pattern implemented in existing repositories.'
                    : 'Researched architectural pattern / field recommendation.'
                }
              />
            </div>

            <h3 className="manual-card-title">{item.title}</h3>
            <p className="manual-problem">{item.problem}</p>

            <details className="tech-details manual-details">
              <summary>Diagnosis, solution &amp; trade-offs</summary>
              <div className="tech-body manual-body">
                <div>
                  <span className="capability-label">Why the obvious approach fails</span>
                  <p>{item.obviousFailure}</p>
                </div>
                <div>
                  <span className="capability-label">Engineering solution</span>
                  <p>{item.solution}</p>
                </div>
                <div>
                  <span className="capability-label">Trade-offs</span>
                  <p>{item.tradeoffs}</p>
                </div>
                <div>
                  <span className="capability-label">When not to use</span>
                  <p>{item.whenNotToUse}</p>
                </div>
              </div>
            </details>
          </article>
        ))}
      </div>

      <section className="manual-faq" aria-labelledby="faq-heading">
        <div className="section-head">
          <p className="section-kicker">Engineering FAQ</p>
          <h2 id="faq-heading" className="section-heading">
            Direct answers to common architecture questions
          </h2>
        </div>

        <div className="manual-faq-list">
          {engineeringFaq.map((item) => (
            <details className="tech-details" key={item.q}>
              <summary>{item.q}</summary>
              <div className="tech-body">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
