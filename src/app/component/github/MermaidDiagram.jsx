'use client';

import { useEffect, useId, useState } from 'react';

let mermaidPromise = null;

function loadMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import(
      /* webpackIgnore: true */
      'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs'
    ).then((mod) => {
      const mermaid = mod.default;
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: 'base',
        themeVariables: {
          background: '#ffffff',
          primaryColor: '#eef2ff',
          primaryTextColor: '#14161a',
          primaryBorderColor: '#1d4ed8',
          lineColor: '#434955',
          secondaryColor: '#f7f5f0',
          tertiaryColor: '#ecfdf5',
          fontFamily: 'Inter, system-ui, sans-serif',
        },
      });
      return mermaid;
    });
  }
  return mermaidPromise;
}

export default function MermaidDiagram({ chart }) {
  const rawId = useId();
  const safeId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [svg, setSvg] = useState('');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    loadMermaid()
      .then((mermaid) => mermaid.render(safeId, chart.trim()))
      .then(({ svg: rendered }) => {
        if (active) {
          setSvg(rendered);
          setFailed(false);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, [chart, safeId]);

  if (failed) {
    return (
      <figure className="md-mermaid-fallback">
        <figcaption className="capability-label">Mermaid diagram source</figcaption>
        <pre>
          <code>{chart}</code>
        </pre>
      </figure>
    );
  }

  if (!svg) {
    return (
      <div className="md-mermaid-loading" aria-live="polite">
        Rendering Mermaid diagram…
      </div>
    );
  }

  return (
    <figure className="md-mermaid">
      <div dangerouslySetInnerHTML={{ __html: svg }} />
    </figure>
  );
}
