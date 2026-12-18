import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { icpProfiles, solutions } from '../../../data/blueprint.mjs';

export default function Solutions({ showIcp = false, showPageLink = true }) {
  return (
    <section id="solutions" className="section-shell" aria-labelledby="solutions-heading">
      <div className="section-head">
        <p className="section-kicker">Solutions</p>
        <h2 id="solutions-heading" className="section-heading">
          Business problems we engineer out of operations
        </h2>
        <p className="section-lede">
          Organized around operational bottlenecks, not model buzzwords. Each solution pairs
          bounded AI reasoning with deterministic controls and existing software integrations.
        </p>
      </div>

      <div className="blueprint-grid">
        {solutions.map((item) => (
          <article className="blueprint-card" key={item.slug}>
            <h3 className="blueprint-card-title">{item.title}</h3>
            <dl className="capability-detail">
              <div>
                <dt className="capability-label">Operational problem</dt>
                <dd>{item.problem}</dd>
              </div>
              <div>
                <dt className="capability-label">Engineered outcome</dt>
                <dd>{item.outcome}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      {showIcp ? (
        <div className="icp-block">
          <h3 className="icp-heading">Who this is built for</h3>
          <div className="icp-grid">
            {icpProfiles.map((row) => (
              <div className="icp-card" key={row.icp}>
                <span className="section-overline">{row.buyer}</span>
                <h4>{row.icp}</h4>
                <p>{row.motivation}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {showPageLink ? (
        <div className="section-footer-link">
          <Link href="/solutions" className="btn btn-secondary btn-sm">
            Explore all B2B solutions &amp; ideal fit
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      ) : null}
    </section>
  );
}
