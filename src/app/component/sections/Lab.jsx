import ConceptLab from '../storybook/ConceptLab';
import OntologyTracer from '../storybook/OntologyTracer';

export default function Lab() {
  return (
    <section id="lab" className="section-shell" aria-labelledby="lab-heading">
      <div className="section-head">
        <p className="section-kicker">Concept Lab</p>
        <h2 id="lab-heading" className="section-heading">
          Explore the engineering behind reliable AI
        </h2>
        <p className="section-lede">
          Two small demonstrations, both labelled as such. They run entirely in the browser and mirror
          the patterns the real systems implement.
        </p>
      </div>

      <div className="lab-grid">
        <article className="lab-card">
          <div className="lab-card-head">
            <p className="section-kicker">Ontology → typed operations</p>
            <h3>Trace a business entity</h3>
            <p>
              Follow one entity through its relationships and see the basis for each link: the rule,
              key, or record that makes it hold.
            </p>
          </div>
          <OntologyTracer />
        </article>

        <article className="lab-card">
          <div className="lab-card-head">
            <p className="section-kicker">AI proposes · controls decide</p>
            <h3>Test the boundary</h3>
            <p>
              Submit a proposal and watch the schema, evidence, authorization, and boundary checks
              decide whether it renders, degrades, or is rejected.
            </p>
          </div>
          <ConceptLab />
        </article>
      </div>
    </section>
  );
}
