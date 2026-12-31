'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Layers,
  LayoutDashboard,
  Play,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { dashboardAreas, executionStages, failureScenarios } from '../../../data/blueprint.mjs';
import HonestLabel from '../storybook/HonestLabel';

const VIEW_TABS = [
  { id: 'scenario', label: 'Live scenario', icon: Play },
  { id: 'pipeline', label: '8-stage pipeline', icon: Layers },
  { id: 'failures', label: 'Failure & recovery', icon: ShieldAlert },
  { id: 'dashboard', label: 'Operations dashboard', icon: LayoutDashboard },
];

const INVOICE_STEPS = [
  {
    step: '01',
    title: 'Upload invoice',
    summary: 'INV-2041 arrives via email PDF attachment.',
    artifact: 'raw/inv-2041.pdf · sha256: 8f3a…1c9e · idempotency_key: acme-inv-2041',
    detail: 'Immutable file stored in object storage and registered in the durable intake queue before parsing.',
    failureNote: 'Duplicate upload detected? Content-hash check deduplicates safely — zero duplicate bills created.',
  },
  {
    step: '02',
    title: 'Extract fields with provenance',
    summary: 'Native PDF text + schema extraction with exact page references.',
    artifact: 'vendor: "Acme Supply Co." (p.1 r:header) · total: $4,280.00 (Decimal) · freight: $160.00',
    detail: 'Every field carries type, source page, bounding region, snippet, and confidence score. No LLM arithmetic.',
    failureNote: 'Low-confidence or cropped scan? Routed to layout-aware VLM pass, then escalated if still uncertain.',
  },
  {
    step: '03',
    title: 'Match against purchase order',
    summary: 'Deterministic lookup locates PO-1089 in vendor master.',
    artifact: 'PO-1089 · approved_amount: $4,120.00 · line_items: 4 matched · freight_line: absent',
    detail: 'Exact key matching checks vendor identity, currency, PO number, and line-item quantities.',
    failureNote: 'PO reference missing on invoice? Bounded agent checks alternate references and related email threads.',
  },
  {
    step: '04',
    title: 'Detect discrepancy',
    summary: 'Exact Decimal arithmetic flags a +$160.00 variance.',
    artifact: 'invoice_total ($4,280.00) − po_total ($4,120.00) = +$160.00 (unapproved freight line)',
    detail: 'Business rule engine marks variance > $25.00 tolerance as a soft-fail blocking automatic posting.',
    failureNote: 'Model tried to "round off" total? Deterministic rule engine rejects the model claim immediately.',
  },
  {
    step: '05',
    title: 'Generate exception',
    summary: 'Exception record created with source evidence attached.',
    artifact: 'EXC-409 · status: OPEN · reason: "Freight charge exceeds PO-1089" · owner: AP Lead',
    detail: 'Automatic posting halts. System drafts a concise explanation and optional vendor/client follow-up.',
    failureNote: 'Nothing is silently guessed or posted — the exact failing rule and snippet are preserved.',
  },
  {
    step: '06',
    title: 'Human approval',
    summary: 'AP reviewer approves variance with recorded rationale.',
    artifact: 'decision: APPROVED_WITH_NOTE · actor: AP Lead · note: "Expedited shipping confirmed"',
    detail: 'Irreversible accounting decisions and policy exceptions stay explicitly with a human owner.',
    failureNote: 'Pending approval? Job stays durably parked without holding worker threads or timing out.',
  },
  {
    step: '07',
    title: 'Execute controlled action',
    summary: 'Draft bill created in accounting system with PDF attached.',
    artifact: 'action: CREATE_DRAFT_BILL · key: idem-inv-2041-v1 · attachment: inv-2041.pdf',
    detail: 'Bounded tool allowlist permits draft creation only — never autonomous payment execution.',
    failureNote: 'Accounting API returns 503? Bounded retry with jitter → DLQ after max attempts with replay ready.',
  },
  {
    step: '08',
    title: 'Verify resulting state',
    summary: 'Independent read-back confirms draft bill and seals audit.',
    artifact: 'verified_status: DRAFT_CONFIRMED · amount: $4,280.00 · audit_id: AUD-9921',
    detail: 'Never equate HTTP 200 with completed work. State is read back, verified, and logged with full provenance.',
    failureNote: 'Read-back mismatch? Triggers reconciliation alert and prevents downstream payment scheduling.',
  },
];

const SYNTHETIC_INBOX = [
  { id: 'INV-2041', vendor: 'Acme Supply Co.', amount: '$4,280.00', route: 'Native PDF', status: 'Verified', tone: 'success' },
  { id: 'INV-2042', vendor: 'Northwind Freight', amount: '$1,940.00', route: 'OCR + Table', status: 'Exception (+PO mismatch)', tone: 'warning' },
  { id: 'RCP-8814', vendor: 'Metro Office', amount: '$312.50', route: 'Vision + Review', status: 'Pending approval', tone: 'accent' },
  { id: 'INV-2043', vendor: 'Harbor Logistics', amount: '$6,105.00', route: 'Native PDF', status: 'Retrying (API 503)', tone: 'warning' },
];

export default function LedgerOpsShowcase() {
  const [view, setView] = useState('scenario');
  const [stepIdx, setStepIdx] = useState(0);
  const [showFailurePath, setShowFailurePath] = useState(false);
  const [stageId, setStageId] = useState(executionStages[0].id);
  const [failureId, setFailureId] = useState(failureScenarios[0].id);

  const activeScenario = INVOICE_STEPS[stepIdx];
  const stage = executionStages.find((s) => s.id === stageId) ?? executionStages[0];
  const failure = failureScenarios.find((f) => f.id === failureId) ?? failureScenarios[0];

  return (
    <div id="ledgerops-demo" className="ledgerops-showcase" aria-label="LedgerOps flagship implementation showcase">
      <div className="showcase-header">
        <div>
          <div className="showcase-eyebrow-row">
            <span className="section-overline">Flagship vertical implementation · LedgerOps</span>
            <HonestLabel
              kind="Illustrative"
              note="Synthetic invoice scenario illustrating the full Document-to-Outcome lifecycle — not a live customer deployment."
            />
          </div>
          <h3 className="showcase-title">Bookkeeping &amp; AP Operations Pipeline</h3>
          <p className="showcase-lede">
            Walk one synthetic invoice from raw PDF upload through discrepancy detection, human
            approval, draft creation, and post-action verification — including failure paths.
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

      {view === 'scenario' ? (
        <div className="showcase-panel" role="tabpanel">
          <div className="scenario-toolbar">
            <div className="scenario-file-pill">
              <FileText size={14} strokeWidth={2} aria-hidden="true" />
              <span>Synthetic workload: <strong>INV-2041</strong> vs. <strong>PO-1089</strong></span>
            </div>
            <button
              type="button"
              className={`scenario-path-toggle${showFailurePath ? ' is-failure' : ''}`}
              aria-pressed={showFailurePath}
              onClick={() => setShowFailurePath((prev) => !prev)}
            >
              <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
              {showFailurePath ? 'Showing failure path' : 'Simulate failure path'}
            </button>
          </div>

          <div className="stage-rail" role="tablist" aria-label="Invoice scenario steps">
            {INVOICE_STEPS.map((item, idx) => {
              const isSelected = idx === stepIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`stage-chip${isSelected ? ' is-active' : ''}`}
                  onClick={() => setStepIdx(idx)}
                >
                  <span className="stage-chip-step">{item.step}</span>
                  <span className="stage-chip-name">{item.title}</span>
                </button>
              );
            })}
          </div>

          <div className={`stage-detail-card${showFailurePath ? ' is-failure-view' : ''}`} aria-live="polite">
            <div className="stage-detail-top">
              <div>
                <span className="section-overline">
                  Step {activeScenario.step} of 08 · {showFailurePath ? 'Failure path' : 'Happy path'}
                </span>
                <h4>{activeScenario.title}</h4>
              </div>
              <div className="scenario-nav-btns">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={stepIdx === INVOICE_STEPS.length - 1}
                  onClick={() => setStepIdx((i) => Math.min(INVOICE_STEPS.length - 1, i + 1))}
                >
                  Next
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            <p className="stage-detail-copy">{activeScenario.summary}</p>
            <p className="scenario-artifact">{activeScenario.artifact}</p>
            <p className="stage-detail-copy" style={{ marginBottom: 0 }}>
              {showFailurePath ? (
                <strong style={{ color: 'var(--color-warning)' }}>Failure path: </strong>
              ) : null}
              {showFailurePath ? activeScenario.failureNote : activeScenario.detail}
            </p>
          </div>
        </div>
      ) : null}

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
              note="Synthetic operator inbox preview — zero live customer data or production volume figures."
            />
          </div>

          <div className="inbox-preview" role="table" aria-label="Illustrative document inbox">
            <div className="inbox-head" role="row">
              <span>Document</span>
              <span>Vendor</span>
              <span>Amount</span>
              <span>Routing</span>
              <span>Status</span>
            </div>
            {SYNTHETIC_INBOX.map((row) => (
              <div className="inbox-row" role="row" key={row.id}>
                <span className="inbox-id">{row.id}</span>
                <span>{row.vendor}</span>
                <span className="inbox-amount">{row.amount}</span>
                <span className="inbox-route">{row.route}</span>
                <span className={`inbox-status is-${row.tone}`}>{row.status}</span>
              </div>
            ))}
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
        <a href="#contact" className="btn btn-primary btn-sm">
          Discuss a workflow
          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
        </a>
        <Link href="/work/ledgerops" className="btn btn-secondary btn-sm">
          Read LedgerOps case study
        </Link>
      </div>
    </div>
  );
}
