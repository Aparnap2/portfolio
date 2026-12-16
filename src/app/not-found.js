// Root 404 boundary. Kept deliberately plain: the published site is static,
// so an unmatched path is simply not a published route.

import Link from 'next/link';

export const metadata = {
  title: 'Page not found',
  description: 'This page is not published on this site.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="page-shell">
      <div className="section-head">
        <p className="section-kicker">Not found</p>
        <h1 className="section-heading">This page is not published</h1>
        <p className="section-lede">
          The routes on this site are the homepage and the published case studies under /work.
          Nothing else exists yet.
        </p>
      </div>
      <div className="case-study-actions">
        <Link className="btn btn-primary" href="/">
          Back to the homepage
        </Link>
        <Link className="btn btn-secondary" href="/#work">
          Selected work
        </Link>
      </div>
    </div>
  );
}
