import SiteHeader from './component/layout/SiteHeader';
import Hero from './component/sections/Hero';
import Work from './component/sections/Work';
import Capabilities from './component/sections/Capabilities';
import WorkflowExplorer from './component/workflow/WorkflowExplorer';
import Engineering from './component/sections/Engineering';
import Lab from './component/sections/Lab';
import Technology from './component/sections/Technology';
import About from './component/sections/About';
import Contact from './component/sections/Contact';
import { Footer } from './component/footer';

export default function Home() {
  return (
    <>
      <SiteHeader />
      <div className="page-shell">
        <Hero />
        <Work />
        <Capabilities />

        <section className="section-shell" aria-labelledby="workflows-heading">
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
        <Lab />
        <Technology />
        <About />
        <Contact />
      </div>
      <Footer />
    </>
  );
}
