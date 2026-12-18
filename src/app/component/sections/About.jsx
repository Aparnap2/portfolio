import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="section-shell" aria-labelledby="about-heading">
      <div className="section-head">
        <p className="section-kicker">About</p>
        <h2 id="about-heading" className="section-heading">
          Direct engineering access, zero handoffs
        </h2>
        <p className="section-lede">
          As a solo technical founder, you work directly with the engineer designing, building, and
          operating your system — no management layers or disconnected delivery teams.
        </p>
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
            The problems are usually workflow problems: documents that have to become records, tools
            that do not talk to each other, exceptions that collect in a spreadsheet nobody owns. The
            work spans systems thinking, full-stack implementation, AI integration, and enough
            business-process understanding to know which step should be automated and which should
            stay with a person.
          </p>
          <p>
            Ownership runs end to end: mapping the current process and its failure modes, building the
            deterministic core and the model-facing layer, then the tests, CI gates, and handover.
            Nothing is called finished until it is reproducible.
          </p>
            </div>
          </div>

          <details className="tech-details about-education">
            <summary>Background &amp; education</summary>
            <div className="tech-body">
              <p>Self-directed engineering, business analysis &amp; FP&amp;A design.</p>
              <ul>
                <li>Financial analysis and FP&amp;A modelling</li>
                <li>Business process analysis and requirements design</li>
                <li>Software engineering, systems design, and applied AI</li>
              </ul>
            </div>
          </details>
        </div>

        <dl className="about-facts">
          <div className="about-fact">
            <dt>Wedge</dt>
            <dd>AI-powered B2B business operations — document-heavy &amp; multi-app workflows</dd>
          </div>
          <div className="about-fact">
            <dt>Approach</dt>
            <dd>Deterministic controls, schemas, and human approval on every irreversible action</dd>
          </div>
          <div className="about-fact">
            <dt>Engagement model</dt>
            <dd>Remote · Direct founder-to-engineer collaboration</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
