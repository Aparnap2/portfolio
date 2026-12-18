import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { services } from '../../../data/blueprint.mjs';

export default function Services({ showPageLink = true }) {
  return (
    <section id="services" className="section-shell" aria-labelledby="services-heading">
      <div className="section-head">
        <p className="section-kicker">Services</p>
        <h2 id="services-heading" className="section-heading">
          Four core AI systems engineering lines
        </h2>
        <p className="section-lede">
          End-to-end engineering for B2B operations: from agentic orchestration and document
          intelligence to production integrations and ongoing reliability.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="blueprint-card" key={service.slug}>
            <span className="section-overline">Service {service.number}</span>
            <h3 className="blueprint-card-title">{service.title}</h3>
            <p className="blueprint-card-summary">{service.summary}</p>
            <ul className="service-list">
              {service.includes.map((point) => (
                <li key={point}>
                  <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {showPageLink ? (
        <div className="section-footer-link">
          <Link href="/services" className="btn btn-secondary btn-sm">
            View full service scope
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </section>
  );
}
