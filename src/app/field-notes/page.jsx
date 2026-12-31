import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { fetchMediumPosts, MEDIUM_HANDLE, MEDIUM_PROFILE_URL } from '../../lib/medium.mjs';
import FieldManualHub from '../component/field-manual/FieldManualHub';
import HonestLabel from '../component/storybook/HonestLabel';

export const revalidate = 3600;

export const metadata = {
  title: 'Field Notes',
  description:
    'Engineering Field Manual: practical production problem breakdowns, failure files, architecture decisions, FAQ, and live Medium essays.',
};

function formatDate(raw) {
  if (!raw) return null;
  try {
    return new Date(raw).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return null;
  }
}

export default async function FieldNotesPage() {
  const { posts, source } = await fetchMediumPosts(6);

  return (
    <div className="page-shell">
      <section className="section-shell" aria-labelledby="field-notes-heading">
        <div className="section-head">
          <p className="section-kicker">Engineering Field Manual</p>
          <h1 id="field-notes-heading" className="section-heading">
            The messy reality of production systems.
          </h1>
          <p className="section-lede">
            Practical problem breakdowns, failure files, cost clinics, and architecture decisions
            around turning messy inputs into verified business outcomes.
          </p>
          <div className="showcase-footer" style={{ borderTop: 0, paddingTop: 0, marginTop: '1rem' }}>
            <Link href="/playground" className="btn btn-primary btn-sm">
              Open interactive Playground
              <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              Read on Medium (@{MEDIUM_HANDLE})
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        <FieldManualHub />

        <section className="manual-medium" aria-labelledby="medium-heading">
          <div className="section-head">
            <div className="showcase-eyebrow-row">
              <p className="section-kicker" style={{ marginBottom: 0 }}>
                Medium feed · @{MEDIUM_HANDLE}
              </p>
              <HonestLabel
                kind={source === 'medium' ? 'Implemented' : 'Conceptual'}
                note={
                  source === 'medium'
                    ? 'Fetched directly from Medium RSS and cached hourly.'
                    : 'Medium RSS feed unavailable right now; link opens profile directly.'
                }
              />
            </div>
            <h2 id="medium-heading" className="section-heading">
              Latest articles on Medium
            </h2>
          </div>

          {posts.length > 0 ? (
            <div className="medium-grid">
              {posts.map((post) => {
                const date = formatDate(post.pubDate);
                return (
                  <article className="repo-card" key={post.link}>
                    {date ? <span className="repo-index">{date}</span> : null}
                    <h3 className="repo-title">
                      <a href={post.link} target="_blank" rel="noopener noreferrer">
                        {post.title}
                      </a>
                    </h3>
                    {post.snippet ? <p className="repo-desc">{post.snippet}</p> : null}
                    {post.categories.length > 0 ? (
                      <ul className="repo-topics">
                        {post.categories.map((cat) => (
                          <li key={cat}>{cat}</li>
                        ))}
                      </ul>
                    ) : null}
                    <div className="repo-card-footer">
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        Read article
                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="conversion-strip">
              <p>
                <strong>Published essays live on Medium.</strong> Open the profile directly to read
                the latest engineering notes.
              </p>
              <a
                href={MEDIUM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Visit medium.com/@{MEDIUM_HANDLE}
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          )}
        </section>
      </section>
    </div>
  );
}
