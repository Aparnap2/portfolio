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
          Each featured project is documented through public project documentation and engineering
          evidence: what was built, what the tests actually cover, and what remains unproven. Open a
          card to walk its stages, or read the full case study.
        </p>
      </div>

      <Flagships />

      <p className="work-note">
        How to read this: <strong>Implemented</strong> and <strong>Tested</strong> describe what the
        linked ADRs and CI configuration support. Nothing here is a production deployment, a customer
        outcome, or a performance claim.
      </p>
    </section>
  );
}
