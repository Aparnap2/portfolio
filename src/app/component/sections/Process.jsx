'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { deliverables, pilotRoadmap, processStages } from '../../../data/blueprint.mjs';

export default function Process({ showDeliverables = true, showPageLink = true }) {
  const [activeStep, setActiveStep] = useState(processStages[0].step);
  const activeStage = processStages.find((s) => s.step === activeStep) ?? processStages[0];

  const [activePkgCode, setActivePkgCode] = useState(deliverables[0].code);
  const activePkg = deliverables.find((d) => d.code === activePkgCode) ?? deliverables[0];

  return (
    <section id="process" className="section-shell section-band" aria-labelledby="process-heading">
      <div className="section-head">
        <p className="section-kicker">Delivery process</p>
        <h2 id="process-heading" className="section-heading">
          From workflow discovery to production operations
        </h2>
        <p className="section-lede">
          Click through the five delivery stages and inspect the standard handover package.
        </p>
      </div>

      <div className="interactive-explorer">
        <div className="interactive-tabs" role="tablist" aria-label="Delivery stages">
          {processStages.map((stage) => {
            const isActive = stage.step === activeStage.step;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`interactive-tab${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveStep(stage.step)}
              >
                {stage.step}. {stage.title}
              </button>
            );
          })}
        </div>

        <article className="process-card" role="tabpanel">
          <span className="section-overline">Stage {activeStage.step}</span>
          <h3 className="blueprint-card-title">{activeStage.title}</h3>
          <p>{activeStage.detail}</p>
        </article>
      </div>

      {showDeliverables ? (
        <details className="tech-details deliverables-block">
          <summary>90-day pilot roadmap (Days 1–90)</summary>
          <div className="tech-body">
            <div className="matrix-grid">
              {pilotRoadmap.map((row) => (
                <div className="matrix-row" key={row.phase}>
                  <span className="matrix-tool">{row.phase}</span>
                  <span className="matrix-role">
                    <strong>{row.title}:</strong> {row.deliverable}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </details>
      ) : null}

      {showDeliverables ? (
        <details className="tech-details deliverables-block">
          <summary>Standard Project Deliverables — AI Systems Delivery Package (A–E)</summary>
          <div className="tech-body">
            <div className="interactive-tabs" role="tablist" aria-label="Deliverable packages">
              {deliverables.map((pkg) => {
                const isActive = pkg.code === activePkg.code;
                return (
                  <button
                    key={pkg.code}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`interactive-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setActivePkgCode(pkg.code)}
                  >
                    {pkg.code}. {pkg.title}
                  </button>
                );
              })}
            </div>
            <article className="blueprint-card" role="tabpanel">
              <span className="section-overline">Package {activePkg.code}</span>
              <h4 className="blueprint-card-title">{activePkg.title}</h4>
              <ul className="capability-list">
                {activePkg.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </details>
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
