import { ArrowUpRight, Braces, Lock, RotateCcw, ScrollText, ShieldCheck, UserCheck } from 'lucide-react';
import { contrastItems, responsibilityMatrix } from '../../../data/blueprint.mjs';
import { lanes, principles } from '../../../data/engineering.mjs';

const ICONS = [ShieldCheck, Braces, UserCheck, RotateCcw, ScrollText, Lock];

export default function Engineering() {
  return (
    <section id="engineering" className="section-shell" aria-labelledby="engineering-heading">
      <div className="section-head">
        <p className="section-kicker">Engineering philosophy</p>
        <h2 id="engineering-heading" className="section-heading">
          AI where intelligence is needed. Code where correctness matters.
        </h2>
        <p className="section-lede">
          Production engineering begins where the happy path ends. Humans keep judgment, policy, and
          accountability.
        </p>
      </div>

      <div className="contrast-board" aria-label="Happy path versus real-world engineering">
        <div className="contrast-col contrast-happy">
          <p className="contrast-label">The happy path (demos)</p>
          <ul>
            {contrastItems.map((item) => (
              <li key={item.label}>
                <strong>{item.label}</strong>
                <span>{item.happy}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="contrast-col contrast-real">
          <p className="contrast-label">The real world (production engineering)</p>
          <ul>
            {contrastItems.map((item) => (
              <li key={item.label}>
                <strong>{item.label}</strong>
                <span>{item.real}</span>
              </li>
            ))}
          </ul>
        </div>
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

      <details className="tech-details engineering-details">
        <summary>Responsibility matrix &amp; 6 reliability principles</summary>
        <div className="tech-body">
          <div className="matrix-grid">
            {responsibilityMatrix.map((row) => (
              <div className="matrix-row" key={row.tool}>
                <span className="matrix-tool">{row.tool}</span>
                <span className="matrix-role">{row.role}</span>
              </div>
            ))}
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
                    <p>{principle.detail}</p>
                    {principle.evidence ? (
                      <a href={principle.evidence.url} target="_blank" rel="noopener noreferrer">
                        {principle.evidence.label}
                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </details>
    </section>
  );
}
