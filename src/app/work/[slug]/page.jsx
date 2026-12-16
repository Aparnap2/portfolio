// Static case-study route for the seven published projects.
//
// Only the slugs present in `content.mjs` are generated: `dynamicParams` is
// false, so an unknown slug is a 404 rather than an on-demand render. The page
// itself stays a server component; the only client islands in the rebuild live
// on the homepage.

import { notFound } from 'next/navigation';

import CaseStudy from '../../component/work/CaseStudy';
import { PROJECT_SLUGS, getCaseStudy, getProject } from '../../../lib/content.mjs';

const SITE_IMAGE = '/og-image.png';
const SITE_IMAGE_WIDTH = 1200;
const SITE_IMAGE_HEIGHT = 630;

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const slug = params && typeof params.slug === 'string' ? params.slug : '';
  const project = getProject(slug);

  // Unknown slug: keep metadata inert. The page calls `notFound()`, so this
  // document is only ever seen as a 404.
  if (!project) {
    return {
      title: 'Case study not found',
      description: 'This case study is not published on this site.',
      robots: { index: false, follow: false },
    };
  }

  const projectName = project.name || project.project || slug;
  const title = `${projectName} case study`;
  const description = project.tagline || project.problem || '';
  const canonical = `/work/${slug}`;
  const imageAlt = `${projectName} case study`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonical,
      images: [
        {
          url: SITE_IMAGE,
          width: SITE_IMAGE_WIDTH,
          height: SITE_IMAGE_HEIGHT,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SITE_IMAGE],
    },
  };
}

export default function CaseStudyPage({ params }) {
  const slug = params && typeof params.slug === 'string' ? params.slug : '';
  const project = getProject(slug);
  const study = getCaseStudy(slug);

  if (!project || !study) notFound();

  return (
    <div className="page-shell case-study-page">
      <CaseStudy project={project} study={study} />
    </div>
  );
}
