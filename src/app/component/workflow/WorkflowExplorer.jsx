'use client';

// Six cross-industry workflows, seven stages each, in one explorer.
//
// This island owns its own interaction state only: which workflow is selected
// and which stage is selected. It never fetches, never calls a model, and adds
// no metrics — every string it renders comes from `src/data/workflows.mjs`.
//
// Interaction model:
// - The workflow selector is a real tablist with roving tabindex.
// - The stage diagram is a group of buttons acting as a stepper. Arrow keys move
//   focus and selection together, Home/End jump to the first/last stage.
// - A single polite live region states the current workflow and stage. The
//   detail panel itself is not a live region, so nothing is announced twice.

import { Fragment, useRef, useState } from 'react';

import { workflows } from '../../../data/workflows.mjs';

const DEFAULT_SLUG = workflows.length > 0 ? workflows[0].slug : '';

const HONEST_NOTE =
  'Illustrative workflow pattern. Not a claim of a delivered client engagement.';

// Stage names are authored in full ("Extraction / classification"). The diagram
// node needs a short label, so take the leading segment and leave the full name
// on the accessible label and the title attribute.
function shortStageName(name) {
  const [head] = String(name).split('/');
  return head.trim();
}

export function WorkflowExplorer() {
  const [activeSlug, setActiveSlug] = useState(DEFAULT_SLUG);
  const [stageIndex, setStageIndex] = useState(0);
  const tabRefs = useRef([]);
  const nodeRefs = useRef([]);
  const detailRef = useRef(null);

  const workflow = workflows.find((item) => item.slug === activeSlug) || workflows[0];
  const stages = workflow && Array.isArray(workflow.stages) ? workflow.stages : [];
  const stage = stages[stageIndex] || stages[0];

  if (!workflow || !stage || stages.length === 0) return null;

  const panelId = 'workflow-panel';
  const detailId = 'workflow-stage-detail';
  const activeTabId = `workflow-tab-${workflow.slug}`;

  function selectWorkflow(slug) {
    setActiveSlug(slug);
    // A workflow change starts again at the first stage so the panel never
    // shows a stage index that belonged to a different workflow.
    setStageIndex(0);
  }

  function selectStage(index) {
    setStageIndex(index);
  }

  // On narrow screens the detail panel sits below the stage list, so a tap can
  // update content that is off-screen. Bring it into view; honour reduced
  // motion and never move the viewport on desktop where both are visible.
  function revealDetail() {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(min-width: 901px)').matches) return;
    const element = detailRef.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
  }

  function handleTabKeyDown(event, index) {
    const last = workflows.length - 1;
    let next = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = index === last ? 0 : index + 1;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = index === 0 ? last : index - 1;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = last;
    } else {
      return;
    }

    event.preventDefault();
    selectWorkflow(workflows[next].slug);
    const target = tabRefs.current[next];
    if (target) target.focus();
  }

  function handleNodeKeyDown(event, index) {
    const last = stages.length - 1;
    let next = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      next = index === last ? 0 : index + 1;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      next = index === 0 ? last : index - 1;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = last;
    } else {
      return;
    }

    event.preventDefault();
    selectStage(next);
    const target = nodeRefs.current[next];
    if (target) target.focus();
  }

  return (
    <div className="workflow-explorer">
      <div className="workflow-tabs" role="tablist" aria-label="Workflow examples">
        {workflows.map((item, index) => {
          const isActive = item.slug === workflow.slug;

          return (
            <button
              key={item.slug}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`workflow-tab-${item.slug}`}
              className={`workflow-tab${isActive ? ' is-active' : ''}`}
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectWorkflow(item.slug)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <div
        className="workflow-layout"
        id={panelId}
        role="tabpanel"
        aria-labelledby={activeTabId}
      >
        <div className="workflow-diagram" role="group" aria-label={`${workflow.name} stages`}>
          {stages.map((item, index) => {
            const isActive = index === stageIndex;

            return (
              <Fragment key={`${workflow.slug}-${item.name}`}>
                {index > 0 ? <span className="workflow-connector" aria-hidden="true" /> : null}
                <button
                  ref={(element) => {
                    nodeRefs.current[index] = element;
                  }}
                  type="button"
                  className={`workflow-node${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                  aria-controls={detailId}
                  aria-label={`Stage ${index + 1} of ${stages.length}: ${item.name}`}
                  title={item.name}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => {
                    selectStage(index);
                    revealDetail();
                  }}
                  onKeyDown={(event) => handleNodeKeyDown(event, index)}
                >
                  <span className="workflow-node-index" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="workflow-node-name">{shortStageName(item.name)}</span>
                </button>
              </Fragment>
            );
          })}
        </div>

        <div className="workflow-detail" id={detailId} ref={detailRef}>
          <div className="workflow-detail-head">
            <p className="workflow-detail-kicker">{workflow.industry}</p>
            <h3 className="workflow-detail-title">{workflow.name}</h3>
            <p className="workflow-detail-copy">{workflow.summary}</p>
            <p className="workflow-detail-kicker">
              Stage {stageIndex + 1} of {stages.length}
            </p>
            <h4 className="workflow-detail-title">{stage.name}</h4>
            <p className="workflow-detail-copy">{stage.detail}</p>
          </div>

          <dl className="workflow-meta-grid">
            <div>
              <dt className="workflow-meta-label">System component</dt>
              <dd>{stage.system}</dd>
            </div>
            <div>
              <dt className="workflow-meta-label">Workflow input</dt>
              <dd>{workflow.input}</dd>
            </div>
            <div>
              <dt className="workflow-meta-label">Workflow output</dt>
              <dd>{workflow.output}</dd>
            </div>
            <div>
              <dt className="workflow-meta-label">Human intervention</dt>
              <dd>{workflow.human}</dd>
            </div>
          </dl>

          <div className="workflow-failure">
            <div>
              <h4 className="workflow-meta-label">Failure mode</h4>
              <p>{stage.failure}</p>
            </div>
            <div>
              <h4 className="workflow-meta-label">Recovery / escalation</h4>
              <p>{stage.recovery}</p>
            </div>
          </div>
        </div>
      </div>

      <p className="workflow-note">{HONEST_NOTE}</p>

      <p className="sr-only" aria-live="polite">
        {workflow.name}, stage {stageIndex + 1} of {stages.length}: {stage.name}
      </p>
    </div>
  );
}

export default WorkflowExplorer;
