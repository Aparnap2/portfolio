import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import LedgerOpsShowcase from './LedgerOpsShowcase';
import Flagships from '../Flagships';

export default function Work() {
  return (
    <section id="work" className="section-shell" aria-labelledby="work-heading">
      <div className="section-head">
        <p className="section-kicker">Flagship implementation &amp; reusable foundations</p>
        <h2 id="work-heading" className="section-heading">
          One vertical flagship. A broader Document-to-Outcome capability.
        </h2>
        <p className="section-lede">
          <strong>LedgerOps</strong> is the initial vertical implementation for bookkeeping and AP
          operations — not the entire identity. Below it sit the reusable engineering assets that
          supply data ingestion, reconciliation, durable recovery, and evidence-bound case handling.
        </p>
      </div>

      <LedgerOpsShowcase />

      <details className="tech-details work-archive-details">
        <summary>Inspect all 7 engineering repositories &amp; case studies</summary>
        <div className="tech-body">
          <Flagships />
        </div>
      </details>

      <div className="conversion-strip">
        <p>
          <strong>Not just an OCR integration or an n8n workflow.</strong> You receive a complete,
          documented, deployed, and maintainable system.
        </p>
        <div className="conversion-strip-actions">
          <Link href="/process" className="btn btn-secondary btn-sm">
            90-day pilot &amp; deliverables
          </Link>
          <a href="#contact" className="btn btn-primary btn-sm">
            Start a pilot conversation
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
