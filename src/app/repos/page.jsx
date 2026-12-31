import { ArrowUpRight } from 'lucide-react';
import { fetchTopRepos, GITHUB_USER } from '../../lib/github.mjs';
import RepoGrid from '../component/github/RepoGrid';
import HonestLabel from '../component/storybook/HonestLabel';

export const revalidate = 3600;

export const metadata = {
  title: 'Repositories',
  description:
    'Live top 10 public GitHub repositories by Aparna Pradhan with rendered Markdown READMEs and Mermaid architecture diagrams.',
};

export default async function ReposPage() {
  const { repos, source } = await fetchTopRepos(10);

  return (
    <div className="page-shell">
      <section className="section-shell" aria-labelledby="repos-heading">
        <div className="section-head">
          <div className="showcase-eyebrow-row">
            <p className="section-kicker" style={{ marginBottom: 0 }}>
              Live GitHub feed · {GITHUB_USER}
            </p>
            <HonestLabel
              kind={source === 'github' ? 'Implemented' : 'Conceptual'}
              note={
                source === 'github'
                  ? 'Fetched directly from GitHub API and cached hourly.'
                  : 'GitHub API unavailable at build time; showing curated repository index.'
              }
            />
          </div>
          <h1 id="repos-heading" className="section-heading">
            Latest 10 repositories
          </h1>
          <p className="section-lede">
            Freshly fetched from GitHub, sorted by most recently updated (excluding this portfolio).
            Toggle between Grid and List views, or open any repo for its Mermaid-enabled README.
          </p>
          <div style={{ marginTop: '1rem' }}>
            <a
              href={`https://github.com/${GITHUB_USER}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              View all on GitHub
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        <RepoGrid repos={repos} />
      </section>
    </div>
  );
}
