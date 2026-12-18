import { ArrowUpRight } from 'lucide-react';
import { technologyGroups } from '../../../data/technology.mjs';

export default function Technology() {
  return (
    <section id="technology" className="section-shell" aria-labelledby="technology-heading">
      <div className="section-head">
        <p className="section-kicker">Technology</p>
        <h2 id="technology-heading" className="section-heading">
          Tools by engineering function
        </h2>
        <p className="section-lede">
          Grouped by the job each tool does, not by popularity. Inclusion means the tool appears in the
          FinSight or ClaimOps repositories, in their ADRs, or in this site&apos;s own build — never a
          certification, a managed-cloud qualification, or a vendor partnership.
        </p>
      </div>

      <div className="tech-groups">
        {technologyGroups.map((group) => (
          <article className="tech-group" key={group.slug}>
            <h3 className="tech-group-title">{group.title}</h3>
            <p>{group.summary}</p>

            <ul className="tech-chips">
              {group.items.map((item) => (
                <li className="tech-chip" key={item.name}>
                  {item.name}
                </li>
              ))}
            </ul>

            <details className="tech-details tech-notes-details">
              <summary>Evidence &amp; engineering notes ({group.items.length})</summary>
              <div className="tech-body">
                <ul className="tech-notes">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <strong>{item.name}</strong> — {item.note}
                      {item.evidence ? (
                        <>
                          {' '}
                          <a href={item.evidence.url} target="_blank" rel="noopener noreferrer">
                            {item.evidence.label}
                            <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
                          </a>
                        </>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
