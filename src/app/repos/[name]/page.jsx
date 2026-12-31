import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, GitFork, Star } from 'lucide-react';
import { fetchRepoDetail, GITHUB_USER } from '../../../lib/github.mjs';
import MarkdownRenderer from '../../component/github/MarkdownRenderer';

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  return {
    title: params.name,
    description: `Live README and Mermaid architecture diagrams for ${GITHUB_USER}/${params.name}.`,
  };
}

export default async function RepoDetailPage({ params }) {
  const { repo, readme, error } = await fetchRepoDetail(params.name);

  return (
    <div className="page-shell">
      <section className="section-shell repo-detail-shell">
        <div className="repo-back-row">
          <Link href="/repos" className="btn btn-ghost btn-sm">
            <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
            All top 10 repositories
          </Link>
          <a
            href={repo?.html_url || `https://github.com/${GITHUB_USER}/${params.name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-sm"
          >
            Open on GitHub
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        {repo ? (
          <header className="repo-detail-header">
            <p className="section-kicker">{repo.full_name}</p>
            <h1 className="section-heading">{repo.name}</h1>
            {repo.description ? <p className="section-lede">{repo.description}</p> : null}
            <div className="repo-detail-meta">
              {repo.language ? <span className="repo-lang">{repo.language}</span> : null}
              <span className="repo-stat">
                <Star size={13} strokeWidth={2} aria-hidden="true" />
                {repo.stargazers_count} stars
              </span>
              <span className="repo-stat">
                <GitFork size={13} strokeWidth={2} aria-hidden="true" />
                {repo.forks_count} forks
              </span>
              <span className="repo-stat">Branch: {repo.default_branch}</span>
            </div>
          </header>
        ) : (
          <header className="repo-detail-header">
            <p className="section-kicker">{GITHUB_USER}</p>
            <h1 className="section-heading">{params.name}</h1>
            <p className="section-lede">{error || 'Repository metadata unavailable right now.'}</p>
          </header>
        )}

        <div className="repo-readme-card">
          <div className="repo-readme-bar">
            <span>README.md</span>
            <span>Rich Markdown · Mermaid enabled</span>
          </div>
          {readme ? (
            <MarkdownRenderer
              content={readme}
              repoFullName={repo?.full_name || `${GITHUB_USER}/${params.name}`}
              defaultBranch={repo?.default_branch || 'main'}
            />
          ) : (
            <p className="md-empty">
              {error
                ? 'Could not load README from GitHub right now. Open the repository directly on GitHub.'
                : 'No README.md was found in this repository.'}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
