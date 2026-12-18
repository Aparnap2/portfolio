import Services from '../component/sections/Services';
import Capabilities from '../component/sections/Capabilities';
import Contact from '../component/sections/Contact';

export const metadata = {
  title: 'Services',
  description:
    'Agentic AI systems, knowledge and document intelligence, AI product integration, and AI reliability and operations.',
};

export default function ServicesPage() {
  return (
    <div className="page-shell">
      <Services showPageLink={false} />
      <Capabilities />
      <Contact />
    </div>
  );
}
