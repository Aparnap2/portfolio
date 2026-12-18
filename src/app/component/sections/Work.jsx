import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Flagships from '../Flagships';

export default function Work() {
  return (
    <section id="work" className="section-shell" aria-labelledby="work-heading">
      <div className="section-head">
        <p className="section-kicker">Selected work</p>
        <h2 id="work-heading" className="section-heading">
          Five featured projects, one discipline
        </h2>
        <p className="section-lede">
          Documented through public repositories, ADRs, and CI gates — what was built, what tests
          cover, and what remains unproven.
        </p>
      </div>

      <Flagships />

      <div className="conversion-strip">
        <p>
          <strong>Have a similar document or workflow bottleneck?</strong> See how engagements are
          scoped and delivered.
        </p>
        <div className="conversion-strip-actions">
          <Link href="/process" className="btn btn-secondary btn-sm">
            Delivery process
          </Link>
          <a href="#contact" className="btn btn-primary btn-sm">
            Discuss your AI project
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>

      <p className="work-note">
        How to read this: <strong>Implemented</strong> and <strong>Tested</strong> describe what the
        linked ADRs and CI configuration support. Nothing here is a production deployment, a customer
        outcome, or a performance claim.
      </p>
    </section>
  );
}
