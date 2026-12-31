'use client';

import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { pipelineLayers } from '../../../data/blueprint.mjs';
import { site } from '../../../data/site.mjs';

const INPUT_PILLS = ['WhatsApp photo', 'PDF & scans', 'Emails', 'Spreadsheets', 'APIs & events'];

export default function Hero() {
  const [activeId, setActiveId] = useState(pipelineLayers[0].id);
  const active = pipelineLayers.find((layer) => layer.id === activeId) ?? pipelineLayers[0];

  return (
    <section className="hero-product" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <div className="hero-status-pill">
          <span className="status-dot" aria-hidden="true" />
          <span>{site.availability.status}</span>
        </div>
        <p className="hero-eyebrow">Document-to-Outcome · Vertical Agentic Systems</p>
        <h1 id="hero-heading" className="hero-headline">
          Messy input → <em>Verified business outcome.</em>
        </h1>
        <p className="hero-lede">
          Not another OCR tool or workflow agency. Bring a messy business process and get a
          complete, documented, deployed, and maintainable system — including what happens after the
          AI produces its answer.
        </p>
        <div className="hero-thesis-bar" aria-label="End-to-end engineering thesis">
          <span>Documents · APIs · Emails · Spreadsheets · Events</span>
          <strong>
            <span className="hero-thesis-arrow" aria-hidden="true">→ </span>
            Verified, measurable business work
          </strong>
        </div>
        <div className="hero-actions">
          <a className="btn btn-primary btn-lg" href="#contact">
            Start a project
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
          </a>
          <a className="btn btn-secondary btn-lg" href="#work">
            See LedgerOps &amp; work
          </a>
        </div>
        <ul className="hero-proof" aria-label="Accepted business input channels">
          {INPUT_PILLS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div
        className="hero-visual"
        role="group"
        aria-label="Interactive five-layer outcome architecture"
      >
        <div className="hero-visual-bar">
          <span className="hero-visual-title">
            <span className="status-dot" aria-hidden="true" />
            Input → Outcome Architecture
          </span>
          <span className="hero-visual-tag">click any layer</span>
        </div>

        <div className="hero-pipeline-tabs" role="tablist" aria-label="Architecture layers">
          {pipelineLayers.map((layer) => {
            const isSelected = layer.id === active.id;
            const shortLabel = layer.name.split(' ')[0];
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${layer.step} ${layer.name}`}
                data-outcome={layer.isOutcome ? 'true' : undefined}
                className={`hero-layer-btn${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveId(layer.id)}
              >
                <span className="hero-layer-step">{layer.step}</span>
                <span className="hero-layer-name">{shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="hero-layer-detail" role="tabpanel" aria-live="polite">
          <div className="hero-layer-detail-head">
            <span className="hero-layer-step">{active.step} / 05</span>
            <strong>{active.name}</strong>
          </div>
          <div className="hero-layer-detail-row">
            <span className="capability-label">Inputs</span>
            <p>{active.inputs}</p>
          </div>
          <div className="hero-layer-detail-row">
            <span className="capability-label">Controls</span>
            <p>{active.controls}</p>
          </div>
          <div className="hero-layer-detail-row is-risk">
            <span className="capability-label">When things go wrong</span>
            <p>{active.recovery}</p>
          </div>
        </div>

        <div className="hero-self-heal">
          <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
          <span>Self-healing loop: Failure → Retry → Recovery → Human escalation → Resume</span>
        </div>
      </div>
    </section>
  );
}
