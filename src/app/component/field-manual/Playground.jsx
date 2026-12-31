'use client';

import { useState } from 'react';
import { Calculator, Cpu, ShieldAlert } from 'lucide-react';
import HonestLabel from '../storybook/HonestLabel';

const ROUTE_CASES = [
  {
    id: 'digital-pdf',
    label: 'Digital PDF',
    engine: 'Native text parser + deterministic schema checks',
    cost: '$0.001 / page',
    latency: '~120 ms',
    escalation: 'None unless schema check fails.',
    tone: 'success',
  },
  {
    id: 'clean-scan',
    label: 'Clean Scan',
    engine: 'Standard OCR + field provenance + rules',
    cost: '$0.004 / page',
    latency: '~650 ms',
    escalation: 'Escalate if key field confidence < 0.85.',
    tone: 'accent',
  },
  {
    id: 'complex-table',
    label: 'Complex Table',
    engine: 'Layout-aware OCR / VLM reconstruction',
    cost: '$0.018 / page',
    latency: '~2.4 s',
    escalation: 'Validate line-item sums in Decimal code; review mismatches.',
    tone: 'accent',
  },
  {
    id: 'handwritten',
    label: 'Handwritten Note',
    engine: 'Specialized vision model + mandatory human review',
    cost: '$0.025 / page',
    latency: '~3.1 s',
    escalation: 'Always routed to human approval before execution.',
    tone: 'warning',
  },
  {
    id: 'poor-scan',
    label: 'Poor-Quality Scan',
    engine: 'Image enhancement → alternate OCR/VLM pass',
    cost: '$0.028 / page',
    latency: '~3.8 s',
    escalation: 'Draft missing-document request if fields stay unreadable.',
    tone: 'warning',
  },
];

const QUEUE_EVENTS = [
  {
    id: 'burst',
    label: '10,000 PDF burst',
    baseJobs: 10000,
    mechanism: 'Backpressure + bounded worker pool + batching',
    dlqBase: 0,
  },
  {
    id: 'outage',
    label: 'OCR provider 503',
    baseJobs: 1200,
    mechanism: 'Circuit breaker + exponential backoff with jitter',
    dlqBase: 24,
  },
  {
    id: 'duplicate',
    label: 'Duplicate uploads',
    baseJobs: 500,
    mechanism: 'SHA-256 content hash + idempotency key',
    dlqBase: 0,
  },
  {
    id: 'write-timeout',
    label: 'Accounting write timeout',
    baseJobs: 400,
    mechanism: 'Idempotent read-back verification before retry',
    dlqBase: 6,
  },
];

export default function Playground() {
  const [routeId, setRouteId] = useState(ROUTE_CASES[0].id);
  const [eventId, setEventId] = useState(QUEUE_EVENTS[0].id);
  const [concurrency, setConcurrency] = useState(10);
  const [maxRetries, setMaxRetries] = useState(3);
  const [monthlyPages, setMonthlyPages] = useState(10000);
  const [complexPct, setComplexPct] = useState(20);

  const route = ROUTE_CASES.find((r) => r.id === routeId) ?? ROUTE_CASES[0];
  const evt = QUEUE_EVENTS.find((e) => e.id === eventId) ?? QUEUE_EVENTS[0];

  // Queue simulation estimates (illustrative model)
  const estDrainMinutes = Math.max(1, Math.round(evt.baseJobs / (concurrency * 12)));
  const estDlq = evt.dlqBase > 0 ? Math.max(1, Math.round(evt.dlqBase / Math.max(1, maxRetries - 1))) : 0;

  // Cost calculator (illustrative integer minor-unit model, cents per page)
  const formatUsd = (cents) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(Math.round(cents / 100));

  const allVlmCents = monthlyPages * 2.5;
  const nativePages = monthlyPages * ((100 - complexPct) / 100) * 0.65;
  const ocrPages = monthlyPages * ((100 - complexPct) / 100) * 0.35;
  const vlmPages = monthlyPages * (complexPct / 100);
  const routedCents = nativePages * 0.1 + ocrPages * 0.4 + vlmPages * 2.2;
  const savingsPct = Math.round(((allVlmCents - routedCents) / allVlmCents) * 100);

  return (
    <div className="playground-stack">
      <div className="showcase-note-row">
        <HonestLabel
          kind="Demonstration"
          note="Browser-side engineering simulators using illustrative unit-cost and throughput assumptions — not live customer benchmarks."
        />
      </div>

      {/* Simulator 1: Document Routing */}
      <section className="play-card" aria-labelledby="sim-route-heading">
        <div className="play-head">
          <Cpu size={18} strokeWidth={2} aria-hidden="true" />
          <h2 id="sim-route-heading">Document Routing Simulator</h2>
        </div>
        <p className="play-lede">
          Pick an incoming document condition to see the cheapest reliable extraction path.
        </p>

        <div className="interactive-tabs" role="tablist" aria-label="Document conditions">
          {ROUTE_CASES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={routeId === item.id}
              className={`interactive-tab${routeId === item.id ? ' is-active' : ''}`}
              onClick={() => setRouteId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="play-output-grid">
          <div className="play-metric">
            <span className="capability-label">Selected path</span>
            <p className={`play-value is-${route.tone}`}>{route.engine}</p>
          </div>
          <div className="play-metric">
            <span className="capability-label">Est. cost / page</span>
            <p className="play-value">{route.cost}</p>
          </div>
          <div className="play-metric">
            <span className="capability-label">Typical latency</span>
            <p className="play-value">{route.latency}</p>
          </div>
          <div className="play-metric">
            <span className="capability-label">Escalation rule</span>
            <p className="play-value">{route.escalation}</p>
          </div>
        </div>
      </section>

      {/* Simulator 2: Queue Failure & Recovery */}
      <section className="play-card" aria-labelledby="sim-queue-heading">
        <div className="play-head">
          <ShieldAlert size={18} strokeWidth={2} aria-hidden="true" />
          <h2 id="sim-queue-heading">Queue Failure &amp; Recovery Simulator</h2>
        </div>
        <p className="play-lede">
          Trigger a production incident and adjust worker concurrency and retry budget.
        </p>

        <div className="interactive-tabs" role="tablist" aria-label="Queue incidents">
          {QUEUE_EVENTS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={eventId === item.id}
              className={`interactive-tab${eventId === item.id ? ' is-active' : ''}`}
              onClick={() => setEventId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="play-sliders">
          <label className="play-slider-label">
            <span>Concurrency cap: <strong>{concurrency} workers</strong></span>
            <input
              type="range"
              min={2}
              max={40}
              value={concurrency}
              onChange={(e) => setConcurrency(Number(e.target.value))}
            />
          </label>
          <label className="play-slider-label">
            <span>Max retries (with jitter): <strong>{maxRetries}</strong></span>
            <input
              type="range"
              min={1}
              max={6}
              value={maxRetries}
              onChange={(e) => setMaxRetries(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="play-output-grid">
          <div className="play-metric">
            <span className="capability-label">Active safeguard</span>
            <p className="play-value">{evt.mechanism}</p>
          </div>
          <div className="play-metric">
            <span className="capability-label">Est. drain time</span>
            <p className="play-value">{estDrainMinutes} min</p>
          </div>
          <div className="play-metric">
            <span className="capability-label">Estimated DLQ jobs</span>
            <p className={`play-value${estDlq > 0 ? ' is-warning' : ' is-success'}`}>
              {estDlq} parked for replay
            </p>
          </div>
        </div>
      </section>

      {/* Simulator 3: AI Cost Calculator */}
      <section className="play-card" aria-labelledby="sim-cost-heading">
        <div className="play-head">
          <Calculator size={18} strokeWidth={2} aria-hidden="true" />
          <h2 id="sim-cost-heading">AI Cost-per-Outcome Calculator</h2>
        </div>
        <p className="play-lede">
          Compare routing every page to a VLM ($0.025/pg assumed) against conditional routing
          (Native $0.001 · OCR $0.004 · VLM $0.022).
        </p>

        <div className="play-sliders">
          <label className="play-slider-label">
            <span>Monthly pages: <strong>{monthlyPages.toLocaleString()}</strong></span>
            <input
              type="range"
              min={1000}
              max={100000}
              step={1000}
              value={monthlyPages}
              onChange={(e) => setMonthlyPages(Number(e.target.value))}
            />
          </label>
          <label className="play-slider-label">
            <span>Complex / poor-scan share: <strong>{complexPct}%</strong></span>
            <input
              type="range"
              min={5}
              max={80}
              step={5}
              value={complexPct}
              onChange={(e) => setComplexPct(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="play-output-grid">
          <div className="play-metric">
            <span className="capability-label">All-VLM baseline</span>
            <p className="play-value is-warning">{formatUsd(allVlmCents)} / mo</p>
          </div>
          <div className="play-metric">
            <span className="capability-label">Conditional routing</span>
            <p className="play-value is-success">{formatUsd(routedCents)} / mo</p>
          </div>
          <div className="play-metric">
            <span className="capability-label">Modeled reduction</span>
            <p className="play-value is-accent">{savingsPct}% lower API cost</p>
          </div>
        </div>
      </section>
    </div>
  );
}
