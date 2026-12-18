import Process from '../component/sections/Process';
import Contact from '../component/sections/Contact';

export const metadata = {
  title: 'Process & Deliverables',
  description:
    'Five-stage AI systems delivery lifecycle and the standard engineering, evaluation, deployment, and handover deliverables.',
};

export default function ProcessPage() {
  return (
    <div className="page-shell">
      <Process showDeliverables showPageLink={false} />
      <Contact />
    </div>
  );
}
