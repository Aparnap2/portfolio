import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { deliverables, processStages } from '../../../data/blueprint.mjs';

export default function Process({ showDeliverables = true, showPageLink = true }) {
  return (
    <section id="process" className="section-shell section-band" aria-labelledby="process-heading">
      <div className="section-head">
        <p className="section-kicker">Delivery process</p>
        <h2 id="process-heading" className="section-heading">
          From workflow discovery to production operations
        </h2>
        <p className="section-lede">
          A structured five-stage engineering lifecycle with clear system boundaries, validation
          gates, and a complete handover package — not a disposable prototype.
        </p>
      </div>

      <ol className="process-grid">
        {processStages.map((stage) => (
          <li className="process-card" key={stage.step}>
            <span className="section-overline">Stage {stage.step}</span>
            <h3 className="blueprint-card-title">{stage.title}</h3>
            <p>{stage.detail}</p>
          </li>
        ))}
      </ol>

      {showDeliverables ? (
        <div className="deliverables-block">
          <div className="section-head">
            <p className="section-kicker">AI Systems Delivery Package</p>
            <h3 className="deliverables-heading">Standard project deliverables</h3>
            <p className="section-lede">
              Every engagement ships as a documented, testable, maintainable system with full source
              code, evaluation suites, and operational runbooks.
            </p>
          </div>

          <div className="deliverables-grid">
            {deliverables.map((pkg) => (
              <article className="blueprint-card" key={pkg.code}>
                <span className="section-overline">Package {pkg.code}</span>
                <h4 className="blueprint-card-title">{pkg.title}</h4>
                <ul className="capability-list">
                  {pkg.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {showPageLink ? (
        <div className="section-footer-link">
          <Link href="/process" className="btn btn-secondary btn-sm">
            View delivery lifecycle &amp; deliverables
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </section>
  );
}
