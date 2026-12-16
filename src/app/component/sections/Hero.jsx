import { Fragment } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const CAPABILITY_STRIP = [
  'Document intelligence',
  'Reconciliation',
  'Workflow automation',
  'Agentic systems',
  'Systems integration',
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
        <p className="hero-eyebrow">Independent AI engineering studio</p>
        <h1 id="hero-heading" className="hero-headline">
          Complex workflows. Intelligent systems. Less manual work.
        </h1>
        <p className="hero-lede">
          I design and build AI-powered systems that process documents, connect fragmented tools,
          automate operational workflows, and handle exceptions — with deterministic controls and
          human approval built in.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary btn-lg" href="#contact">
            Discuss a Project
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
          <a className="btn btn-secondary btn-lg" href="#work">
            Explore Selected Work
          </a>
        </div>
        <ul className="hero-proof">
          {CAPABILITY_STRIP.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="hero-visual" role="group" aria-label="Workflow transformation: messy inputs become audited output">
        <div className="hero-flow">
          {FLOW.map((item, index) => (
            <Fragment key={item.id}>
              {index > 0 ? (
                <span className="hero-flow-arrow" aria-hidden="true">
                  <ArrowRight size={16} strokeWidth={2} />
                </span>
              ) : null}
              <div className={item.isOutput ? 'hero-flow-output' : 'hero-flow-node'}>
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
