import Solutions from '../component/sections/Solutions';
import Contact from '../component/sections/Contact';

export const metadata = {
  title: 'Solutions',
  description:
    'B2B AI systems engineering solutions for document-heavy operations, knowledge bottlenecks, multi-step workflows, and fragmented business software.',
};

export default function SolutionsPage() {
  return (
    <div className="page-shell">
      <Solutions showIcp showPageLink={false} />
      <Contact />
    </div>
  );
}
