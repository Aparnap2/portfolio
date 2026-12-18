'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { services } from '../../../data/blueprint.mjs';

export default function Services({ showPageLink = true }) {
  const [activeSlug, setActiveSlug] = useState(services[0].slug);
  const active = services.find((item) => item.slug === activeSlug) ?? services[0];

  return (
    <section id="services" className="section-shell" aria-labelledby="services-heading">
      <div className="section-head">
        <p className="section-kicker">Services</p>
        <h2 id="services-heading" className="section-heading">
          Four core AI systems engineering lines
        </h2>
        <p className="section-lede">
          Select a service line to inspect what is engineered, integrated, and operated.
        </p>
      </div>

      <div className="interactive-explorer">
        <div className="interactive-tabs" role="tablist" aria-label="Service lines">
          {services.map((service) => {
            const isActive = service.slug === active.slug;
            return (
              <button
                key={service.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`interactive-tab${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveSlug(service.slug)}
              >
                {service.number}. {service.title}
              </button>
            );
          })}
        </div>

        <article className="blueprint-card" role="tabpanel">
          <span className="section-overline">Service {active.number}</span>
          <h3 className="blueprint-card-title">{active.title}</h3>
          <p className="blueprint-card-summary">{active.summary}</p>
          <ul className="service-list">
            {active.includes.map((point) => (
              <li key={point}>
                <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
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
