import Image from 'next/image';
import { outcomeMetrics } from '../../../data/blueprint.mjs';
import HonestLabel from '../storybook/HonestLabel';

export default function About() {
  return (
    <section id="about" className="section-shell" aria-labelledby="about-heading">
      <div className="section-head">
        <p className="section-kicker">Commercial model &amp; founder field notes</p>
        <h2 id="about-heading" className="section-heading">
          Broad engineering foundation. Narrow entry point.
        </h2>
        <p className="section-lede">
          You work directly with the engineer mapping your workflow, building the deterministic core
          and model-facing layer, and owning production reliability.
        </p>
      </div>

      <div className="value-equation-card">
        <div className="value-equation-top">
          <span className="section-overline">How value is measured</span>
          <HonestLabel
            kind="Conceptual"
            note="Measurement framework used during pilots — not a claim of past client ROI."
          />
        </div>
        <p className="value-formula">
          Net Value = Labour Avoided + Error Costs Avoided + Revenue Impact − Total Operating Costs
        </p>
        <ul className="metrics-pill-row" aria-label="Core outcome metrics tracked">
          {outcomeMetrics.map((metric) => (
            <li key={metric}>{metric}</li>
          ))}
        </ul>
      </div>

      <div className="about-grid">
        <div className="about-copy">
          <div className="about-intro">
            <Image
              className="about-photo"
              src="/me.webp"
              alt="Portrait of Aparna Pradhan"
              width={716}
              height={867}
              sizes="(max-width: 600px) 60vw, 160px"
            />
            <div className="about-intro-copy">
              <p>
                Real businesses do not run in tidy schemas. A supplier sends an invoice photo on
                WhatsApp; a client forwards a scanned PDF; an exception lands in a spreadsheet
                nobody owns. I engineer systems that accept that messy reality, ground it in
                deterministic rules, and carry work all the way to a verified outcome.
              </p>
              <p>
                The technology is the means — completed, auditable business work is the product.
                Every build ships with failure testing, cost-per-outcome visibility, and clear
                operational handover.
              </p>
            </div>
          </div>

          <details className="tech-details about-education">
            <summary>Background &amp; builder principles</summary>
            <div className="tech-body">
              <p>Self-directed engineering, business analysis &amp; FP&amp;A design.</p>
              <ul>
                <li>Solve an expensive problem, not just an interesting technical problem</li>
                <li>Never let an LLM silently invent financial or operational data</li>
                <li>Never equate an API 200 response with a completed business outcome</li>
                <li>Measure cost per verified transaction, not OCR accuracy alone</li>
              </ul>
            </div>
          </details>
        </div>

        <dl className="about-facts">
          <div className="about-fact">
            <dt>Initial vertical wedge</dt>
            <dd>US bookkeeping &amp; AP document operations (built around LedgerOps)</dd>
          </div>
          <div className="about-fact">
            <dt>Core philosophy</dt>
            <dd>Messy input → structured data → intelligence → action → verified outcome</dd>
          </div>
          <div className="about-fact">
            <dt>Engagement model</dt>
            <dd>Remote · Direct solo-founder engineering, zero handoffs</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
