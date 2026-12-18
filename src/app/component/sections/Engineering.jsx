import { ArrowUpRight, Braces, Lock, RotateCcw, ScrollText, ShieldCheck, UserCheck } from 'lucide-react';
import { lanes, principles } from '../../../data/engineering.mjs';

const ICONS = [ShieldCheck, Braces, UserCheck, RotateCcw, ScrollText, Lock];

export default function Engineering() {
  return (
    <section id="engineering" className="section-shell" aria-labelledby="engineering-heading">
      <div className="section-head">
        <p className="section-kicker">Engineering</p>
        <h2 id="engineering-heading" className="section-heading">
          How dependable AI systems are built
        </h2>
        <p className="section-lede">
          Six principles decide whether a model can be trusted with operational work. Together they
          produce a two-lane architecture: a model that interprets and proposes, and code that
          validates, authorizes, executes, and records.
        </p>
      </div>

      <div className="engineering-grid">
        {principles.map((principle, index) => {
          const Icon = ICONS[index] ?? ShieldCheck;
          return (
            <article className="principle-card" key={principle.title}>
              <div className="principle-icon">
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="principle-title">{principle.title}</h3>
              <div className="principle-body">
                <p>
                  <strong>{principle.summary}</strong>
                </p>
                <details className="tech-details principle-details">
                  <summary>Implementation &amp; evidence</summary>
                  <div className="tech-body">
                    <p>{principle.detail}</p>
                    {principle.evidence ? (
                      <a href={principle.evidence.url} target="_blank" rel="noopener noreferrer">
                        {principle.evidence.label}
                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </details>
              </div>
            </article>
          );
        })}
      </div>

      <div className="arch-map">
        <div className="arch-lane">
          <p className="arch-lane-label">AI reasoning — interprets, extracts, proposes</p>
          <ul>
            {lanes.ai.map((item) => (
              <li className="arch-node arch-node-ai" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="arch-flow">verified assertions only</p>

        <div className="arch-lane">
          <p className="arch-lane-label">Deterministic control — validates, authorizes, executes, audits</p>
          <ul>
            {lanes.control.map((item) => (
              <li className="arch-node arch-node-control" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
