import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Playground from '../component/field-manual/Playground';

export const metadata = {
  title: 'Playground',
  description:
    'Interactive browser-based engineering simulators: document routing, queue failure recovery, and AI cost-per-outcome modeling.',
};

export default function PlaygroundPage() {
  return (
    <div className="page-shell">
      <section className="section-shell" aria-labelledby="playground-heading">
        <div className="repo-back-row">
          <Link href="/field-notes" className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
            Back to Field Notes
          </Link>
        </div>
        <div className="section-head">
          <p className="section-kicker">Production Engineering Playground</p>
          <h1 id="playground-heading" className="section-heading">
            Interactive engineering simulators
          </h1>
          <p className="section-lede">
            Explore routing decisions, queue backpressure, retries, and unit economics right in the
            browser.
          </p>
        </div>

        <Playground />
      </section>
    </div>
  );
}
