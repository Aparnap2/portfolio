'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, CheckCircle2, Layers, LayoutDashboard, ShieldAlert } from 'lucide-react';
import { dashboardAreas, executionStages, failureScenarios } from '../../../data/blueprint.mjs';
import HonestLabel from '../storybook/HonestLabel';

const VIEW_TABS = [
  { id: 'pipeline', label: '8-stage pipeline', icon: Layers },
  { id: 'failures', label: 'Failure & recovery', icon: ShieldAlert },
  { id: 'dashboard', label: 'Operations dashboard', icon: LayoutDashboard },
];

export default function LedgerOpsShowcase() {
  const [view, setView] = useState('pipeline');
  const [stageId, setStageId] = useState(executionStages[0].id);
  const [failureId, setFailureId] = useState(failureScenarios[0].id);

  const stage = executionStages.find((s) => s.id === stageId) ?? executionStages[0];
  const failure = failureScenarios.find((f) => f.id === failureId) ?? failureScenarios[0];

  return (
    <div className="ledgerops-showcase" aria-label="LedgerOps flagship implementation showcase">
      <div className="showcase-header">
        <div>
          <div className="showcase-eyebrow-row">
            <span className="section-overline">Flagship vertical implementation · LedgerOps</span>
            <HonestLabel
              kind="Conceptual"
              note="LedgerOps is the initial bookkeeping & AP vertical slice of the broader Document-to-Outcome capability — not a claimed customer deployment."
            />
          </div>
          <h3 className="showcase-title">Bookkeeping &amp; AP Operations Pipeline</h3>
          <p className="showcase-lede">
            An invoice, receipt, or bank statement does not stop at extracted JSON. It moves through
            ingestion, routing, reconciliation, deterministic rules, bounded reasoning, execution,
            and post-action verification.
          </p>
        </div>

        <div className="showcase-view-tabs" role="tablist" aria-label="LedgerOps showcase views">
          {VIEW_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`interactive-tab showcase-tab${isActive ? ' is-active' : ''}`}
                onClick={() => setView(tab.id)}
              >
                <Icon size={14} strokeWidth={2} aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {view === 'pipeline' ? (
        <div className="showcase-panel" role="tabpanel">
          <div className="stage-rail" role="tablist" aria-label="Eight engineering stages">
            {executionStages.map((item) => {
              const isSelected = item.id === stage.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`stage-chip${isSelected ? ' is-active' : ''}`}
                  onClick={() => setStageId(item.id)}
                >
                  <span className="stage-chip-step">{item.step}</span>
                  <span className="stage-chip-name">{item.name}</span>
                </button>
              );
            })}
          </div>

          <div className="stage-detail-card" aria-live="polite">
            <div className="stage-detail-top">
              <div>
                <span className="section-overline">Stage {stage.step} of 08</span>
                <h4>{stage.name}</h4>
              </div>
              <HonestLabel
                kind={stage.maturity}
                note={
                  stage.maturity === 'Implemented'
                    ? 'Core pattern implemented across existing repository foundations.'
                    : 'Target vertical architecture stage planned for the LedgerOps pilot.'
                }
              />
            </div>

            <p className="stage-detail-copy">{stage.detail}</p>

            <div className="stage-detail-grid">
              <div>
                <span className="capability-label">Deterministic control</span>
                <p>{stage.control}</p>
              </div>
              <div>
                <span className="capability-label">Stage output</span>
                <p>{stage.output}</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {view === 'failures' ? (
        <div className="showcase-panel" role="tabpanel">
          <div className="showcase-note-row">
            <HonestLabel
              kind="Demonstration"
              note="Simulated operational failure paths illustrating how reliability is engineered around real-world exceptions."
            />
          </div>

          <div className="interactive-tabs" role="tablist" aria-label="Failure scenarios">
            {failureScenarios.map((item) => {
              const isSelected = item.id === failure.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`interactive-tab${isSelected ? ' is-active' : ''}`}
                  onClick={() => setFailureId(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="failure-card" aria-live="polite">
            <div className="failure-step is-symptom">
              <AlertTriangle size={16} strokeWidth={2} aria-hidden="true" />
              <div>
                <span className="capability-label">Failure symptom</span>
                <p>{failure.symptom}</p>
              </div>
            </div>
            <div className="failure-step is-response">
              <ShieldAlert size={16} strokeWidth={2} aria-hidden="true" />
              <div>
                <span className="capability-label">System response</span>
                <p>{failure.response}</p>
              </div>
            </div>
            <div className="failure-step is-outcome">
              <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
              <div>
                <span className="capability-label">Safe outcome</span>
                <p>{failure.outcome}</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {view === 'dashboard' ? (
        <div className="showcase-panel" role="tabpanel">
          <div className="showcase-note-row">
            <HonestLabel
              kind="Illustrative"
              note="Product blueprint of the operator dashboard. No live customer metrics or production volume figures are shown."
            />
          </div>

          <div className="dashboard-grid">
            {dashboardAreas.map((item, idx) => (
              <div className="dashboard-tile" key={item.area}>
                <span className="dashboard-tile-index">0{idx + 1}</span>
                <h4>{item.area}</h4>
                <p>{item.shows}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="showcase-footer">
        <Link href="/work/ledgerops" className="btn btn-secondary btn-sm">
          Read LedgerOps case study
          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
        </Link>
        <a href="#contact" className="btn btn-primary btn-sm">
          Scope a similar workflow
          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
