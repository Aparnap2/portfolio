import { ArrowUpRight, Bot, FileText, Network, Scale, Workflow } from 'lucide-react';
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
  return (
    <section id="capabilities" className="section-shell" aria-labelledby="capabilities-heading">
      <div className="section-head">
        <p className="section-kicker">Capabilities</p>
        <h2 id="capabilities-heading" className="section-heading">
          Reusable workflow engineering, not industry lock-in
        </h2>
        <p className="section-lede">
          The same shape recurs across industries: intake, extraction, deterministic validation,
          business rules, human approval, and a final integration. The industries listed on each card
          describe where the pattern applies — they are not a client list.
        </p>
      </div>

      <div className="capability-grid">
        {capabilities.map((capability) => {
          const Icon = ICONS[capability.slug] ?? Workflow;
          return (
            <article className="capability-card" key={capability.slug}>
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
            </article>
          );
        })}
      </div>
    </section>
  );
}
