// Local 404 boundary for the case-study segment. Kept deliberately plain:
// every published project has a case-study page, so any other slug reads as
// a missing page rather than as an unpublished project.

import Link from 'next/link';

export const metadata = {
  title: 'Case study not found',
  description: 'This case study is not published on this site.',
  robots: { index: false, follow: false },
};

export default function CaseStudyNotFound() {
  return (
    <div className="section-shell">
      <div className="section-head">
        <p className="section-kicker">Case study</p>
        <h1 className="section-heading">This page is not published</h1>
        <p className="section-lede">
          Every published project — five featured and two secondary — has a case-study page.
          Unknown slugs read as missing pages rather than unpublished projects.
        </p>
      </div>
      <div className="case-study-actions">
        <Link className="btn btn-primary" href="/#work">
          Back to selected work
        </Link>
        <Link className="btn btn-secondary" href="/#contact">
          Discuss a workflow
        </Link>
      </div>
    </div>
  );
}
