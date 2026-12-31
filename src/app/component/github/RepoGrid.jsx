'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, GitFork, LayoutGrid, List, Star } from 'lucide-react';

function formatDate(iso) {
  if (!iso) return null;
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return null;
  }
}

export default function RepoGrid({ repos }) {
  const [layout, setLayout] = useState('grid');

  return (
    <div>
      <div className="repo-toolbar">
        <span className="repo-count">{repos.length} latest updated (excluding portfolio)</span>
        <div className="repo-view-toggle" role="group" aria-label="Repository layout view">
          <button
            type="button"
            className={`interactive-tab repo-toggle-btn${layout === 'grid' ? ' is-active' : ''}`}
            aria-pressed={layout === 'grid'}
            onClick={() => setLayout('grid')}
          >
            <LayoutGrid size={14} strokeWidth={2} aria-hidden="true" />
            Grid
          </button>
          <button
            type="button"
            className={`interactive-tab repo-toggle-btn${layout === 'list' ? ' is-active' : ''}`}
            aria-pressed={layout === 'list'}
            onClick={() => setLayout('list')}
          >
            <List size={14} strokeWidth={2} aria-hidden="true" />
            List
          </button>
        </div>
      </div>

      <div className={layout === 'list' ? 'repo-list' : 'repo-grid'}>
        {repos.map((repo, idx) => {
          const updated = formatDate(repo.pushed_at);
          return (
            <article className="repo-card" key={repo.name}>
              <div className="repo-card-top">
                <span className="repo-index">{String(idx + 1).padStart(2, '0')}</span>
                <div className="repo-stats">
                  {repo.language ? <span className="repo-lang">{repo.language}</span> : null}
                  <span className="repo-stat" title="Stars">
                    <Star size={12} strokeWidth={2} aria-hidden="true" />
                    {repo.stargazers_count}
                  </span>
                  {repo.forks_count > 0 ? (
                    <span className="repo-stat" title="Forks">
                      <GitFork size={12} strokeWidth={2} aria-hidden="true" />
                      {repo.forks_count}
                    </span>
                  ) : null}
                </div>
              </div>

              <h3 className="repo-title">
                <Link href={`/repos/${repo.name}`}>{repo.name}</Link>
              </h3>
              <p className="repo-desc">{repo.description}</p>

              {repo.topics?.length > 0 ? (
                <ul className="repo-topics">
                  {repo.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              ) : null}

              <div className="repo-card-footer">
                <Link href={`/repos/${repo.name}`} className="btn btn-primary btn-sm">
                  Read README
                  <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                </Link>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  GitHub
                  <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                </a>
                {updated ? <span className="repo-updated">Updated {updated}</span> : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
