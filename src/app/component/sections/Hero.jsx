import { Fragment } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { site } from '../../../data/site.mjs';

const CAPABILITY_STRIP = [
  'Agentic AI',
  'Enterprise RAG',
  'Workflow Automation',
  'AI Integration',
];

const FLOW = [
  {
    id: 'intake',
    step: '01 · Intake',
    title: 'Messy inputs',
    note: 'Scans, PDFs, email bodies, exports',
    checks: [],
  },
  {
    id: 'extract',
    step: '02 · Extract',
    title: 'Bounded extraction',
    note: 'Schema-constrained fields, source span per value',
    checks: [],
  },
  {
    id: 'validate',
    step: '03 · Validate',
    title: 'Deterministic validation',
    note: 'Types, exact arithmetic, business rules',
    checks: ['schema-bound', 'no model arithmetic'],
  },
  {
    id: 'approve',
    step: '04 · Approve',
    title: 'Human approval',
    note: 'Irreversible actions stay with a person',
    checks: ['approval required'],
  },
  {
    id: 'output',
    step: '05 · Output',
    title: 'Audited output',
    note: 'Record, source spans, and decision trail retained',
    checks: ['audit sealed'],
    isOutput: true,
  },
];

export default function Hero() {
  return (
    <section className="hero-product" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <div className="hero-status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>{site.availability.status}</span>
        </div>
        <p className="hero-eyebrow">AI Systems Engineering · B2B Operations</p>
        <h1 id="hero-heading" className="hero-headline">
          Make your business workflows intelligent. Not just automated.
        </h1>
        <p className="hero-lede">
          We engineer production-ready AI systems that connect your data, applications, and
          business processes to execute complex work with deterministic validation and human
          approval.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary btn-lg" href="#contact">
            Discuss an AI project
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
          <a className="btn btn-secondary btn-lg" href="#work">
            Explore engineering work
          </a>
        </div>
        <ul className="hero-proof">
          {CAPABILITY_STRIP.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="hero-visual" role="group" aria-label="Workflow transformation: messy inputs become audited output">
        <div className="hero-visual-bar">
          <span className="hero-visual-title">
            <span className="status-dot" aria-hidden="true" />
            Bounded AI Pipeline
          </span>
          <span className="hero-visual-tag">5-stage control flow</span>
        </div>
        <div className="hero-flow">
          {FLOW.map((item, index) => (
            <Fragment key={item.id}>
              {index > 0 ? (
                <span className="hero-flow-arrow" aria-hidden="true">
                  <ArrowRight size={16} strokeWidth={2} />
                </span>
              ) : null}
              <div
                className={item.isOutput ? 'hero-flow-output' : 'hero-flow-node'}
                data-stage={item.id}
              >
                <span>{item.step}</span>
                <strong>{item.title}</strong>
                <small>{item.note}</small>
                {item.checks.length > 0 ? (
                  <ul>
                    {item.checks.map((check) => (
                      <li key={check}>
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                        {check}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </Fragment>
          ))}
        </div>
        <div className="hero-metrics">
          <span className="hero-metric">schema-bound</span>
          <span className="hero-metric">approval required</span>
          <span className="hero-metric">audit sealed</span>
        </div>
      </div>
    </section>
  );
}
