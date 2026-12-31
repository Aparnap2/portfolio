import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import LedgerOpsShowcase from './LedgerOpsShowcase';
import Flagships from '../Flagships';

const COMMERCIAL_ARTIFACTS = [
  'Source code & deployment',
  'Architecture documentation',
  'API & integration docs',
  'Test & evaluation reports',
  'Failure recovery procedures',
  'Operational dashboard',
  'Runbooks & handover',
  'Maintenance arrangements',
];

export default function Work() {
  return (
    <section id="work" className="section-shell" aria-labelledby="work-heading">
      <div className="section-head">
        <p className="section-kicker">Flagship implementation &amp; deliverables</p>
        <h2 id="work-heading" className="section-heading">
          One vertical flagship. A broader Document-to-Outcome capability.
        </h2>
        <p className="section-lede">
          <strong>LedgerOps</strong> is the initial vertical implementation for bookkeeping and AP
          operations — not the entire identity. Below it sit the reusable engineering assets and
          every artifact included in a complete engagement.
        </p>
      </div>

      <LedgerOpsShowcase />

      <div className="deliverable-strip" aria-label="Included commercial deliverables">
        <div className="deliverable-strip-head">
          <span className="section-overline">What clients receive</span>
          <Link href="/process" className="deliverable-strip-link">
            Full 90-day pilot &amp; Packages A–E
            <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
        <ul className="deliverable-strip-grid">
          {COMMERCIAL_ARTIFACTS.map((item) => (
            <li key={item}>
              <Check size={14} strokeWidth={2.5} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <details className="tech-details work-archive-details">
        <summary>Inspect curated engineering repositories &amp; case studies</summary>
        <div className="tech-body">
          <div style={{ marginBottom: '1rem' }}>
            <Link href="/repos" className="btn btn-secondary btn-sm">
              Browse fresh top 10 GitHub repos &amp; Mermaid READMEs
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
          <Flagships />
        </div>
      </details>

      <div className="conversion-strip">
        <p>
          <strong>Not just an OCR integration or an n8n workflow.</strong> Bring a messy process and
          get a complete, documented, deployed, and maintainable system.
        </p>
        <div className="conversion-strip-actions">
          <a href="#contact" className="btn btn-primary btn-sm">
            Discuss a workflow
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>

      <p className="work-note">
        How to read this: <strong>Implemented</strong> and <strong>Tested</strong> describe what
        linked ADRs and CI workflows support. <strong>Conceptual</strong> and{' '}
        <strong>Illustrative</strong> items are labelled explicitly — zero fabricated customer
        deployments or ROI claims.
      </p>
    </section>
  );
}
