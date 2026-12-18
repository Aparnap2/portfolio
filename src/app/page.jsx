import Hero from './component/sections/Hero';
import Work from './component/sections/Work';
import Capabilities from './component/sections/Capabilities';
import WorkflowExplorer from './component/workflow/WorkflowExplorer';
import Engineering from './component/sections/Engineering';
import Lab from './component/sections/Lab';
import About from './component/sections/About';
import Contact from './component/sections/Contact';
import Reveal from './component/ui/Reveal';

export default function Home() {
  return (
    <>
      <div className="page-shell">
        <Hero />
        <Reveal>
          <Work />
        </Reveal>
        <Reveal>
          <Capabilities />
        </Reveal>

        <Reveal>
          <section id="workflows" className="section-shell section-band" aria-labelledby="workflows-heading">
            <div className="section-head">
              <p className="section-kicker">How it works</p>
              <h2 id="workflows-heading" className="section-heading">
                One architecture, six workflows
              </h2>
              <p className="section-lede">
                Pick a workflow and a stage to see how incoming work is validated, approved, and
                recorded.
              </p>
            </div>
            <WorkflowExplorer />
          </section>
        </Reveal>

        <Reveal>
          <Engineering />
        </Reveal>
        <Reveal>
          <Lab />
        </Reveal>
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </div>
    </>
  );
}
