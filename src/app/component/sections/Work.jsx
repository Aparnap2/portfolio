import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Flagships from '../Flagships';

export default function Work() {
  return (
    <section id="work" className="section-shell" aria-labelledby="work-heading">
      <div className="section-head">
        <p className="section-kicker">Selected work · reusable foundations</p>
        <h2 id="work-heading" className="section-heading">
          One vertical product focus. Five reusable engineering assets.
        </h2>
        <p className="section-lede">
          <strong>LedgerOps</strong> anchors the initial bookkeeping &amp; AP document-operations
          wedge. <strong>AgencyOps</strong>, <strong>FinSight</strong>, <strong>ITSM</strong>,{' '}
          <strong>ProcureAI</strong>, and <strong>ClaimOps</strong> contribute reusable data,
          reconciliation, durable recovery, and evidence patterns.
        </p>
      </div>

      <Flagships />

      <div className="conversion-strip">
        <p>
          <strong>Running a bookkeeping, AP, or document-heavy workflow?</strong> Inspect the
          pilot blueprint and standard deliverables.
        </p>
        <div className="conversion-strip-actions">
          <Link href="/process" className="btn btn-secondary btn-sm">
            Delivery process
          </Link>
          <a href="#contact" className="btn btn-primary btn-sm">
            Start a pilot conversation
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>

      <p className="work-note">
        How to read this: <strong>Implemented</strong> and <strong>Tested</strong> describe what the
        linked ADRs and CI configuration support. Nothing here is a fabricated production deployment,
        customer logo, or ROI claim.
      </p>
    </section>
  );
}
