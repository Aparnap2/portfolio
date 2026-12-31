'use client';

import { useState } from 'react';
import { ArrowUpRight, Bot, FileText, Network, Scale, Workflow } from 'lucide-react';
import { routingStrategies } from '../../../data/blueprint.mjs';
import { capabilities } from '../../../data/capabilities.mjs';

const ICONS = {
  'document-intelligence': FileText,
  'data-extraction-reconciliation': Scale,
  'operational-workflow-automation': Workflow,
  'agentic-systems': Bot,
  'business-systems-integration': Network,
};

const DETAIL_ROWS = [
  ['Business problem', 'problem'],
  ['Typical input', 'input'],
  ['What gets automated', 'automated'],
  ['Output & destination', 'output'],
  ['Human intervention', 'human'],
];

export default function Capabilities() {
  const [activeSlug, setActiveSlug] = useState(capabilities[0].slug);
  const capability = capabilities.find((item) => item.slug === activeSlug) ?? capabilities[0];
  const Icon = ICONS[capability.slug] ?? Workflow;

  return (
    <section id="capabilities" className="section-shell" aria-labelledby="capabilities-heading">
      <div className="section-head">
        <p className="section-kicker">Capabilities</p>
        <h2 id="capabilities-heading" className="section-heading">
          Reusable workflow engineering, not industry lock-in
        </h2>
        <p className="section-lede">
          Select a workflow pattern to inspect where it applies, what gets automated, and where
          humans stay in control.
        </p>
      </div>

      <div className="interactive-explorer">
        <div className="interactive-tabs" role="tablist" aria-label="Capability patterns">
          {capabilities.map((item) => {
            const isActive = item.slug === capability.slug;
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

        <article className="capability-card" role="tabpanel">
          <div className="capability-icon">
            <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <h3 className="capability-title">{capability.title}</h3>
          <p>{capability.summary}</p>

          <ul className="capability-list">
            {capability.industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>

          <details className="tech-details">
            <summary>Workflow breakdown &amp; evidence</summary>
            <div className="tech-body">
              <dl className="capability-detail">
                {DETAIL_ROWS.map(([label, field]) => (
                  <div key={field}>
                    <dt className="capability-label">{label}</dt>
                    <dd>{capability[field]}</dd>
                  </div>
                ))}
              </dl>

              {capability.evidence.length > 0 ? (
                <ul className="capability-list">
                  {capability.evidence.map((item) => (
                    <li key={item.url}>
                      <a href={item.url} target="_blank" rel="noopener noreferrer">
                        {item.label}
                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </details>
        </article>
      </div>

      <details className="tech-details routing-details">
        <summary>Document condition → processing strategy (model routing)</summary>
        <div className="tech-body">
          <div className="matrix-grid">
            {routingStrategies.map((row) => (
              <div className="matrix-row" key={row.condition}>
                <span className="matrix-tool">{row.condition}</span>
                <span className="matrix-role">{row.strategy}</span>
              </div>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}
