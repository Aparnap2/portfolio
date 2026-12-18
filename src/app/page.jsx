import Hero from './component/sections/Hero';
import Solutions from './component/sections/Solutions';
import Work from './component/sections/Work';
import Services from './component/sections/Services';
import Capabilities from './component/sections/Capabilities';
import WorkflowExplorer from './component/workflow/WorkflowExplorer';
import Engineering from './component/sections/Engineering';
import Process from './component/sections/Process';
import Lab from './component/sections/Lab';
import Technology from './component/sections/Technology';
import About from './component/sections/About';
import Contact from './component/sections/Contact';

export default function Home() {
  return (
    <>
      <div className="page-shell">
        <Hero />
        <Solutions />
        <Work />
        <Services />
        <Capabilities />

        <section id="workflows" className="section-shell section-band" aria-labelledby="workflows-heading">
          <div className="section-head">
            <p className="section-kicker">Workflow explorer</p>
            <h2 id="workflows-heading" className="section-heading">
              One architecture, six workflows
            </h2>
            <p className="section-lede">
              Six workflows from different industries, each decomposed into the same seven stages.
              Pick a workflow, then a stage, to see what the system does, how it fails, and how it
              recovers.
            </p>
          </div>
          <WorkflowExplorer />
        </section>

        <Engineering />
        <Process showDeliverables />
        <Lab />
        <Technology />
        <About />
        <Contact />
      </div>
    </>
  );
}
